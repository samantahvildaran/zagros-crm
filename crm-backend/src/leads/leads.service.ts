import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository } from 'typeorm';
import { Customer } from '../customers/entities/customer.entity';
import {
  Definition,
  DefinitionType,
} from '../definitions/entities/definition.entity';
import { User } from '../users/entities/user.entity';
import { Lead } from './entities/lead.entity';

@Injectable()
export class LeadsService {
  constructor(
    @InjectRepository(Lead) private leads: Repository<Lead>,
    @InjectRepository(Definition) private definitions: Repository<Definition>,
    @InjectRepository(User) private users: Repository<User>,
    @InjectRepository(Customer) private customers: Repository<Customer>,
  ) {}
  private relations = [
    'source',
    'status',
    'salesStage',
    'industry',
    'assignedUser',
    'customer',
  ];
  private text(value: unknown) {
    const v = String(value ?? '')
      .replace(/\s+/g, ' ')
      .trim();
    return v || null;
  }
  private async definition(id: unknown, type: DefinitionType) {
    const value = this.text(id);
    if (!value) return null;
    const row = await this.definitions.findOne({ where: { id: value } });
    if (!row || row.type !== type)
      throw new BadRequestException(
        'تعریف انتخاب‌شده با نوع مورد انتظار مطابقت ندارد',
      );
    return row.id;
  }
  private async foreign(id: unknown, repo: Repository<any>, label: string) {
    const value = this.text(id);
    if (!value) return null;
    if (!(await repo.exist({ where: { id: value } })))
      throw new BadRequestException(`${label} معتبر نیست`);
    return value;
  }
  private async payload(body: any, current?: Lead, admin = false) {
    const title =
      body.title === undefined ? current?.title : this.text(body.title);
    if (!title) throw new BadRequestException('عنوان سرنخ الزامی است');
    const phone =
      body.phone === undefined
        ? current?.phone
        : String(body.phone || '').replace(/\D/g, '');
    if (!/^09\d{9}$/.test(phone || ''))
      throw new BadRequestException('شماره موبایل معتبر نیست');
    const email =
      body.email === undefined ? current?.email : this.text(body.email);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      throw new BadRequestException('ایمیل معتبر نیست');
    const estimatedValue =
      body.estimatedValue === undefined
        ? current?.estimatedValue
        : body.estimatedValue === null || body.estimatedValue === ''
          ? null
          : Number(body.estimatedValue);
    if (
      estimatedValue != null &&
      (!Number.isFinite(estimatedValue) || estimatedValue < 0)
    )
      throw new BadRequestException('ارزش تخمینی نامعتبر است');
    const nextFollowUpAt =
      body.nextFollowUpAt === undefined
        ? current?.nextFollowUpAt
        : body.nextFollowUpAt
          ? new Date(body.nextFollowUpAt)
          : null;
    if (nextFollowUpAt && Number.isNaN(nextFollowUpAt.getTime()))
      throw new BadRequestException('تاریخ پیگیری معتبر نیست');
    return {
      title,
      phone,
      email,
      estimatedValue,
      firstName:
        body.firstName === undefined
          ? current?.firstName
          : this.text(body.firstName) || '',
      lastName:
        body.lastName === undefined
          ? current?.lastName
          : this.text(body.lastName) || '',
      notes: body.notes === undefined ? current?.notes : this.text(body.notes),
      nextFollowUpAt,
      isActive:
        body.isActive === undefined
          ? (current?.isActive ?? true)
          : Boolean(body.isActive),
      sourceDefinitionId: await this.definition(
        body.sourceDefinitionId === undefined
          ? current?.sourceDefinitionId
          : body.sourceDefinitionId,
        'referral_source',
      ),
      statusDefinitionId: await this.definition(
        body.statusDefinitionId === undefined
          ? current?.statusDefinitionId
          : body.statusDefinitionId,
        'lead_status',
      ),
      salesStageDefinitionId: await this.definition(
        body.salesStageDefinitionId === undefined
          ? current?.salesStageDefinitionId
          : body.salesStageDefinitionId,
        'sales_stage',
      ),
      industryDefinitionId: await this.definition(
        body.industryDefinitionId === undefined
          ? current?.industryDefinitionId
          : body.industryDefinitionId,
        'industry',
      ),
      customerId: await this.foreign(
        body.customerId === undefined ? current?.customerId : body.customerId,
        this.customers,
        'مشتری',
      ),
      assignedUserId: admin
        ? await this.foreign(
            body.assignedUserId === undefined
              ? current?.assignedUserId
              : body.assignedUserId,
            this.users,
            'کاربر',
          )
        : (current?.assignedUserId ?? null),
    };
  }
  list(userId: string | null, q: any, admin = false) {
    const qb = this.leads
      .createQueryBuilder('lead')
      .leftJoinAndSelect('lead.source', 'source')
      .leftJoinAndSelect('lead.status', 'status')
      .leftJoinAndSelect('lead.salesStage', 'salesStage')
      .leftJoinAndSelect('lead.industry', 'industry')
      .leftJoinAndSelect('lead.assignedUser', 'assignedUser')
      .orderBy('lead."createdAt"', 'DESC');
    if (q.includeInactive !== 'true') qb.andWhere('lead."isActive" = true');
    if (!admin)
      qb.andWhere(
        new Brackets((x) =>
          x
            .where('lead."assignedUserId" = :userId', { userId })
            .orWhere(
              '(lead."assignedUserId" IS NULL AND lead."createdByUserId" = :userId)',
              { userId },
            ),
        ),
      );
    if (q.q)
      qb.andWhere('(lead.title ILIKE :q OR lead.phone ILIKE :q)', {
        q: `%${q.q}%`,
      });
    for (const [key, col] of [
      ['source', 'sourceDefinitionId'],
      ['status', 'statusDefinitionId'],
      ['salesStage', 'salesStageDefinitionId'],
      ['industry', 'industryDefinitionId'],
      ['assignedUserId', 'assignedUserId'],
    ])
      if (q[key]) qb.andWhere(`lead."${col}" = :${key}`, { [key]: q[key] });
    return qb.getMany();
  }
  async get(id: string, userId: string | null, admin = false) {
    const row = await this.leads.findOne({
      where: { id },
      relations: this.relations,
    });
    if (
      !row ||
      (!admin &&
        row.assignedUserId !== userId &&
        !(row.assignedUserId === null && row.createdByUserId === userId))
    )
      throw new NotFoundException('سرنخ یافت نشد');
    return row;
  }
  async create(body: any, userId: string | null, admin = false) {
    const row = this.leads.create({
      ...(await this.payload(body, undefined, admin)),
      createdByUserId: userId,
      assignedUserId: admin
        ? await this.foreign(body.assignedUserId, this.users, 'کاربر')
        : body.assignedUserId === undefined
          ? userId
          : await this.foreign(body.assignedUserId, this.users, 'کاربر'),
    });
    return this.leads.save(row);
  }
  async update(id: string, body: any, userId: string | null, admin = false) {
    const row = await this.get(id, userId, admin);
    Object.assign(row, await this.payload(body, row, admin));
    return this.leads.save(row);
  }
  async remove(id: string, userId: string | null, admin = false) {
    const row = await this.get(id, userId, admin);
    row.isActive = false;
    await this.leads.save(row);
    return { success: true };
  }
  definitionsOptions() {
    return this.definitions.find({
      where: { isActive: true },
      order: { sortOrder: 'ASC', name: 'ASC' },
    });
  }
  async adminOptions() {
    return {
      definitions: await this.definitionsOptions(),
      users: await this.users.find({
        select: ['id', 'firstName', 'familyName', 'mobile'],
        order: { firstName: 'ASC' },
      }),
      customers: await this.customers.find({
        select: ['id', 'firstName', 'lastName', 'phone'],
        take: 500,
        order: { createdAt: 'DESC' },
      }),
    };
  }
}
