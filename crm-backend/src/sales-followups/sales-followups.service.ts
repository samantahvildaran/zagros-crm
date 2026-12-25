import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, In, Repository } from 'typeorm';
import { CatalogProduct } from '../admin/catalog.entities';
import { Customer } from '../customers/entities/customer.entity';
import {
  Definition,
  DefinitionType,
} from '../definitions/entities/definition.entity';
import { Lead } from '../leads/entities/lead.entity';
import { SalesFollowUp } from './entities/sales-follow-up.entity';
import {
  CreateSalesFollowUpDto,
  RegisterSalesFollowUpResultDto,
  UpdateSalesFollowUpDto,
} from './dto/sales-follow-up.dto';
import { NotificationsService } from '../notifications/notifications.service';
import { User } from '../users/entities/user.entity';

const OPTION_DEFINITION_TYPES: DefinitionType[] = [
  'sales_stage',
  'follow_up_method',
  'referral_source',
  'purchase_power',
  'activity_status',
  'customer_need',
  'price_decision',
  'follow_up_priority',
  'follow_up_result',
  'customer_history',
];

@Injectable()
export class SalesFollowUpsService {
  constructor(
    @InjectRepository(SalesFollowUp)
    private readonly followUps: Repository<SalesFollowUp>,
    @InjectRepository(Customer)
    private readonly customers: Repository<Customer>,
    @InjectRepository(Lead)
    private readonly leads: Repository<Lead>,
    @InjectRepository(CatalogProduct)
    private readonly products: Repository<CatalogProduct>,
    @InjectRepository(Definition)
    private readonly definitions: Repository<Definition>,
    @InjectRepository(User)
    private readonly users: Repository<User>,
    private readonly notifications: NotificationsService,
  ) {}

  private isPhoneFollowUp(method: Definition | null | undefined): boolean {
    return /تماس|تلفن|phone|call/i.test(String(method?.name || ''));
  }

  private async notifyPhoneFollowUp(row: SalesFollowUp, userId: string) {
    const fullName =
      `${row.customer?.firstName || ''} ${row.customer?.lastName || ''}`
        .replace(/\s+/g, ' ')
        .trim() ||
      row.customer?.phone ||
      'مشتری';
    await this.notifications.create([userId], {
      type: 'sales_follow_up_phone',
      title: 'پیگیری تماس تلفنی جدید',
      body: `برای ${fullName} یک پیگیری فروش از نوع تماس تلفنی ثبت شد.`,
      targetUrl: `/sales-followups/${row.id}`,
      idempotencyKey: `sales-follow-up-phone:${row.id}`,
      actorId: userId,
      metadata: {
        salesFollowUpId: row.id,
        customerId: row.customerId,
        channel: 'phone',
      },
    });
  }

  private text(value: unknown): string | null {
    const normalized = String(value ?? '')
      .replace(/\s+/g, ' ')
      .trim();

    return normalized || null;
  }

  private note(value: unknown): string | null {
    const normalized = this.text(value);

    if (normalized && normalized.length > 5000) {
      throw new BadRequestException(
        'یادداشت پیگیری نمی‌تواند بیشتر از ۵۰۰۰ کاراکتر باشد',
      );
    }

    return normalized;
  }

  private probability(value: unknown, fallback = 50): number {
    if (value === undefined || value === null || value === '') {
      return fallback;
    }

    const parsed = Number(value);

    if (!Number.isInteger(parsed) || parsed < 0 || parsed > 100) {
      throw new BadRequestException(
        'احتمال موفقیت باید عددی بین ۰ تا ۱۰۰ باشد',
      );
    }

    return parsed;
  }

  private date(value: unknown, fallback: Date | null = null): Date | null {
    if (value === undefined) return fallback;
    if (value === null || value === '') return null;

    const parsed = new Date(String(value));

    if (Number.isNaN(parsed.getTime())) {
      throw new BadRequestException('تاریخ پیگیری بعدی معتبر نیست');
    }

    return parsed;
  }

  private async definition(
    value: unknown,
    type: DefinitionType,
    label: string,
    required: boolean,
    currentId: string | null = null,
  ): Promise<string | null> {
    if (value === undefined) {
      if (required && !currentId) {
        throw new BadRequestException(`${label} الزامی است`);
      }
      return currentId;
    }

    const id = this.text(value);

    if (!id) {
      if (required) {
        throw new BadRequestException(`${label} الزامی است`);
      }
      return null;
    }

    const row = await this.definitions.findOne({
      where: { id, isActive: true },
    });

    if (!row || row.type !== type) {
      throw new BadRequestException(`${label} انتخاب‌شده معتبر نیست`);
    }

    return row.id;
  }

