import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { randomUUID } from 'crypto';
import { Brackets, In, Repository } from 'typeorm';
import { AdminUser } from '../auth/entities/admin-user.entity';
import { User } from '../users/entities/user.entity';
import { NotificationsService } from '../notifications/notifications.service';
import {
  AdminBroadcastAudience,
  SendAdminBroadcastDto,
} from './dto/admin-broadcast.dto';

type RecipientKind = 'user' | 'employee';

@Injectable()
export class AdminBroadcastService {
  constructor(
    @InjectRepository(User)
    private readonly users: Repository<User>,
    @InjectRepository(AdminUser)
    private readonly admins: Repository<AdminUser>,
    private readonly notifications: NotificationsService,
  ) {}

  async summary() {
    const [users, employees] = await Promise.all([
      this.users.count(),
      this.admins.count({ where: { active: true } }),
    ]);

    return {
      success: true,
      data: {
        users,
        employees,
        total: users + employees,
      },
    };
  }

  async recipients(kind: RecipientKind, search = '', page = 1, limit = 20) {
    const safePage = Math.max(1, Number(page) || 1);
    const safeLimit = Math.min(50, Math.max(1, Number(limit) || 20));
    const skip = (safePage - 1) * safeLimit;
    const q = search.trim();

    if (kind === 'employee') {
      const query = this.admins
        .createQueryBuilder('a')
        .where('a.active = true');

      if (q) {
        query.andWhere(
          new Brackets((qb) => {
            qb.where('a.username ILIKE :q', { q: `%${q}%` })
              .orWhere('a.firstName ILIKE :q', { q: `%${q}%` })
              .orWhere('a.familyName ILIKE :q', { q: `%${q}%` })
              .orWhere('a.mobile ILIKE :q', { q: `%${q}%` })
              .orWhere('a.email ILIKE :q', { q: `%${q}%` });
          }),
        );
      }

      const [rows, total] = await query
        .orderBy('a.createdAt', 'DESC')
        .skip(skip)
        .take(safeLimit)
        .getManyAndCount();

      return {
        success: true,
        data: {
          items: rows.map((row) => ({
            id: row.id,
            kind: 'employee' as const,
            name:
              [row.firstName, row.familyName]
                .filter(Boolean)
                .join(' ')
                .trim() || row.username,
            username: row.username,
            mobile: row.mobile || '',
            email: row.email || '',
          })),
          total,
          page: safePage,
          limit: safeLimit,
          totalPages: Math.max(1, Math.ceil(total / safeLimit)),
        },
      };
    }

    const query = this.users.createQueryBuilder('u');

    if (q) {
      query.andWhere(
        new Brackets((qb) => {
          qb.where('u.firstName ILIKE :q', { q: `%${q}%` })
            .orWhere('u.familyName ILIKE :q', { q: `%${q}%` })
            .orWhere('u.username ILIKE :q', { q: `%${q}%` })
            .orWhere('u.mobile ILIKE :q', { q: `%${q}%` })
            .orWhere('u.email ILIKE :q', { q: `%${q}%` })
            .orWhere('u.businessName ILIKE :q', { q: `%${q}%` });
        }),
      );
    }

    const [rows, total] = await query
      .orderBy('u.createdAt', 'DESC')
      .skip(skip)
      .take(safeLimit)
      .getManyAndCount();

    return {
      success: true,
      data: {
        items: rows.map((row) => ({
          id: row.id,
          kind: 'user' as const,
          name:
            [row.firstName, row.familyName].filter(Boolean).join(' ').trim() ||
            row.username ||
            row.mobile,
          username: row.username || '',
          mobile: row.mobile,
          email: row.email || '',
          businessName: row.businessName || '',
        })),
        total,
        page: safePage,
        limit: safeLimit,
        totalPages: Math.max(1, Math.ceil(total / safeLimit)),
      },
    };
  }

  async send(actorAdminId: string, dto: SendAdminBroadcastDto) {
    const title = dto.title.trim();
    const body = dto.body.trim();

    if (!title || !body) {
      throw new BadRequestException('موضوع و متن پیام الزامی است');
    }

    const { userIds, employeeIds } = await this.resolveAudience(
      dto.audience,
      dto.userIds || [],
      dto.employeeIds || [],
    );

    if (userIds.length === 0 && employeeIds.length === 0) {
      throw new BadRequestException(
        'هیچ گیرنده معتبری برای پیام انتخاب نشده است',
      );
    }

    const broadcastId = randomUUID();
    const common = {
      type: 'admin_broadcast',
      title,
      body,
      targetUrl: null,
      actorId: actorAdminId,
      idempotencyKey: `admin-broadcast:${broadcastId}`,
      metadata: {
        source: 'admin_broadcast',
        broadcastId,
        audience: dto.audience,
      },
    };

    const [userNotifications, employeeNotifications] = await Promise.all([
      this.notifications.createForRecipients('user', userIds, common),
      this.notifications.createForRecipients('admin', employeeIds, common),
    ]);

    return {
      success: true,
      data: {
        broadcastId,
        audience: dto.audience,
        userRecipients: userNotifications.length,
        employeeRecipients: employeeNotifications.length,
        totalRecipients:
          userNotifications.length + employeeNotifications.length,
      },
    };
  }

  private async resolveAudience(
    audience: AdminBroadcastAudience,
    requestedUserIds: string[],
    requestedEmployeeIds: string[],
  ) {
    if (audience === 'all') {
      const [users, employees] = await Promise.all([
        this.users.find({ select: ['id'] }),
        this.admins.find({
          where: { active: true },
          select: ['id'],
        }),
      ]);

      return {
        userIds: users.map((row) => row.id),
        employeeIds: employees.map((row) => row.id),
      };
    }

    if (audience === 'users') {
      const users = await this.users.find({ select: ['id'] });

      return {
        userIds: users.map((row) => row.id),
        employeeIds: [],
      };
    }

    if (audience === 'employees') {
      const employees = await this.admins.find({
        where: { active: true },
        select: ['id'],
      });

      return {
        userIds: [],
        employeeIds: employees.map((row) => row.id),
      };
    }

    const uniqueUserIds = [...new Set(requestedUserIds)];
    const uniqueEmployeeIds = [...new Set(requestedEmployeeIds)];

    const [users, employees] = await Promise.all([
      uniqueUserIds.length
        ? this.users.find({
            where: { id: In(uniqueUserIds) },
            select: ['id'],
          })
        : Promise.resolve([]),
      uniqueEmployeeIds.length
        ? this.admins.find({
            where: { id: In(uniqueEmployeeIds), active: true },
            select: ['id'],
          })
        : Promise.resolve([]),
    ]);

    return {
      userIds: users.map((row) => row.id),
      employeeIds: employees.map((row) => row.id),
    };
  }
}
