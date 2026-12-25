import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from '../customers/entities/customer.entity';
import { DeliveryAttempt } from './entities/delivery-attempt.entity';
import { MessageCampaign } from './entities/message-campaign.entity';
import { MessageRecipient } from './entities/message-recipient.entity';
import { SmsOptOut } from './entities/sms-opt-out.entity';
import { MessagingQueueService } from './messaging-queue.service';
import { SmsService } from '../sms/sms.service';

@Injectable()
export class MessagingService {
  constructor(
    @InjectRepository(MessageCampaign)
    private readonly campaigns: Repository<MessageCampaign>,
    @InjectRepository(MessageRecipient)
    private readonly recipients: Repository<MessageRecipient>,
    @InjectRepository(DeliveryAttempt)
    private readonly attempts: Repository<DeliveryAttempt>,
    @InjectRepository(SmsOptOut)
    private readonly optOuts: Repository<SmsOptOut>,
    @InjectRepository(Customer)
    private readonly customers: Repository<Customer>,
    private readonly queue: MessagingQueueService,
    private readonly sms: SmsService,
  ) {}

  private normalizeMobile(value: unknown): string {
    const raw = String(value || '').replace(/[^\d+]/g, '');
    if (raw.startsWith('+98')) return `0${raw.slice(3)}`;
    if (raw.startsWith('0098')) return `0${raw.slice(4)}`;
    if (raw.startsWith('98') && raw.length === 12) return `0${raw.slice(2)}`;
    if (raw.startsWith('9') && raw.length === 10) return `0${raw}`;
    return raw;
  }

  private async audience(userId: string, filter: Record<string, any> = {}) {
    const query = this.customers
      .createQueryBuilder('customer')
      .select(['customer.id', 'customer.phone'])
      .where('customer.userId = :userId', { userId })
      .andWhere('customer.phone IS NOT NULL')
      .andWhere("customer.phone <> ''");

    if (typeof filter.customerId === 'string' && filter.customerId.trim()) {
      query.andWhere('customer.id = :customerId', {
        customerId: filter.customerId.trim(),
      });
    }

    if (filter.membersOnly === true) {
      query.andWhere('customer.isMember = true');
    }

    if (typeof filter.phonePrefix === 'string' && filter.phonePrefix.trim()) {
      query.andWhere('customer.phone LIKE :prefix', {
        prefix: `${filter.phonePrefix.trim()}%`,
      });
    }

    if (typeof filter.loyaltyTier === 'string' && filter.loyaltyTier.trim()) {
      query.andWhere('LOWER(customer.loyaltyTier) = LOWER(:tier)', {
        tier: filter.loyaltyTier.trim(),
      });
    }

    const rows = await query.getMany();
    const optedOut = new Set(
      (await this.optOuts.find({ where: { userId } })).map((row) => row.mobile),
    );

    return rows
      .map((row) => ({
        id: row.id,
        mobile: this.normalizeMobile(row.phone),
      }))
      .filter(
        (row) => /^09\d{9}$/.test(row.mobile) && !optedOut.has(row.mobile),
      );
  }

  async preview(userId: string, filter: Record<string, any> = {}) {
    const rows = await this.audience(userId, filter);

    return {
      recipientCount: rows.length,
      excludedOptOutCount: 0,
      estimatedCost:
        rows.length * Number(process.env.SMS_COST_PER_MESSAGE || 0),
    };
  }

  async createDraft(
    userId: string,
    body: {
      title: string;
      body: string;
      audienceFilter?: Record<string, any>;
      scheduledAt?: string;
      idempotencyKey?: string;
    },
  ) {
    if (!body.title?.trim() || !body.body?.trim()) {
      throw new BadRequestException('عنوان و متن پیام الزامی است');
    }

    const scheduledAt = body.scheduledAt ? new Date(body.scheduledAt) : null;

    if (body.scheduledAt && !Number.isFinite(scheduledAt!.getTime())) {
      throw new BadRequestException('زمان‌بندی پیام نامعتبر است');
    }

    const idempotencyKey =
      body.idempotencyKey?.trim() || `draft:${randomUUID()}`;
    const filter = body.audienceFilter || {};
    const rows = await this.audience(userId, filter);

    if (rows.length === 0) {
      throw new BadRequestException(
        'گیرنده معتبری برای این پیامک وجود ندارد یا دریافت پیامک برای او غیرفعال است',
      );
    }

    const existing = await this.campaigns.findOne({
      where: { userId, idempotencyKey },
    });

    if (existing) {
      return existing;
    }

    const campaign = this.campaigns.create({
      userId,
      title: body.title.trim(),
      body: body.body.trim(),
      audienceFilter: filter,
      scheduledAt,
      status: scheduledAt ? 'scheduled' : 'draft',
      recipientCount: rows.length,
      costPreview: rows.length * Number(process.env.SMS_COST_PER_MESSAGE || 0),
      idempotencyKey,
    });

    return this.campaigns.save(campaign);
  }

