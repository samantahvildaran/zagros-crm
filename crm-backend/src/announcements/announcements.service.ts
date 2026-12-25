import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserStatus } from '../users/entities/user.entity';
import { NotificationsService } from '../notifications/notifications.service';
import { Announcement } from './entities/announcement.entity';
import { AuditService } from '../audit/audit.service';
import { AnnouncementAudience } from './entities/announcement-audience.entity';
import { AnnouncementReadReceipt } from './entities/announcement-read-receipt.entity';
import { AnnouncementAttachment } from './entities/announcement-attachment.entity';
import { resolve, sep } from 'path';
import { PublishAnnouncementDto } from './dto/announcement.dto';

const ANNOUNCEMENTS_PAGE_SIZE = 10;

@Injectable()
export class AnnouncementsService {
  constructor(
    @InjectRepository(Announcement) private repo: Repository<Announcement>,
    @InjectRepository(User) private users: Repository<User>,
    private notifications: NotificationsService,
    private audit: AuditService,
    @InjectRepository(AnnouncementAudience)
    private audiences: Repository<AnnouncementAudience>,
    @InjectRepository(AnnouncementReadReceipt)
    private receipts: Repository<AnnouncementReadReceipt>,
    @InjectRepository(AnnouncementAttachment)
    private attachments: Repository<AnnouncementAttachment>,
  ) {}

  private page(value: unknown) {
    const parsed = Math.floor(Number(value) || 1);
    return parsed > 0 ? parsed : 1;
  }

  private limit(value: unknown) {
    const parsed = Math.floor(Number(value) || ANNOUNCEMENTS_PAGE_SIZE);

    // این صفحه عمداً سبک نگه داشته می‌شود؛ حتی اگر کلاینت limit بزرگ‌تری
    // درخواست کند، بیش از ۱۰ رکورد در هر Query برنمی‌گردانیم.
    return Math.min(ANNOUNCEMENTS_PAGE_SIZE, Math.max(1, parsed));
  }

  /**
   * Query دسترسی مشترک اطلاعیه‌ها.
   *
   * برای مخاطبان selected به جای بررسی JSONB بزرگ روی هر رکورد، از جدول
   * نرمال‌شده AnnouncementAudience استفاده می‌کنیم که هنگام publish پر می‌شود.
   * audienceType=all و authorId نیز مستقیم روی خود جدول announcements بررسی
   * می‌شوند.
   */
  private applyVisibility(
    qb: ReturnType<Repository<Announcement>['createQueryBuilder']>,
    userId: string,
  ) {
    const audienceExists = qb
      .subQuery()
      .select('1')
      .from(AnnouncementAudience, 'audience')
      .where('audience."announcementId" = announcement.id')
      .andWhere('audience."userId" = :userId')
      .getQuery();

    qb.andWhere('announcement."publishedAt" IS NOT NULL').andWhere(
      `(
        announcement."authorId" = :userId
        OR announcement."audienceType" = 'all'
        OR EXISTS (${audienceExists})
      )`,
      { userId },
    );

    return qb;
  }

  async list(userId: string, pageValue?: unknown, limitValue?: unknown) {
    const page = this.page(pageValue);
    const limit = this.limit(limitValue);
    const skip = (page - 1) * limit;

    const qb = this.applyVisibility(
      this.repo.createQueryBuilder('announcement'),
      userId,
    )
      // List عمداً body / readBy / audienceUserIds را نمی‌کشد.
      // جزئیات کامل فقط با GET /announcements/:id دریافت می‌شود.
      .select([
        'announcement.id',
        'announcement.authorId',
        'announcement.title',
        'announcement.audienceType',
        'announcement.publishedAt',
        'announcement.createdAt',
      ])
      .orderBy('announcement.publishedAt', 'DESC')
      .addOrderBy('announcement.id', 'DESC')
      .skip(skip)
      .take(limit);

    const [items, total] = await qb.getManyAndCount();
    const totalPages = Math.max(1, Math.ceil(total / limit));

    return {
      items,
      total,
      page,
      limit,
      totalPages,
    };
  }

  options(userId: string) {
    return this.users
      .createQueryBuilder('u')
      .select(['u.id', 'u.firstName', 'u.familyName'])
      .where('u.status=:status', { status: UserStatus.ACTIVE })
      .andWhere('u.id != :userId', { userId })
      .orderBy('u.firstName', 'ASC')
      .addOrderBy('u.familyName', 'ASC')
      .getMany();
  }

