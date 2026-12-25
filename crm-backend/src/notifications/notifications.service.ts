import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import {
  NotificationRecipientType,
  UserNotification,
} from './entities/notification.entity';

type NotificationCreateData = Pick<
  UserNotification,
  'type' | 'title' | 'body' | 'targetUrl'
> & {
  idempotencyKey?: string;
  actorId?: string;
  metadata?: Record<string, unknown>;
};

@Injectable()
export class NotificationsService {
  constructor(
    @InjectRepository(UserNotification)
    private readonly repo: Repository<UserNotification>,
  ) {}

  create(userIds: string[], data: NotificationCreateData) {
    return this.createForRecipients('user', userIds, data);
  }

  createForAdmins(adminIds: string[], data: NotificationCreateData) {
    return this.createForRecipients('admin', adminIds, data);
  }

  async createForRecipients(
    recipientType: NotificationRecipientType,
    recipientIds: string[],
    data: NotificationCreateData,
  ) {
    const ids = [...new Set(recipientIds.filter(Boolean))];
    if (ids.length === 0) return [];

    const idempotencyBase = data.idempotencyKey
      ? data.idempotencyKey.trim().slice(0, 100)
      : null;

    const rows = ids.map((recipientId) =>
      this.repo.create({
        recipientType,
        userId: recipientId,
        type: data.type,
        title: data.title,
        body: data.body,
        targetUrl: data.targetUrl,
        readAt: null,
        idempotencyKey: idempotencyBase
          ? `${idempotencyBase}:${recipientType}:${recipientId}`
          : null,
        actorId: data.actorId || null,
        metadata: data.metadata || {},
      }),
    );

    if (!idempotencyBase) {
      return this.repo.save(rows, { chunk: 500 });
    }

    const keys = rows
      .map((row) => row.idempotencyKey)
      .filter((value): value is string => Boolean(value));

    const existing = keys.length
      ? await this.repo.find({
          where: { idempotencyKey: In(keys) },
        })
      : [];

    const existingKeys = new Set(
      existing
        .map((row) => row.idempotencyKey)
        .filter((value): value is string => Boolean(value)),
    );

    const missing = rows.filter(
      (row) => !row.idempotencyKey || !existingKeys.has(row.idempotencyKey),
    );

    const created = missing.length
      ? await this.repo.save(missing, { chunk: 500 })
      : [];

    return [...existing, ...created];
  }

  list(userId: string) {
    return this.listRecipient('user', userId);
  }

  listAdmin(adminId: string) {
    return this.listRecipient('admin', adminId);
  }

  read(userId: string, id: string) {
    return this.readRecipient('user', userId, id);
  }

  readAdmin(adminId: string, id: string) {
    return this.readRecipient('admin', adminId, id);
  }

  readAll(userId: string) {
    return this.readAllRecipient('user', userId);
  }

  readAllAdmin(adminId: string) {
    return this.readAllRecipient('admin', adminId);
  }

  remove(userId: string, id: string) {
    return this.removeRecipient('user', userId, id);
  }

  removeAdmin(adminId: string, id: string) {
    return this.removeRecipient('admin', adminId, id);
  }

  private async listRecipient(
    recipientType: NotificationRecipientType,
    recipientId: string,
  ) {
    const [items, unread] = await Promise.all([
      this.repo.find({
        where: {
          recipientType,
          userId: recipientId,
        },
        order: { createdAt: 'DESC' },
        take: 100,
      }),
      this.repo
        .createQueryBuilder('n')
        .where('n."recipientType" = :recipientType', { recipientType })
        .andWhere('n."userId" = :recipientId', { recipientId })
        .andWhere('n."readAt" IS NULL')
        .getCount(),
    ]);

    return { items, unread };
  }

  private async readRecipient(
    recipientType: NotificationRecipientType,
    recipientId: string,
    id: string,
  ) {
    const row = await this.repo.findOneBy({
      id,
      recipientType,
      userId: recipientId,
    });

    if (!row) throw new NotFoundException('اعلان یافت نشد');

    row.readAt = new Date();
    return this.repo.save(row);
  }

  private async readAllRecipient(
    recipientType: NotificationRecipientType,
    recipientId: string,
  ) {
    await this.repo
      .createQueryBuilder()
      .update()
      .set({ readAt: new Date() })
      .where('"recipientType" = :recipientType', { recipientType })
      .andWhere('"userId" = :recipientId', { recipientId })
      .andWhere('"readAt" IS NULL')
      .execute();

    return { success: true };
  }

  private async removeRecipient(
    recipientType: NotificationRecipientType,
    recipientId: string,
    id: string,
  ) {
    const row = await this.repo.findOneBy({
      id,
      recipientType,
      userId: recipientId,
    });

    if (!row) throw new NotFoundException('اعلان یافت نشد');

    await this.repo.remove(row);
    return { success: true };
  }
}