  async list(userId: string) {
    return this.campaigns.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async dispatch(userId: string, id: string) {
    const campaign = await this.campaigns.findOne({
      where: { id, userId },
    });

    if (!campaign) {
      throw new NotFoundException('کمپین پیام یافت نشد');
    }

    if (campaign.status !== 'draft' && campaign.status !== 'scheduled') {
      throw new BadRequestException('این کمپین قابل ارسال نیست');
    }

    const rows = await this.audience(userId, campaign.audienceFilter);

    if (rows.length === 0) {
      throw new BadRequestException('گیرنده معتبری برای ارسال وجود ندارد');
    }

    const recipients = await this.recipients.save(
      rows.map((row) =>
        this.recipients.create({
          userId,
          campaignId: id,
          customerExternalId: row.id,
          mobile: row.mobile,
          status: 'pending',
        }),
      ),
    );

    campaign.status = 'queued';
    campaign.recipientCount = recipients.length;
    await this.campaigns.save(campaign);

    for (const recipient of recipients) {
      await this.queue.enqueue(
        {
          recipientId: recipient.id,
          campaignId: id,
        },
        `message:${id}:${recipient.id}`,
      );
    }

    return {
      success: true,
      campaignId: id,
      queued: recipients.length,
    };
  }

  async optOut(userId: string, mobile: string) {
    const normalized = this.normalizeMobile(mobile);

    if (!/^09\d{9}$/.test(normalized)) {
      throw new BadRequestException('شماره موبایل نامعتبر است');
    }

    await this.optOuts.upsert(
      {
        userId,
        mobile: normalized,
        reason: 'customer_request',
      },
      ['userId', 'mobile'],
    );

    return {
      success: true,
      mobile: normalized,
    };
  }

  async report(userId: string, id: string) {
    const campaign = await this.campaigns.findOne({
      where: { id, userId },
    });

    if (!campaign) {
      throw new NotFoundException('کمپین پیام یافت نشد');
    }

    const stats = await this.recipients
      .createQueryBuilder('recipient')
      .select('recipient.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .where('recipient.userId = :userId AND recipient.campaignId = :id', {
        userId,
        id,
      })
      .groupBy('recipient.status')
      .getRawMany();

    const deadLetters = await this.recipients.count({
      where: {
        userId,
        campaignId: id,
        status: 'failed',
      },
    });

    return {
      campaign,
      statuses: stats,
      deadLetters,
      estimatedCost: Number(campaign.costPreview || 0),
    };
  }

  async processDelivery(recipientId: string, campaignId: string) {
    const recipient = await this.recipients.findOne({
      where: { id: recipientId, campaignId },
    });
    const campaign = await this.campaigns.findOne({
      where: { id: campaignId },
    });

    if (
      !recipient ||
      !campaign ||
      recipient.status === 'sent' ||
      recipient.status === 'delivered'
    ) {
      return;
    }

    const attemptNumber =
      (await this.attempts.count({
        where: { recipientId },
      })) + 1;

    try {
      const sent = await this.sms.sendBroadcast(
        recipient.mobile,
        campaign.body,
      );

      if (!sent) {
        throw new Error('provider ارسال پیامک ناموفق بود');
      }

      await this.attempts.save(
        this.attempts.create({
          recipientId,
          attemptNumber,
          status: 'sent',
          providerResponse: { accepted: true },
          providerMessageId: null,
        }),
      );

      await this.recipients.update(recipientId, {
        status: 'sent',
        lastError: null,
      });
    } catch (error) {
      await this.attempts.save(
        this.attempts.create({
          recipientId,
          attemptNumber,
          status: 'failed',
          providerResponse: {
            message: String((error as Error).message).slice(0, 500),
          },
          providerMessageId: null,
        }),
      );

      await this.recipients.update(recipientId, {
        status: 'failed',
        lastError: String((error as Error).message).slice(0, 500),
      });

      throw error;
    }
  }

  async handleProviderCallback(payload: {
    recipientId?: string;
    status?: string;
    providerMessageId?: string;
    response?: Record<string, any>;
  }) {
    if (
      !payload.recipientId ||
      !['delivered', 'failed'].includes(String(payload.status))
    ) {
      throw new BadRequestException('callback پیامک نامعتبر است');
    }

    const recipient = await this.recipients.findOne({
      where: { id: payload.recipientId },
    });

    if (!recipient) {
      throw new NotFoundException('گیرنده پیام یافت نشد');
    }

    const status = payload.status === 'delivered' ? 'delivered' : 'failed';

    const attempt = await this.attempts.findOne({
      where: { recipientId: recipient.id },
      order: { attemptNumber: 'DESC' },
    });

    if (attempt) {
      await this.attempts.update(attempt.id, {
        status,
        providerMessageId:
          payload.providerMessageId || attempt.providerMessageId,
        providerResponse: payload.response || attempt.providerResponse,
      });
    }

    await this.recipients.update(recipient.id, {
      status,
      lastError: status === 'failed' ? 'provider delivery failed' : null,
    });

    return {
      success: true,
      recipientId: recipient.id,
      status,
    };
  }
}
