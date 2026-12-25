import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { Customer } from '../customers/entities/customer.entity';
import {
  Definition,
  DefinitionType,
} from '../definitions/entities/definition.entity';
import { Lead } from '../leads/entities/lead.entity';
import { CrmCampaign } from '../campaigns/entities/crm-campaign.entity';
import { User } from '../users/entities/user.entity';
import { CrmTask } from './entities/task.entity';
import { NotificationsService } from '../notifications/notifications.service';
import { AuditService } from '../audit/audit.service';
import { pagination } from '../common/utils/pagination.util';
import { Interval } from '@nestjs/schedule';
import { CreateTaskDto, TaskListQuery, UpdateTaskDto } from './dto/task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(CrmTask) private tasks: Repository<CrmTask>,
    @InjectRepository(Definition) private defs: Repository<Definition>,
    @InjectRepository(User) private users: Repository<User>,
    @InjectRepository(Customer) private customers: Repository<Customer>,
    @InjectRepository(Lead) private leads: Repository<Lead>,
    @InjectRepository(CrmCampaign) private campaigns: Repository<CrmCampaign>,
    private notifications: NotificationsService,
    private audit: AuditService,
  ) {}

  private text(v: unknown) {
    return typeof v === 'string' || typeof v === 'number'
      ? String(v).trim() || null
      : null;
  }

  private async def(v: unknown, t: DefinitionType) {
    const id = this.text(v);
    if (!id) return null;

    const d = await this.defs.findOne({ where: { id } });

    if (!d || d.type !== t) {
      throw new BadRequestException('نوع تعریف فعالیت معتبر نیست');
    }

    return id;
  }

  private async exists<T extends { id: string }>(
    v: unknown,
    r: Repository<T>,
    label: string,
  ) {
    const id = this.text(v);
    if (!id) return null;

    if (!(await r.exist({ where: { id } as FindOptionsWhere<T> }))) {
      throw new BadRequestException(`${label} معتبر نیست`);
    }

    return id;
  }

  private async related(
    v: unknown,
    type: 'customer' | 'lead' | 'campaign',
    admin: boolean,
    userId?: string,
  ) {
    const id = this.text(v);
    if (!id) return null;

    if (admin) {
      if (type === 'customer') {
        return this.exists(id, this.customers, 'رکورد مرتبط');
      }

      if (type === 'lead') {
        return this.exists(id, this.leads, 'رکورد مرتبط');
      }

      return this.exists(id, this.campaigns, 'رکورد مرتبط');
    }

    const found =
      type === 'customer'
        ? await this.customers.exist({ where: { id, userId: userId! } })
        : type === 'lead'
          ? await this.leads
              .createQueryBuilder('lead')
              .where('lead.id=:id', { id })
              .andWhere(
                '(lead."assignedUserId"=:userId OR (lead."assignedUserId" IS NULL AND lead."createdByUserId"=:userId))',
                { userId },
              )
              .getExists()
          : await this.campaigns.exist({
              where: { id, createdByUserId: userId! },
            });

    if (!found) {
      throw new BadRequestException('رکورد مرتبط معتبر یا در دسترس نیست');
    }

    return id;
  }

  /**
   * Query used for API responses.
   *
   * Important: do not use leftJoinAndSelect for User here. The User entity
   * contains authentication/security fields and they must never be serialized
   * as part of a task response.
   */
  private detailsQuery() {
    return this.tasks
      .createQueryBuilder('task')
      .leftJoinAndSelect('task.activityStatus', 'activityStatus')
      .leftJoin('task.assignedUser', 'assignedUser')
      .addSelect([
        'assignedUser.id',
        'assignedUser.firstName',
        'assignedUser.familyName',
        'assignedUser.mobile',
      ])
      .leftJoinAndSelect('task.customer', 'customer')
      .leftJoinAndSelect('task.lead', 'lead')
      .leftJoinAndSelect('task.campaign', 'campaign');
  }

  /**
   * Internal mutation lookup.
   *
   * Mutations intentionally load the task WITHOUT relations. Previously
   * get() loaded assignedUser, then code changed only assignedUserId and
   * called save(row). That left an old assignedUser relation object attached
   * to the entity and could cause TypeORM to persist the old relation/FK.
   */
  private async getBase(id: string, userId: string | null, admin = false) {
    const row = await this.tasks.findOneBy({ id });

    if (
      !row ||
      row.deletedAt ||
      (!admin &&
        row.assignedUserId !== userId &&
        row.createdByUserId !== userId)
    ) {
      throw new NotFoundException('تسک یافت نشد');
    }

    return row;
  }

  private async data(
    b: UpdateTaskDto,
    c?: CrmTask,
    admin = false,
    userId?: string,
  ) {
    const title = b.title === undefined ? c?.title : this.text(b.title);

    if (!title) {
      throw new BadRequestException('موضوع تسک الزامی است');
    }

    const startAt = b.startAt === undefined ? c?.startAt : new Date(b.startAt);

    if (!startAt || isNaN(startAt.getTime())) {
      throw new BadRequestException('تاریخ شروع معتبر نیست');
    }

    const endAt =
      b.endAt === undefined ? c?.endAt : b.endAt ? new Date(b.endAt) : null;

    if (endAt && endAt < startAt) {
      throw new BadRequestException('زمان پایان نمی‌تواند قبل از شروع باشد');
    }

    const assigned =
      admin || Boolean(this.text(b.assignedUserId))
        ? await this.exists(
            b.assignedUserId === undefined
              ? c?.assignedUserId
              : b.assignedUserId,
            this.users,
            'کاربر',
          )
        : c?.assignedUserId || userId!;

    return {
      title,
      startAt,
      endAt,
      assignedUserId: assigned!,
      description:
        b.description === undefined ? c?.description : this.text(b.description),
      allDay: b.allDay === undefined ? (c?.allDay ?? false) : Boolean(b.allDay),
      priority: b.priority === undefined ? c?.priority : this.text(b.priority),
      completedAt: c?.completedAt || null,
      deletedAt: c?.deletedAt || null,
      activityStatusDefinitionId: await this.def(
        b.activityStatusDefinitionId === undefined
          ? c?.activityStatusDefinitionId
          : b.activityStatusDefinitionId,
        'activity_status',
      ),
      customerId: await this.related(
        b.customerId === undefined ? c?.customerId : b.customerId,
        'customer',
        admin,
        userId,
      ),
      leadId: await this.related(
        b.leadId === undefined ? c?.leadId : b.leadId,
        'lead',
        admin,
        userId,
      ),
      campaignId: await this.related(
        b.campaignId === undefined ? c?.campaignId : b.campaignId,
        'campaign',
        admin,
        userId,
      ),
    };
  }

  async list(userId: string | null, q: TaskListQuery, admin = false) {
    const qb = this.detailsQuery().orderBy('task.startAt', 'ASC');

    qb.andWhere('task."deletedAt" IS NULL');

    if (!admin) {
      if (q.scope === 'assigned-by-me') {
        qb.andWhere(
          'task."createdByUserId"=:userId AND task."assignedUserId"!=:userId',
          { userId },
        );
      } else if (q.scope === 'assigned-to-me') {
        qb.andWhere(
          'task."assignedUserId"=:userId AND task."createdByUserId"!=:userId',
          { userId },
        );
      } else {
        qb.andWhere(
          '(task."assignedUserId"=:userId OR task."createdByUserId"=:userId)',
          { userId },
        );
      }
    }

    if (q.userId && admin) {
      qb.andWhere('task."assignedUserId"=:filterUser', {
        filterUser: q.userId,
      });
    }

    if (q.assigneeId) {
      qb.andWhere('task."assignedUserId"=:assigneeId', {
        assigneeId: q.assigneeId,
      });
    }

    if (q.completion === 'done') {
      qb.andWhere('task."completedAt" IS NOT NULL');
    }

    if (q.completion === 'open') {
      qb.andWhere('task."completedAt" IS NULL');
    }

    if (q.search) {
      qb.andWhere(
        '(task.title ILIKE :taskSearch OR task.description ILIKE :taskSearch)',
        { taskSearch: `%${String(q.search).trim()}%` },
      );
    }

    if (q.from) {
      qb.andWhere('task."startAt">=:from', { from: new Date(q.from) });
    }

    if (q.to) {
      qb.andWhere('task."startAt"<=:to', { to: new Date(q.to) });
    }

    for (const [k, col] of [
      ['status', 'activityStatusDefinitionId'],
      ['leadId', 'leadId'],
      ['customerId', 'customerId'],
    ] as const) {
      if (q[k]) {
        qb.andWhere(`task."${col}"=:${k}`, { [k]: q[k] });
      }
    }

    const { page, limit, skip } = pagination(q);
    const [items, total] = await qb.skip(skip).take(limit).getManyAndCount();

    return { items, total, page, limit };
  }

  async options(userId: string | null, admin = false) {
    const definitions = await this.defs.find({
      where: { isActive: true },
      order: { sortOrder: 'ASC', name: 'ASC' },
    });

    const customers = await this.customers.find({
      where: admin ? {} : { userId: userId! },
      select: ['id', 'firstName', 'lastName', 'phone'],
      take: 500,
      order: { createdAt: 'DESC' },
    });

    const leads = await this.leads
      .createQueryBuilder('lead')
      .select(['lead.id', 'lead.title', 'lead.phone'])
      .where(
        admin
          ? '1=1'
          : '(lead."assignedUserId"=:userId OR (lead."assignedUserId" IS NULL AND lead."createdByUserId"=:userId))',
        { userId },
      )
      .orderBy('lead."createdAt"', 'DESC')
      .limit(500)
      .getMany();

    const users = await this.users.find({
      select: ['id', 'firstName', 'familyName', 'mobile'],
      order: { firstName: 'ASC' },
    });

    return {
      definitions,
      customers,
      leads,
      users,
      currentUserId: userId,
    };
  }

  async get(id: string, userId: string | null, admin = false) {
    const row = await this.detailsQuery().where('task.id=:id', { id }).getOne();

    if (
      !row ||
      row.deletedAt ||
      (!admin &&
        row.assignedUserId !== userId &&
        row.createdByUserId !== userId)
    ) {
      throw new NotFoundException('تسک یافت نشد');
    }

    return row;
  }

  async create(b: CreateTaskDto, userId: string, admin = false) {
    const row = this.tasks.create({
      ...(await this.data(b, undefined, admin, userId)),
      createdByUserId: userId,
    });

    const saved = await this.tasks.save(row);

    if (saved.assignedUserId !== userId) {
      await this.notifications.create([saved.assignedUserId], {
        type: 'task',
        title: `وظیفه جدید: ${saved.title}`,
        body: saved.description || '',
        targetUrl: '/tasks/today',
      });
    }

    await this.audit.record(userId, 'create', 'task', saved.id, {
      assignedUserId: saved.assignedUserId,
    });

    return this.get(saved.id, userId, admin);
  }

  async update(
    id: string,
    b: UpdateTaskDto,
    userId: string | null,
    admin = false,
  ) {
    const row = await this.getBase(id, userId, admin);
    const previousAssigneeId = row.assignedUserId;

    if (!admin && row.createdByUserId !== userId) {
      throw new BadRequestException(
        'فقط ایجادکننده تسک می‌تواند آن را ویرایش کند',
      );
    }

    Object.assign(row, await this.data(b, row, admin, userId || undefined));

    const saved = await this.tasks.save(row);

    await this.audit.record(userId, 'update', 'task', saved.id);

    if (saved.assignedUserId !== previousAssigneeId) {
      await this.notifications.create([saved.assignedUserId], {
        type: 'task',
        title: `وظیفه به شما ارجاع شد: ${saved.title}`,
        body: saved.description || '',
        targetUrl: '/tasks/today',
        idempotencyKey: `task-reassign:${saved.id}:${saved.assignedUserId}`,
      });

      await this.audit.record(userId, 'reassign', 'task', saved.id, {
        from: previousAssigneeId,
        to: saved.assignedUserId,
      });
    }

    return this.get(saved.id, userId, admin);
  }

  async remove(id: string, userId: string | null, admin = false) {
    const row = await this.getBase(id, userId, admin);

    if (!admin && row.createdByUserId !== userId) {
      throw new BadRequestException(
        'فقط ایجادکننده تسک می‌تواند آن را حذف کند',
      );
    }

    row.deletedAt = new Date();
    await this.tasks.save(row);

    await this.audit.record(userId, 'delete', 'task', row.id);

    return { success: true };
  }

  async complete(id: string, userId: string) {
    const row = await this.getBase(id, userId);

    if (row.assignedUserId !== userId) {
      throw new BadRequestException('فقط مسئول وظیفه می‌تواند آن را تکمیل کند');
    }

    row.completedAt = row.completedAt ? null : new Date();

    const saved = await this.tasks.save(row);

    await this.audit.record(
      userId,
      row.completedAt ? 'complete' : 'reopen',
      'task',
      row.id,
    );

    if (row.createdByUserId !== userId) {
      await this.notifications.create([row.createdByUserId], {
        type: 'task_completed',
        title: `وضعیت وظیفه تغییر کرد: ${row.title}`,
        body: '',
        targetUrl: '/tasks/today',
      });
    }

    return this.get(saved.id, userId);
  }

  async restore(id: string, userId: string) {
    const row = await this.tasks.findOneBy({ id });

    if (
      !row ||
      (row.createdByUserId !== userId && row.assignedUserId !== userId)
    ) {
      throw new NotFoundException('وظیفه یافت نشد');
    }

    row.deletedAt = null;

    const saved = await this.tasks.save(row);

    await this.audit.record(userId, 'restore', 'task', id);

    return this.get(saved.id, userId);
  }

  async reassign(id: string, userId: string, assignedUserId: string) {
    const row = await this.getBase(id, userId);

    if (row.createdByUserId !== userId && row.assignedUserId !== userId) {
      throw new BadRequestException(
        'فقط ایجادکننده یا مسئول فعلی می‌تواند تسک را ارجاع دهد',
      );
    }

    const assigned = await this.exists(assignedUserId, this.users, 'کاربر');

    const previousAssigneeId = row.assignedUserId;

    if (assigned === previousAssigneeId) {
      return this.get(row.id, userId);
    }

    row.assignedUserId = assigned!;

    const saved = await this.tasks.save(row);

    await this.notifications.create([assigned!], {
      type: 'task',
      title: `وظیفه ارجاع شد: ${row.title}`,
      body: row.description || '',
      targetUrl: '/tasks/today',
      idempotencyKey: `task-reassign:${saved.id}:${assigned}`,
    });

    await this.audit.record(userId, 'reassign', 'task', saved.id, {
      from: previousAssigneeId,
      to: assigned,
    });

    return this.get(saved.id, userId);
  }

  @Interval(600_000)
  async notifyUpcomingDeadlines() {
    const now = new Date();
    const soon = new Date(now.getTime() + 60 * 60 * 1000);

    const rows = await this.tasks
      .createQueryBuilder('task')
      .where('task."deletedAt" IS NULL AND task."completedAt" IS NULL')
      .andWhere('task."startAt" > :now AND task."startAt" <= :soon', {
        now,
        soon,
      })
      .getMany();

    for (const row of rows) {
      await this.notifications.create([row.assignedUserId], {
        type: 'task_due',
        title: `موعد وظیفه نزدیک است: ${row.title}`,
        body: row.description || '',
        targetUrl: '/tasks/today',
        idempotencyKey: `task-due:${row.id}:${row.startAt.toISOString()}`,
      });
    }
  }
}