  private async customer(
    value: unknown,
    userId: string,
    currentId?: string,
  ): Promise<string> {
    if (value === undefined && currentId) return currentId;

    const id = this.text(value);

    if (!id) {
      throw new BadRequestException('انتخاب مشتری الزامی است');
    }

    const row = await this.customers.findOne({
      where: {
        id,
        userId,
        isActive: true,
      },
    });

    if (!row) {
      throw new BadRequestException(
        'مشتری انتخاب‌شده در فهرست مشتریان شما وجود ندارد',
      );
    }

    return row.id;
  }

  private async product(value: unknown, currentId?: number): Promise<number> {
    if (value === undefined && currentId) return currentId;

    const id = Number(value);

    if (!Number.isInteger(id) || id <= 0) {
      throw new BadRequestException('انتخاب محصول الزامی است');
    }

    const row = await this.products.findOne({
      where: {
        id,
        available: true,
      },
    });

    if (!row) {
      throw new BadRequestException('محصول انتخاب‌شده فعال یا معتبر نیست');
    }

    return row.id;
  }

  private async lead(
    value: unknown,
    userId: string,
    customerId: string,
    currentId: string | null = null,
  ): Promise<string | null> {
    if (value === undefined) return currentId;

    const id = this.text(value);
    if (!id) return null;

    const row = await this.leads.findOne({
      where: { id, isActive: true },
    });

    if (
      !row ||
      (row.assignedUserId !== userId &&
        !(row.assignedUserId === null && row.createdByUserId === userId))
    ) {
      throw new BadRequestException('سرنخ انتخاب‌شده در دسترس شما نیست');
    }

    if (row.customerId && row.customerId !== customerId) {
      throw new BadRequestException('سرنخ انتخاب‌شده به مشتری دیگری متصل است');
    }

    return row.id;
  }

  private async needs(
    value: unknown,
    current: Definition[] = [],
  ): Promise<Definition[]> {
    if (value === undefined) return current;

    if (!Array.isArray(value)) {
      throw new BadRequestException(
        'نیازهای مشتری باید به صورت لیست ارسال شود',
      );
    }

    const ids = Array.from(
      new Set(
        value
          .map((item) => this.text(item))
          .filter((item): item is string => Boolean(item)),
      ),
    );

    if (ids.length > 20) {
      throw new BadRequestException(
        'حداکثر ۲۰ نیاز برای هر پیگیری قابل انتخاب است',
      );
    }

    if (ids.length === 0) return [];

    const rows = await this.definitions.find({
      where: {
        id: In(ids),
        type: 'customer_need',
        isActive: true,
      },
    });

    if (rows.length !== ids.length) {
      throw new BadRequestException('یکی از نیازهای انتخاب‌شده معتبر نیست');
    }

    const map = new Map(rows.map((row) => [row.id, row]));
    return ids.map((id) => map.get(id)!);
  }

  private async applyPayload(
    row: SalesFollowUp,
    body: CreateSalesFollowUpDto | UpdateSalesFollowUpDto,
    userId: string,
  ) {
    const customerId = await this.customer(
      body.customerId,
      userId,
      row.customerId,
    );

    const productId = await this.product(body.productId, row.productId);

    const [
      salesStageDefinitionId,
      followUpMethodDefinitionId,
      referralSourceDefinitionId,
      purchasePowerDefinitionId,
      activityStatusDefinitionId,
      priceDecisionDefinitionId,
      priorityDefinitionId,
      customerNeeds,
    ] = await Promise.all([
      this.definition(
        body.salesStageDefinitionId,
        'sales_stage',
        'مرحله فروش',
        false,
        row.salesStageDefinitionId,
      ),
      this.definition(
        body.followUpMethodDefinitionId,
        'follow_up_method',
        'روش پیگیری',
        false,
        row.followUpMethodDefinitionId,
      ),
      this.definition(
        body.referralSourceDefinitionId,
        'referral_source',
        'منبع لید',
        false,
        row.referralSourceDefinitionId,
      ),
      this.definition(
        body.purchasePowerDefinitionId,
        'purchase_power',
        'قدرت خرید',
        false,
        row.purchasePowerDefinitionId,
      ),
      this.definition(
        body.activityStatusDefinitionId,
        'activity_status',
        'وضعیت فعالیت',
        false,
        row.activityStatusDefinitionId,
      ),
      this.definition(
        body.priceDecisionDefinitionId,
        'price_decision',
        'تصمیم‌گیری قیمت',
        false,
        row.priceDecisionDefinitionId,
      ),
      this.definition(
        body.priorityDefinitionId,
        'follow_up_priority',
        'اولویت پیگیری',
        false,
        row.priorityDefinitionId,
      ),
      this.needs(body.customerNeedDefinitionIds, row.customerNeeds || []),
    ]);

    const leadId = await this.lead(body.leadId, userId, customerId, row.leadId);

    Object.assign(row, {
      userId,
      customerId,
      leadId,
      productId,
      salesStageDefinitionId,
      followUpMethodDefinitionId,
      referralSourceDefinitionId,
      purchasePowerDefinitionId,
      activityStatusDefinitionId,
      priceDecisionDefinitionId,
      priorityDefinitionId,
      successProbability: this.probability(
        body.successProbability,
        row.successProbability ?? 50,
      ),
      note: body.note === undefined ? row.note : this.note(body.note),
      nextFollowUpAt: this.date(body.nextFollowUpAt, row.nextFollowUpAt),
      customerNeeds,
    });

    return row;
  }

