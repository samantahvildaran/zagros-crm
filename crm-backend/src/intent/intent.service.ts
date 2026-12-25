import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IntentRule } from './entities/intent-rule.entity';
import { IntentExecution } from './entities/intent-execution.entity';
import { IntentOffer } from './entities/intent-offer.entity';

@Injectable()
export class IntentService {
  private readonly logger = new Logger(IntentService.name);
  constructor(
    @InjectRepository(IntentRule)
    private readonly rules: Repository<IntentRule>,
    @InjectRepository(IntentExecution)
    private readonly executions: Repository<IntentExecution>,
    @InjectRepository(IntentOffer)
    private readonly offers: Repository<IntentOffer>,
  ) {}

  async generateOffers(userId: string, ruleId?: string) {
    const eligible = await this.executions.find({
      where: { userId, status: 'eligible', ...(ruleId ? { ruleId } : {}) },
      order: { createdAt: 'ASC' },
      take: 200,
    });
    const created: IntentOffer[] = [];
    for (const execution of eligible) {
      const existing = await this.offers.findOne({
        where: { userId, executionId: execution.id },
      });
      if (existing) continue;
      const percent = Math.min(
        90,
        Math.max(1, Number(execution.snapshot?.discountPercent || 10)),
      );
      const ttlHours = Math.min(
        720,
        Math.max(1, Number(execution.snapshot?.offerTtlHours || 72)),
      );
      const code = `WCINT-${execution.id.replace(/-/g, '').slice(0, 12).toUpperCase()}`;
      const offer = await this.offers.save(
        this.offers.create({
          userId,
          executionId: execution.id,
          customerId: execution.customerId,
          code,
          discountPercent: percent,
          expiresAt: new Date(Date.now() + ttlHours * 3600000),
          status: 'pending',
          metadata: {
            signal: execution.signal,
            cartKey: execution.snapshot?.cartKey,
          },
        }),
      );
      execution.status = 'executed';
      await this.executions.save(execution);
      created.push(offer);
    }
    return { created: created.length, offers: created };
  }
  listOffers(userId: string) {
    return this.offers.find({
      where: { userId, status: 'pending' },
      order: { createdAt: 'DESC' },
      take: 200,
    });
  }
  async redeemOffer(userId: string, code: string, orderId?: string) {
    const offer = await this.offers.findOne({ where: { userId, code } });
    if (!offer) throw new NotFoundException('offer یافت نشد');
    if (offer.status !== 'pending' || offer.expiresAt.getTime() < Date.now()) {
      offer.status =
        offer.expiresAt.getTime() < Date.now() ? 'expired' : offer.status;
      await this.offers.save(offer);
      throw new BadRequestException('offer قابل استفاده نیست');
    }
    offer.status = 'redeemed';
    offer.metadata = {
      ...offer.metadata,
      orderId: orderId || null,
      redeemedAt: new Date().toISOString(),
    };
    return this.offers.save(offer);
  }
  async effectiveness(userId: string, ruleId?: string) {
    const qb = this.offers
      .createQueryBuilder('offer')
      .where('offer.userId = :userId', { userId });
    if (ruleId)
      qb.innerJoin(
        IntentExecution,
        'execution',
        'execution.id = offer.executionId AND execution.ruleId = :ruleId',
        { ruleId },
      );
    const rows = await qb
      .select('offer.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .groupBy('offer.status')
      .getRawMany<{ status: string; count: string }>();
    const counts = { pending: 0, redeemed: 0, expired: 0, cancelled: 0 };
    for (const row of rows)
      if (row.status in counts)
        counts[row.status as keyof typeof counts] = Number(row.count);
    const total = Object.values(counts).reduce((sum, value) => sum + value, 0);
    return {
      total,
      ...counts,
      redemptionRate: total ? Number((counts.redeemed / total).toFixed(4)) : 0,
    };
  }

  async evaluate(_userId: string, _ruleId?: string) {
    return {
      eligible: 0,
      executions: [],
      supported: false,
      reason: 'سیگنال abandoned cart منبع Native ندارد',
    };
  }

  list(userId: string) {
    return this.rules.find({ where: { userId }, order: { createdAt: 'DESC' } });
  }

  async create(userId: string, body: any) {
    if (!body?.name?.trim())
      throw new BadRequestException('نام قانون الزامی است');
    if (!body.signals || !Object.values(body.signals).some(Boolean))
      throw new BadRequestException('حداقل یک سیگنال الزامی است');
    this.validateConfiguration(body.configuration || {});
    return this.rules.save(
      this.rules.create({
        userId,
        name: body.name.trim(),
        status: body.status === 'paused' ? 'paused' : 'active',
        signals: body.signals,
        configuration: body.configuration || {},
      }),
    );
  }

  async update(userId: string, id: string, body: any) {
    const rule = await this.rules.findOne({ where: { id, userId } });
    if (!rule) throw new NotFoundException('قانون یافت نشد');
    if (body.name !== undefined) {
      if (!body.name.trim())
        throw new BadRequestException('نام قانون الزامی است');
      rule.name = body.name.trim();
    }
    if (body.status !== undefined)
      rule.status = body.status === 'paused' ? 'paused' : 'active';
    if (body.signals !== undefined) {
      if (!body.signals || !Object.values(body.signals).some(Boolean))
        throw new BadRequestException('حداقل یک سیگنال الزامی است');
      rule.signals = body.signals;
    }
    if (body.configuration !== undefined) {
      this.validateConfiguration(body.configuration);
      rule.configuration = body.configuration;
    }
    return this.rules.save(rule);
  }

  private validateConfiguration(configuration: Record<string, any>) {
    const limits: Array<[string, number, number]> = [
      ['thresholdVisits', 1, 100000],
      ['thresholdHours', 1, 8760],
      ['sendDelayHours', 0, 720],
      ['cooldownHours', 0, 8760],
      ['offerExpiryHours', 1, 720],
    ];
    for (const [key, min, max] of limits)
      if (
        configuration[key] !== undefined &&
        (!Number.isInteger(Number(configuration[key])) ||
          Number(configuration[key]) < min ||
          Number(configuration[key]) > max)
      )
        throw new BadRequestException(`${key} مقدار نامعتبر دارد`);
    if (
      configuration.rewardAmount !== undefined &&
      (!Number.isFinite(Number(configuration.rewardAmount)) ||
        Number(configuration.rewardAmount) < 0 ||
        Number(configuration.rewardAmount) > 100)
    )
      throw new BadRequestException('مقدار پاداش باید بین ۰ تا ۱۰۰ باشد');
    if (
      configuration.sendTiming === 'delayed' &&
      Number(configuration.sendDelayHours ?? 0) < 1
    )
      throw new BadRequestException('تاخیر ارسال باید حداقل یک ساعت باشد');
  }

  async remove(userId: string, id: string) {
    const rule = await this.rules.findOne({ where: { id, userId } });
    if (!rule) throw new NotFoundException('قانون یافت نشد');
    await this.rules.remove(rule);
    return { success: true, id };
  }
}