  async get(userId: string, id: string) {
    const row = await this.repo.findOneBy({ id });

    if (
      !row ||
      !row.publishedAt ||
      (row.authorId !== userId &&
        row.audienceType === 'selected' &&
        !row.audienceUserIds.includes(userId))
    ) {
      throw new NotFoundException('اطلاعیه یافت نشد');
    }

    if (!row.readBy.includes(userId)) {
      row.readBy = [...new Set([...row.readBy, userId])];
      await this.repo.save(row);

      await this.receipts.upsert(
        {
          announcementId: row.id,
          userId,
        },
        ['announcementId', 'userId'],
      );
    }

    const attachments = await this.attachments.find({
      where: { announcementId: row.id },
      order: { createdAt: 'ASC' },
    });

    return {
      ...row,
      attachments,
    };
  }

  async unreadCount(userId: string) {
    const qb = this.applyVisibility(
      this.repo.createQueryBuilder('announcement'),
      userId,
    );

    const receiptExists = qb
      .subQuery()
      .select('1')
      .from(AnnouncementReadReceipt, 'receipt')
      .where('receipt."announcementId" = announcement.id')
      .andWhere('receipt."userId" = :userId')
      .getQuery();

    qb.andWhere(`NOT EXISTS (${receiptExists})`);

    return {
      unread: await qb.getCount(),
    };
  }

  async publish(authorId: string, b: PublishAnnouncementDto) {
    const title = String(b.title || '').trim();
    const body = String(b.body || '').trim();

    if (!title || !body) {
      throw new BadRequestException('موضوع و متن اطلاعیه الزامی است');
    }

    const audienceType = b.audienceType === 'selected' ? 'selected' : 'all';

    const audienceUserIds = Array.isArray(b.audienceUserIds)
      ? [...new Set<string>(b.audienceUserIds.map(String))]
      : [];

    if (audienceType === 'selected' && !audienceUserIds.length) {
      throw new BadRequestException('مخاطب اطلاعیه را انتخاب کنید');
    }

    const row = await this.repo.save(
      this.repo.create({
        authorId,
        title,
        body,
        audienceType,
        audienceUserIds,
        readBy: [],
        publishedAt: new Date(),
      }),
    );

    const ids =
      audienceType === 'all'
        ? (
            await this.users.find({
              where: {
                status: UserStatus.ACTIVE,
              },
              select: ['id'],
            })
          ).map((user) => user.id)
        : audienceUserIds;

    row.audienceUserIds = ids.filter((id) => id !== authorId);

    await this.repo.save(row);

    if (row.audienceUserIds.length) {
      await this.audiences.upsert(
        row.audienceUserIds.map((userId) => ({
          announcementId: row.id,
          userId,
        })),
        ['announcementId', 'userId'],
      );
    }

    await this.notifications.create(
      ids.filter((id) => id !== authorId),
      {
        type: 'announcement',
        title,
        body: body.slice(0, 180),
        targetUrl: '/announcements',
        idempotencyKey: `announcement:${row.id}`,
      },
    );

    await this.audit.record(authorId, 'publish', 'announcement', row.id, {
      audienceType,
      recipientCount: ids.length,
    });

    return row;
  }

  async addAttachments(
    userId: string,
    id: string,
    files: Express.Multer.File[],
  ) {
    const row = await this.repo.findOneBy({
      id,
      authorId: userId,
    });

    if (!row) {
      throw new NotFoundException('اطلاعیه یافت نشد');
    }

    const saved = await this.attachments.save(
      files.map((file) =>
        this.attachments.create({
          announcementId: id,
          originalName: file.originalname,
          storageName: file.filename,
          mimeType: file.mimetype,
          size: file.size,
        }),
      ),
    );

    await this.audit.record(userId, 'upload_attachment', 'announcement', id, {
      count: saved.length,
    });

    return saved;
  }

  async attachment(userId: string, id: string, attachmentId: string) {
    await this.get(userId, id);

    const attachment = await this.attachments.findOneBy({
      id: attachmentId,
      announcementId: id,
    });

    if (!attachment) {
      throw new NotFoundException('پیوست یافت نشد');
    }

    const root = resolve(process.cwd(), 'storage', 'announcements');

    const absolutePath = resolve(root, attachment.storageName);

    if (!absolutePath.startsWith(`${root}${sep}`)) {
      throw new NotFoundException('پیوست یافت نشد');
    }

    return {
      ...attachment,
      absolutePath,
    };
  }
}