  async options(userId: string) {
    const [definitions, customers, products, leads] = await Promise.all([
      this.definitions.find({
        where: {
          type: In(OPTION_DEFINITION_TYPES),
          isActive: true,
        },
        order: {
          type: 'ASC',
          sortOrder: 'ASC',
          name: 'ASC',
        },
      }),
      this.customers.find({
        where: {
          userId,
          isActive: true,
        } as any,
        select: ['id', 'firstName', 'lastName', 'phone', 'email'],
        order: {
          createdAt: 'DESC',
        },
        take: 500,
      }),
      this.products.find({
        where: { available: true },
        order: { name: 'ASC' },
        take: 1000,
      }),
      this.leads
        .createQueryBuilder('lead')
        .select([
          'lead.id',
          'lead.title',
          'lead.phone',
          'lead.customerId',
          'lead.sourceDefinitionId',
          'lead.salesStageDefinitionId',
          'lead.assignedUserId',
          'lead.createdByUserId',
        ])
        .where('lead."isActive" = true')
        .andWhere(
          new Brackets((qb) =>
            qb
              .where('lead."assignedUserId" = :userId', { userId })
              .orWhere(
                '(lead."assignedUserId" IS NULL AND lead."createdByUserId" = :userId)',
                { userId },
              ),
          ),
        )
        .orderBy('lead."createdAt"', 'DESC')
        .take(500)
        .getMany(),
    ]);

    const byType = (type: DefinitionType) =>
      definitions
        .filter((item) => item.type === type)
        .map((item) => ({
          id: item.id,
          name: item.name,
          color: item.color,
          icon: item.icon,
          sortOrder: item.sortOrder,
        }));

    return {
      definitions: {
        salesStages: byType('sales_stage'),
        followUpResults: byType('follow_up_result'),
        customerHistory: byType('customer_history'),
        followUpMethods: byType('follow_up_method'),
        referralSources: byType('referral_source'),
        purchasePowers: byType('purchase_power'),
        activityStatuses: byType('activity_status'),
        customerNeeds: byType('customer_need'),
        priceDecisions: byType('price_decision'),
        priorities: byType('follow_up_priority'),
      },
      customers: customers.map((customer) => ({
        id: customer.id,
        fullName:
          `${customer.firstName || ''} ${customer.lastName || ''}`
            .replace(/\s+/g, ' ')
            .trim() || 'بدون نام',
        phone: customer.phone,
        email: customer.email || null,
      })),
      products: products.map((product) => ({
        id: product.id,
        name: product.name,
        unit: product.unit,
        cashPrice: product.cashPrice,
        creditPrice: product.creditPrice,
        available: product.available,
      })),
      leads: leads.map((lead) => ({
        id: lead.id,
        title: lead.title,
        phone: lead.phone,
        customerId: lead.customerId,
        sourceDefinitionId: lead.sourceDefinitionId,
        salesStageDefinitionId: lead.salesStageDefinitionId,
      })),
    };
  }

