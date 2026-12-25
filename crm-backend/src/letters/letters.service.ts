import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, LessThanOrEqual, Repository } from 'typeorm';
import { Cron } from '@nestjs/schedule';
import { User, UserStatus } from '../users/entities/user.entity';
import { Letter, LetterAttachment } from './entities/letter.entity';
import { NotificationsService } from '../notifications/notifications.service';
import { resolve, sep } from 'path';
import { pagination } from '../common/utils/pagination.util';
import { AuditService } from '../audit/audit.service';
import { LetterRecipientRecord } from './entities/letter-recipient.entity';
import { LetterAttachmentRecord } from './entities/letter-attachment.entity';
import { LetterReferralRecord } from './entities/letter-referral.entity';
import {
  ReferLetterDto,
  SaveLetterDto,
  UpdateLetterDto,
} from './dto/letter.dto';

@Injectable()
export class LettersService {
  constructor(
    @InjectRepository(Letter) private letters: Repository<Letter>,
    @InjectRepository(User) private users: Repository<User>,
    private notifications: NotificationsService,
    private audit: AuditService,
    @InjectRepository(LetterRecipientRecord)
    private recipientRecords: Repository<LetterRecipientRecord>,
    @InjectRepository(LetterAttachmentRecord)
    private attachmentRecords: Repository<LetterAttachmentRecord>,
    @InjectRepository(LetterReferralRecord)
    private referralRecords: Repository<LetterReferralRecord>,
  ) {}
  private text(v: unknown) {
    return typeof v === 'string' ||
      typeof v === 'number' ||
      typeof v === 'boolean'
      ? String(v).trim()
      : '';
  }
  private safeHtml(value: unknown) {
    const html = this.text(value)
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
      .replace(/(href|src)\s*=\s*(["'])\s*javascript:[\s\S]*?\2/gi, '$1="#"');
    return html.replace(
      /<(?!\/?(?:p|br|strong|b|em|i|ul|ol|li|a)(?:\s|>|\/))[^>]*>/gi,
      '',
    );
  }
  private ids(value: unknown): string[] {
    if (Array.isArray(value))
      return [...new Set(value.map(String).filter(Boolean))];
    try {
      const parsed: unknown = JSON.parse(
        typeof value === 'string' ? value : '[]',
      );
      return Array.isArray(parsed)
        ? [...new Set(parsed.map(String).filter(Boolean))]
        : [];
    } catch {
      return [];
    }
  }
  private async recipients(value: unknown, required: boolean) {
    const ids = this.ids(value);
    if (required && !ids.length)
      throw new BadRequestException('حداقل یک گیرنده الزامی است');
    if (
      ids.length &&
      (await this.users.count({
        where: { id: In(ids), status: UserStatus.ACTIVE },
      })) !== ids.length
    )
      throw new BadRequestException('یکی از گیرندگان معتبر یا فعال نیست');
    return ids;
  }
  private schedule(value: unknown) {
    const date = new Date(typeof value === 'string' ? value : '');
    if (Number.isNaN(date.getTime()) || date.getTime() <= Date.now())
      throw new BadRequestException('زمان ارسال باید معتبر و در آینده باشد');
    return date;
  }
  private canSee(row: Letter, userId: string) {
    return (
      row.senderId === userId ||
      row.recipientIds.includes(userId) ||
      row.referrals.some((r) => r.toUserIds.includes(userId))
    );
  }
  async options(userId: string) {
    return this.users
      .createQueryBuilder('u')
      .select(['u.id', 'u.firstName', 'u.familyName'])
      .where('u.status=:status', { status: UserStatus.ACTIVE })
      .andWhere('u.id != :userId', { userId })
      .orderBy('u.firstName', 'ASC')
      .addOrderBy('u.familyName', 'ASC')
      .limit(500)
      .getMany();
  }
  async list(userId: string, query: Record<string, string> = {}) {
    const all = await this.letters.find({ order: { updatedAt: 'DESC' } });
    const box = query.box || 'inbox';
    const q = query.q || '';
    const term = q.trim().toLocaleLowerCase('fa');
    const matchingUsers = term
      ? (
          await this.users
            .createQueryBuilder('user')
            .select('user.id')
            .where(
              `CONCAT(user."firstName", ' ', user."familyName") ILIKE :term`,
              { term: `%${term}%` },
            )
            .getMany()
        ).map((user) => user.id)
      : [];
    const filtered = all.filter(
      (x) =>
        (box === 'trash'
          ? x.deletedBy.includes(userId) && this.canSee(x, userId)
          : box === 'starred'
            ? x.starredBy.includes(userId) &&
              !x.deletedBy.includes(userId) &&
              this.canSee(x, userId)
            : box === 'scheduled'
              ? x.senderId === userId &&
                x.scheduledAt &&
                x.scheduledAt > new Date() &&
                !x.deletedBy.includes(userId)
              : box === 'archive'
                ? x.status === 'sent' &&
                  x.archivedBy.includes(userId) &&
                  !x.deletedBy.includes(userId) &&
                  this.canSee(x, userId)
                : box === 'sent'
                  ? x.senderId === userId &&
                    x.status === 'sent' &&
                    !x.archivedBy.includes(userId) &&
                    !x.deletedBy.includes(userId)
                  : box === 'drafts'
                    ? x.senderId === userId &&
                      x.status === 'draft' &&
                      !x.scheduledAt &&
                      !x.deletedBy.includes(userId)
                    : x.status === 'sent' &&
                      !x.archivedBy.includes(userId) &&
                      !x.deletedBy.includes(userId) &&
                      (x.recipientIds.includes(userId) ||
                        x.referrals.some((r) =>
                          r.toUserIds.includes(userId),
                        ))) &&
        (!term ||
          x.subject.toLocaleLowerCase('fa').includes(term) ||
          x.body.toLocaleLowerCase('fa').includes(term) ||
          matchingUsers.includes(x.senderId) ||
          x.recipientIds.some((id) => matchingUsers.includes(id))) &&
        (!query.partyId ||
          x.senderId === query.partyId ||
          x.recipientIds.includes(query.partyId)) &&
        (!query.readStatus ||
          (query.readStatus === 'read'
            ? x.readBy.includes(userId)
            : !x.readBy.includes(userId))) &&
        (!query.from || x.updatedAt >= new Date(`${query.from}T00:00:00`)) &&
        (!query.to || x.updatedAt <= new Date(`${query.to}T23:59:59`)),
    );
    const { page, limit, skip } = pagination(query);
    return {
      items: filtered.slice(skip, skip + limit),
      total: filtered.length,
      page,
      limit,
    };
  }
  async get(id: string, userId: string, markRead = false) {
    const row = await this.letters.findOneBy({ id });
    if (!row || !this.canSee(row, userId))
      throw new NotFoundException('نامه یافت نشد');
    const shouldMarkRead =
      markRead &&
      row.senderId !== userId &&
      this.canSee(row, userId) &&
      !row.readBy.includes(userId);

    if (shouldMarkRead) {
      row.readBy = [...new Set([...row.readBy, userId])];
      await this.letters.save(row);

      const recipient = await this.recipientRecords.findOneBy({
        letterId: row.id,
        userId,
      });

      if (recipient) {
        recipient.readAt = new Date();
        await this.recipientRecords.save(recipient);
      } else {
        await this.recipientRecords.upsert(
          {
            letterId: row.id,
            userId,
            readAt: new Date(),
            archivedAt: null,
          },
          ['letterId', 'userId'],
        );
      }
    }

    return row;
  }
  async attachment(id: string, userId: string, index: number) {
    const row = await this.get(id, userId);
    const file = row.attachments[index];
    if (!file) throw new NotFoundException('پیوست یافت نشد');
    const root = resolve(process.cwd(), 'storage', 'letters');
    const absolutePath = resolve(root, file.path.replace(/^letters[\\/]/, ''));
    if (!absolutePath.startsWith(`${root}${sep}`))
      throw new NotFoundException('پیوست یافت نشد');
    return { ...file, absolutePath };
  }
  async create(
    userId: string,
    body: SaveLetterDto,
    files: Express.Multer.File[] = [],
  ) {
    const scheduled = body.status === 'scheduled';
    const status = body.status === 'sent' ? 'sent' : 'draft';
    const subject = this.text(body.subject),
      text = this.safeHtml(body.body);
    if (!subject) throw new BadRequestException('عنوان نامه الزامی است');
    if ((status === 'sent' || scheduled) && !text)
      throw new BadRequestException('متن نامه الزامی است');
    const recipientIds = await this.recipients(
      body.recipientIds,
      status === 'sent' || scheduled,
    );
    const attachments: LetterAttachment[] = files.map((f) => ({
      name: f.originalname,
      path: `letters/${f.filename}`,
      size: f.size,
      mimeType: f.mimetype,
    }));
    const row = await this.letters.save(
      this.letters.create({
        senderId: userId,
        subject,
        body: text,
        status,
        recipientIds,
        readBy: [],
        archivedBy: [],
        attachments,
        referrals: [],
        scheduledAt: scheduled ? this.schedule(body.scheduledAt) : null,
      }),
    );
    if (recipientIds.length)
      await this.recipientRecords.upsert(
        recipientIds.map((recipientId) => ({
          letterId: row.id,
          userId: recipientId,
          readAt: null,
          archivedAt: null,
        })),
        ['letterId', 'userId'],
      );
    if (attachments.length)
      await this.attachmentRecords.save(
        attachments.map((attachment) =>
          this.attachmentRecords.create({
            letterId: row.id,
            originalName: attachment.name,
            storagePath: attachment.path,
            mimeType: attachment.mimeType,
            size: attachment.size,
          }),
        ),
      );
    if (status === 'sent')
      await this.notifications.create(recipientIds, {
        type: 'letter',
        title: `نامه جدید: ${subject}`,
        body: text.slice(0, 180),
        targetUrl: `/letters?id=${row.id}`,
      });
    await this.audit.record(
      userId,
      scheduled ? 'schedule' : status === 'sent' ? 'send' : 'create_draft',
      'letter',
      row.id,
      {
        recipientCount: recipientIds.length,
        attachmentCount: attachments.length,
      },
    );
    return row;
  }
  async updateDraft(
    id: string,
    userId: string,
    body: UpdateLetterDto,
    files: Express.Multer.File[] = [],
  ) {
    const row = await this.get(id, userId);
    if (row.senderId !== userId || row.status !== 'draft')
      throw new BadRequestException(
        'فقط پیش‌نویس توسط فرستنده قابل ویرایش است',
      );
    if (body.subject !== undefined) {
      row.subject = this.text(body.subject);
      if (!row.subject) throw new BadRequestException('عنوان نامه الزامی است');
    }
    if (body.body !== undefined) row.body = this.safeHtml(body.body);
    if (body.recipientIds !== undefined)
      row.recipientIds = await this.recipients(body.recipientIds, false);
    const newAttachments = files.map((f) => ({
      name: f.originalname,
      path: `letters/${f.filename}`,
      size: f.size,
      mimeType: f.mimetype,
    }));
    row.attachments = [...row.attachments, ...newAttachments];
    const scheduling = body.status === 'scheduled';
    const sending = body.status === 'sent';
    if (body.status === 'draft') row.scheduledAt = null;
    if (sending || scheduling) {
      if (!row.body || !row.recipientIds.length)
        throw new BadRequestException(
          'گیرنده و متن نامه برای ارسال الزامی است',
        );
      row.status = sending ? 'sent' : 'draft';
      row.scheduledAt = scheduling ? this.schedule(body.scheduledAt) : null;
    }
    const saved = await this.letters.save(row);
    if (row.recipientIds.length)
      await this.recipientRecords.upsert(
        row.recipientIds.map((recipientId) => ({
          letterId: row.id,
          userId: recipientId,
          readAt: row.readBy.includes(recipientId) ? new Date() : null,
          archivedAt: null,
        })),
        ['letterId', 'userId'],
      );
    if (newAttachments.length)
      await this.attachmentRecords.save(
        newAttachments.map((attachment) =>
          this.attachmentRecords.create({
            letterId: row.id,
            originalName: attachment.name,
            storagePath: attachment.path,
            mimeType: attachment.mimeType,
            size: attachment.size,
          }),
        ),
      );
    if (sending)
      await this.notifications.create(row.recipientIds, {
        type: 'letter',
        title: `نامه جدید: ${row.subject}`,
        body: row.body.slice(0, 180),
        targetUrl: `/letters?id=${row.id}`,
      });
    await this.audit.record(
      userId,
      scheduling ? 'schedule' : sending ? 'send' : 'update_draft',
      'letter',
      saved.id,
    );
    return saved;
  }
  @Cron('0 * * * * *')
  async sendScheduled() {
    const due = await this.letters.find({
      where: { status: 'draft', scheduledAt: LessThanOrEqual(new Date()) },
    });
    for (const row of due) {
      if (!row.body || !row.recipientIds.length) continue;
      row.status = 'sent';
      row.scheduledAt = null;
      await this.letters.save(row);
      await this.notifications.create(row.recipientIds, {
        type: 'letter',
        title: `نامه جدید: ${row.subject}`,
        body: row.body.slice(0, 180),
        targetUrl: `/letters?id=${row.id}`,
        idempotencyKey: `scheduled-letter:${row.id}`,
      });
      await this.audit.record(row.senderId, 'send_scheduled', 'letter', row.id);
    }
  }
  async refer(id: string, userId: string, body: ReferLetterDto) {
    const row = await this.get(id, userId);
    const toUserIds = await this.recipients(body.toUserIds, true);
    const note = this.text(body.note);
    row.referrals = [
      ...row.referrals,
      {
        fromUserId: userId,
        toUserIds,
        note,
        createdAt: new Date().toISOString(),
      },
    ];
    const saved = await this.letters.save(row);
    await this.referralRecords.save(
      this.referralRecords.create({
        letterId: row.id,
        fromUserId: userId,
        toUserIds,
        note,
      }),
    );
    await this.notifications.create(toUserIds, {
      type: 'letter_referral',
      title: `ارجاع نامه: ${row.subject}`,
      body: note,
      targetUrl: `/letters?id=${row.id}`,
    });
    await this.audit.record(userId, 'refer', 'letter', saved.id, {
      recipientCount: toUserIds.length,
    });
    return saved;
  }
  async removeDraft(id: string, userId: string) {
    const row = await this.get(id, userId);
    row.deletedBy = [...new Set([...row.deletedBy, userId])];
    await this.letters.save(row);
    await this.audit.record(userId, 'delete', 'letter', row.id);
    return row;
  }
  async archive(id: string, userId: string, archived: boolean) {
    const row = await this.get(id, userId);
    row.archivedBy = archived
      ? [...new Set([...row.archivedBy, userId])]
      : row.archivedBy.filter((id) => id !== userId);
    const saved = await this.letters.save(row);
    const recipient = await this.recipientRecords.findOneBy({
      letterId: id,
      userId,
    });
    if (recipient) {
      recipient.archivedAt = archived ? new Date() : null;
      await this.recipientRecords.save(recipient);
    }
    await this.audit.record(
      userId,
      archived ? 'archive' : 'unarchive',
      'letter',
      id,
    );
    return saved;
  }
  async star(id: string, userId: string, starred: boolean) {
    const row = await this.get(id, userId);
    row.starredBy = starred
      ? [...new Set([...row.starredBy, userId])]
      : row.starredBy.filter((item) => item !== userId);
    const saved = await this.letters.save(row);
    await this.audit.record(userId, starred ? 'star' : 'unstar', 'letter', id);
    return saved;
  }
  async restore(id: string, userId: string) {
    const row = await this.get(id, userId);
    row.deletedBy = row.deletedBy.filter((item) => item !== userId);
    const saved = await this.letters.save(row);
    await this.audit.record(userId, 'restore', 'letter', id);
    return saved;
  }
  async markRead(id: string, userId: string) {
    return this.get(id, userId, true);
  }
}