  list(userId: string, query: any = {}) {
    const qb = this.followUps
      .createQueryBuilder('followup')
      .leftJoinAndSelect('followup.customer', 'customer')
      .leftJoinAndSelect(
        'customer.customerTypeDefinition',
        'customerTypeDefinition',
      )
      .leftJoinAndSelect('followup.lead', 'lead')
      .leftJoinAndSelect('followup.product', 'product')
      .leftJoinAndSelect('followup.salesStage', 'salesStage')
      .leftJoinAndSelect('followup.followUpMethod', 'followUpMethod')
      .leftJoinAndSelect('followup.referralSource', 'referralSource')
      .leftJoinAndSelect('followup.purchasePower', 'purchasePower')
      .leftJoinAndSelect('followup.activityStatus', 'activityStatus')
      .leftJoinAndSelect('followup.priceDecision', 'priceDecision')
      .leftJoinAndSelect('followup.priority', 'priority')
      .leftJoinAndSelect('followup.customerNeeds', 'customerNeeds')
      .where('followup."userId" = :userId', { userId });

    if (query.includeInactive !== 'true') {
      qb.andWhere('followup."isActive" = true');
    }

    if (query.customerId) {
      qb.andWhere('followup."customerId" = :customerId', {
        customerId: query.customerId,
      });
    }

    if (query.leadId) {
      qb.andWhere('followup."leadId" = :leadId', {
        leadId: query.leadId,
      });
    }

    if (query.salesStageDefinitionId) {
      qb.andWhere(
        'followup."salesStageDefinitionId" = :salesStageDefinitionId',
        {
          salesStageDefinitionId: query.salesStageDefinitionId,
        },
      );
    }

    const q = this.text(query.q);
    if (q) {
      qb.andWhere(
        new Brackets((inner) =>
          inner
            .where('customer."firstName" ILIKE :q', { q: `%${q}%` })
            .orWhere('customer."lastName" ILIKE :q', { q: `%${q}%` })
            .orWhere('customer.phone ILIKE :q', { q: `%${q}%` })
            .orWhere('product.name ILIKE :q', { q: `%${q}%` })
            .orWhere('followup.note ILIKE :q', { q: `%${q}%` }),
        ),
      );
    }

    return qb.orderBy('followup."createdAt"', 'DESC').getMany();
  }

  async get(id: string, userId: string) {
    const row = await this.followUps.findOne({
      where: { id, userId },
      relations: {
        customer: { customerTypeDefinition: true },
        lead: true,
        product: true,
        salesStage: true,
        followUpMethod: true,
        referralSource: true,
        purchasePower: true,
        activityStatus: true,
        priceDecision: true,
        priority: true,
        customerNeeds: true,
      },
    });

    if (!row) {
      throw new NotFoundException('پیگیری فروش یافت نشد');
    }

    return row;
  }

  async create(body: CreateSalesFollowUpDto, userId: string) {
    const row = this.followUps.create({
      userId,
      customerId: '',
      leadId: null,
      productId: 0,
      salesStageDefinitionId: null,
      followUpMethodDefinitionId: null,
      referralSourceDefinitionId: null,
      purchasePowerDefinitionId: null,
      activityStatusDefinitionId: null,
      priceDecisionDefinitionId: null,
      priorityDefinitionId: null,
      successProbability: 50,
      note: null,
      nextFollowUpAt: null,
      isActive: true,
      customerNeeds: [],
    });

    await this.applyPayload(row, body, userId);
    const saved = await this.followUps.save(row);
    const result = await this.get(saved.id, userId);
    if (this.isPhoneFollowUp(result.followUpMethod))
      await this.notifyPhoneFollowUp(result, userId);
    return result;
  }

  async update(id: string, body: UpdateSalesFollowUpDto, userId: string) {
    const row = await this.get(id, userId);
    await this.applyPayload(row, body, userId);
    await this.followUps.save(row);
    return this.get(id, userId);
  }

  async remove(id: string, userId: string) {
    const row = await this.get(id, userId);
    row.isActive = false;
    await this.followUps.save(row);

    return {
      success: true,
      message: 'پیگیری فروش از فهرست فعال خارج شد',
    };
  }

  async registerResult(
    id: string,
    userId: string,
    body: RegisterSalesFollowUpResultDto,
  ) {
    const row = await this.get(id, userId);

    row.resultType = body.resultType;
    row.resultNote = this.text(body.note);
    row.resultRegisteredAt = new Date();
    row.customerHistoryDefinitionId = body.customerHistoryDefinitionId || null;
    row.estimatedCredit = body.estimatedCredit ?? null;
    if (body.purchaseIntent !== undefined && body.purchaseIntent !== null)
      row.successProbability = body.purchaseIntent;
    await this.followUps.save(row);

    return {
      success: true,
      message: 'نتیجه پیگیری با موفقیت ثبت شد',
      data: await this.get(id, userId),
    };
  }
}
