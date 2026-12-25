import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Not, Repository } from 'typeorm';
import { SalesQuote } from '../admin/catalog.entities';
import {
  Definition,
  DefinitionType,
} from '../definitions/entities/definition.entity';
import { LoyaltyService } from '../loyalty/loyalty.service';
import { User, UserStatus } from '../users/entities/user.entity';
import { SalesTeam } from '../users/entities/sales-team.entity';
import { CustomerCreditParameter } from '../definitions/entities/customer-credit-parameter.entity';
import { Customer } from './entities/customer.entity';
import {
  CustomerCreditGrade,
  CustomerCreditParameterValue,
} from './entities/customer-credit-parameter-value.entity';

type CustomerCreditParameterInput = {
  parameterId?: string;
  value?: number | string | null;
};

type PreparedCustomerCreditValue = {
  parameter: CustomerCreditParameter;
  parameterId: string;
  value: number | null;
  grade: CustomerCreditGrade | null;
};

type CustomerInput = {
  fullName?: string;
  businessName?: string;
  managerFullName?: string;
  liaisonFullName?: string;
  purchasePowerAmount?: number;
  metadata?: Record<string, any>;
  phone?: string;
  mobile?: string;
  email?: string | null;
  dateOfBirth?: string | null;
  province?: string | null;
  city?: string | null;
  address?: string | null;
  postalCode?: string | null;
  customerTypeId?: string | null;
  activityTypeId?: string | null;
  industryId?: string | null;
  purchasePowerId?: string | null;
  referralSourceId?: string | null;
  isActive?: boolean;
  loyaltyTier?: string | null;
  creditParameterValues?: CustomerCreditParameterInput[];
};

type AdminCustomerInput = CustomerInput & {
  assignedUserId?: string | null;
};

type Options = {
  page?: number;
  limit?: number;
  q?: string;
  mobile?: string;
  email?: string;
  level?: string;
  status?: string;
  clubOnly?: boolean;
  sortKey?: string;
  sortDir?: 'asc' | 'desc';
};

type AdminOptions = Options & {
  assignedUserId?: string;
  assignment?: 'assigned' | 'unassigned';
};

type DefinitionMap = Map<string, Definition>;

@Injectable()
export class CustomersService {
  constructor(
    @InjectRepository(Customer)
    private readonly customers: Repository<Customer>,
    @InjectRepository(SalesQuote)
    private readonly quotes: Repository<SalesQuote>,
    @InjectRepository(Definition)
    private readonly definitions: Repository<Definition>,
    @InjectRepository(CustomerCreditParameter)
    private readonly creditParameters: Repository<CustomerCreditParameter>,
    @InjectRepository(CustomerCreditParameterValue)
    private readonly creditParameterValues: Repository<CustomerCreditParameterValue>,
    private readonly loyaltyService: LoyaltyService,
  ) {}

  private get users(): Repository<User> {
    return this.customers.manager.getRepository(User);
  }

  private get salesTeams(): Repository<SalesTeam> {
    return this.customers.manager.getRepository(SalesTeam);
  }

  /**
   * کارشناس فروش فقط مشتری‌های خودش را می‌بیند.
   * مدیر یک تیم فعال، مشتری‌های خودش و اعضای همان تیم را می‌بیند.
   * هیچ کاربری به مشتری‌های تیم دیگر دسترسی ندارد.
   */
  private async visibleCustomerOwnerIds(userId: string) {
    const user = await this.users.findOne({
      where: { id: userId },
    });

    if (!user?.teamId) {
      return [userId];
    }

    const team = await this.salesTeams.findOne({
      where: { id: user.teamId },
    });

    if (!team || !team.active || team.managerId !== userId) {
      return [userId];
    }

    const members = await this.users.find({
      where: { teamId: team.id },
      select: ['id'],
    });

    const ids = members.map((member) => member.id);

    return ids.length ? ids : [userId];
  }

  private normalizeDigits(value: unknown) {
    return String(value ?? '')
      .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
      .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));
  }

  private phone(value: unknown) {
    return this.normalizeDigits(value).replace(/\D/g, '');
  }

  private validatePhone(value: unknown) {
    const phone = this.phone(value);

    if (phone.length > 11) {
      throw new BadRequestException(
        'شماره موبایل نمی‌تواند بیشتر از ۱۱ رقم باشد',
      );
    }

    if (!/^09\d{9}$/.test(phone)) {
      throw new BadRequestException(
        'شماره موبایل باید ۱۱ رقم و با 09 شروع شود',
      );
    }

    return phone;
  }

  private name(value: unknown) {
    return String(value || '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  private text(value: unknown) {
    const v = String(value ?? '').trim();
    return v || null;
  }

  private limitedText(
    value: unknown,
    label: string,
    maxLength: number,
  ): string | null {
    const normalized = this.text(value);

    if (normalized && normalized.length > maxLength) {
      throw new BadRequestException(
        `${label} نمی‌تواند بیشتر از ${maxLength} کاراکتر باشد`,
      );
    }

    return normalized;
  }

  private validateEmail(value: unknown) {
    const email = this.limitedText(value, 'ایمیل', 150);

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new BadRequestException('ایمیل معتبر نیست');
    }

    return email;
  }

  private validatePostalCode(value: unknown) {
    const postalCode = this.text(value);

    if (!postalCode) return null;

    const normalized = this.normalizeDigits(postalCode).replace(/\D/g, '');

    if (!/^\d{10}$/.test(normalized)) {
      throw new BadRequestException('کد پستی باید دقیقاً ۱۰ رقم باشد');
    }

    return normalized;
  }

  private validateFullName(value: unknown) {
    const fullName = this.name(value);

    if (!fullName) {
      throw new BadRequestException('نام و نام خانوادگی الزامی است');
    }

    if (fullName.length > 100) {
      throw new BadRequestException(
        'نام و نام خانوادگی نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد',
      );
    }

    return fullName;
  }

  private validateCustomerTextFields(body: CustomerInput) {
    return {
      email: this.validateEmail(body.email),
      province: this.limitedText(body.province, 'استان', 100),
      city: this.limitedText(body.city, 'شهر', 100),
      address: this.limitedText(body.address, 'آدرس', 500),
      postalCode: this.validatePostalCode(body.postalCode),
      businessName: this.limitedText(body.businessName, 'نام کسب‌وکار', 150),
      managerFullName: this.limitedText(body.managerFullName, 'نام مدیر', 150),
      liaisonFullName: this.limitedText(
        body.liaisonFullName,
        'نام مسئول رابط',
        150,
      ),
    };
  }

  private creditValue(value: unknown) {
    const parsed = Number(value ?? 0);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  private definitionId(value: unknown): string | null {
    const normalized = String(value ?? '').trim();
    return normalized || null;
  }

  private async validateLoyaltyTier(
    userId: string,
    value: unknown,
    current?: Customer,
  ): Promise<string | null> {
    if (value === undefined) {
      return current?.loyaltyTier ?? null;
    }

    const normalized = this.text(value);

    if (!normalized) {
      return null;
    }

    if (
      current?.loyaltyTier &&
      current.loyaltyTier.localeCompare(normalized, 'fa', {
        sensitivity: 'base',
      }) === 0
    ) {
      return current.loyaltyTier;
    }

    const result = await this.loyaltyService.getActiveTiers(userId);
    const tiers = Array.isArray(result?.data) ? result.data : [];

    const match = tiers.find(
      (tier) =>
        String(tier.name || '').localeCompare(normalized, 'fa', {
          sensitivity: 'base',
        }) === 0,
    );

    if (!match) {
      throw new BadRequestException('سطح مشتری انتخاب‌شده معتبر نیست');
    }

    return String(match.name);
  }

  private definitionValue(id: string | null, definitions: DefinitionMap) {
    if (!id) return null;

    const item = definitions.get(id);
    if (!item) {
      return { id, name: null };
    }

    return {
      id: item.id,
      name: item.name,
      isActive: item.isActive,
    };
  }

  private serialize(
    customer: Customer,
    quoteCount = 0,
    quoteTotal = 0,
    definitions: DefinitionMap = new Map(),
  ) {
    const creditLimit = this.creditValue(customer.creditLimit);
    const creditReserved = this.creditValue(customer.creditReserved);
    const creditUsed = this.creditValue(customer.creditUsed);

    // رابطه User را مستقیم در خروجی پخش نکن؛ ممکن است شامل فیلدهای حساس باشد.
    const { user, ...safeCustomer } = customer;

    const assignedEmployee = user
      ? {
          id: user.id,
          firstName: user.firstName,
          familyName: user.familyName,
          fullName:
            this.name(`${user.firstName || ''} ${user.familyName || ''}`) ||
            user.username ||
            user.mobile,
          username: user.username || null,
          mobile: user.mobile,
          email: user.email || null,
          jobTitle: user.jobTitle || null,
          status: user.status,
        }
      : null;

    return {
      ...safeCustomer,
      creditLimit,
      creditReserved,
      creditUsed,
      creditAvailable: Math.max(0, creditLimit - creditReserved - creditUsed),
      fullName:
        this.name(`${customer.firstName} ${customer.lastName}`) || 'بدون نام',
      mobile: customer.phone,
      code:
        customer.memberCode ||
        `CRM-${customer.id.replace(/-/g, '').slice(0, 8).toUpperCase()}`,
      quoteCount,
      quoteTotal,
      assignedUserId: customer.userId,
      assignedEmployee,
      customerType: this.definitionValue(customer.customerTypeId, definitions),
      activityType: this.definitionValue(customer.activityTypeId, definitions),
      industry: this.definitionValue(customer.industryId, definitions),
      purchasePower: this.definitionValue(
        customer.purchasePowerId,
        definitions,
      ),
      referralSource: this.definitionValue(
        customer.referralSourceId,
        definitions,
      ),
    };
  }

  /**
   * شماره موبایل Customer در سطح کل کارخانه یکتا فرض می‌شود،
   * نه فقط در محدوده یک کارشناس فروش.
   */
  private async validate(body: CustomerInput, excludeId?: string) {
    const fullName = this.validateFullName(body.fullName);
    const phone = this.validatePhone(body.phone ?? body.mobile);

    // اعتبارسنجی سایر فیلدهای متنی نیز در همین لایه انجام می‌شود تا
    // درخواست مستقیم API نتواند محدودیت‌های فرم را دور بزند.
    this.validateCustomerTextFields(body);

    const existing = await this.customers.findOne({
      where: {
        phone,
        ...(excludeId ? { id: Not(excludeId) } : {}),
      },
      select: ['id'],
    });

    if (existing) {
      throw new BadRequestException(
        'مشتری دیگری با این شماره موبایل قبلاً در کارخانه ثبت شده است',
      );
    }

    return { fullName, phone };
  }

  private creditParameterNumericValue(
    value: unknown,
    label = 'مقدار پارامتر اعتبار',
  ) {
    if (value === undefined || value === null || value === '') {
      return null;
    }

    const parsed = Number(value);

    if (!Number.isFinite(parsed) || parsed < 0) {
      throw new BadRequestException(`${label} باید عددی و صفر یا بیشتر باشد`);
    }

    if (parsed > 999_999_999_999_999.999) {
      throw new BadRequestException(`${label} بیشتر از حد مجاز است`);
    }

    return Math.round(parsed * 1000) / 1000;
  }

  private creditGrade(
    parameter: CustomerCreditParameter,
    value: number,
  ): CustomerCreditGrade {
    const a = Number(parameter.gradeA);
    const b = Number(parameter.gradeB);
    const c = Number(parameter.gradeC);
    const d = Number(parameter.gradeD);
    const e = Number(parameter.gradeE);

    if (![a, b, c, d, e].every(Number.isFinite)) {
      throw new BadRequestException(
        `تنظیمات رتبه‌بندی پارامتر «${parameter.name}» نامعتبر است`,
      );
    }

    if (!(a >= b && b >= c && c >= d && d >= e)) {
      throw new BadRequestException(
        `مقادیر A تا E پارامتر «${parameter.name}» باید از A به E نزولی باشند`,
      );
    }

    if (value >= a) return 'A';
    if (value >= b) return 'B';
    if (value >= c) return 'C';
    if (value >= d) return 'D';
    return 'E';
  }

  private async prepareCreditParameterValues(
    input: CustomerCreditParameterInput[] | undefined,
  ): Promise<PreparedCustomerCreditValue[] | undefined> {
    if (input === undefined) return undefined;

    if (!Array.isArray(input)) {
      throw new BadRequestException('پارامترهای اعتبار مشتری نامعتبر هستند');
    }

    if (input.length > 100) {
      throw new BadRequestException(
        'حداکثر ۱۰۰ پارامتر اعتبار در هر درخواست قابل ثبت است',
      );
    }

    const normalized = input.map((item) => ({
      parameterId: String(item?.parameterId || '').trim(),
      rawValue: item?.value,
    }));

    if (normalized.some((item) => !item.parameterId)) {
      throw new BadRequestException('شناسه پارامتر اعتبار الزامی است');
    }

    const uniqueIds = Array.from(
      new Set(normalized.map((item) => item.parameterId)),
    );

    if (uniqueIds.length !== normalized.length) {
      throw new BadRequestException(
        'یک پارامتر اعتبار بیش از یک بار ارسال شده است',
      );
    }

    if (!uniqueIds.length) return [];

    const parameters = await this.creditParameters.find({
      where: {
        id: In(uniqueIds),
        isActive: true,
      },
    });

    if (parameters.length !== uniqueIds.length) {
      throw new BadRequestException(
        'یک یا چند پارامتر اعتبار غیرفعال یا نامعتبر هستند',
      );
    }

    const parameterMap = new Map(
      parameters.map((parameter) => [parameter.id, parameter]),
    );

    return normalized.map((item) => {
      const parameter = parameterMap.get(item.parameterId)!;
      const value = this.creditParameterNumericValue(
        item.rawValue,
        `مقدار «${parameter.name}»`,
      );

      return {
        parameter,
        parameterId: parameter.id,
        value,
        grade: value === null ? null : this.creditGrade(parameter, value),
      };
    });
  }

  private async persistCreditParameterValues(
    customerId: string,
    prepared: PreparedCustomerCreditValue[] | undefined,
  ) {
    if (prepared === undefined) return;

    const deleteIds = prepared
      .filter((item) => item.value === null)
      .map((item) => item.parameterId);

    if (deleteIds.length) {
      await this.creditParameterValues.delete({
        customerId,
        parameterId: In(deleteIds),
      });
    }

    const rows = prepared
      .filter(
        (
          item,
        ): item is PreparedCustomerCreditValue & {
          value: number;
          grade: CustomerCreditGrade;
        } => item.value !== null && item.grade !== null,
      )
      .map((item) =>
        this.creditParameterValues.create({
          customerId,
          parameterId: item.parameterId,
          value: item.value,
          grade: item.grade,
        }),
      );

    if (rows.length) {
      await this.creditParameterValues.upsert(rows, {
        conflictPaths: ['customerId', 'parameterId'],
        skipUpdateIfNoValuesChanged: true,
      });
    }
  }

  private async customerCreditValuesPayload(customerId: string) {
    const rows = await this.creditParameterValues.find({
      where: { customerId },
      relations: {
        parameter: true,
      },
      order: {
        updatedAt: 'DESC',
      },
    });

    return rows.map((row) => ({
      id: row.id,
      parameterId: row.parameterId,
      parameterName: row.parameter?.name || 'پارامتر حذف‌شده',
      unit: row.parameter?.unit || null,
      value: Number(row.value),
      grade: row.grade,
      parameterActive: row.parameter?.isActive !== false,
      gradeA: row.parameter ? Number(row.parameter.gradeA) : null,
      gradeB: row.parameter ? Number(row.parameter.gradeB) : null,
      gradeC: row.parameter ? Number(row.parameter.gradeC) : null,
      gradeD: row.parameter ? Number(row.parameter.gradeD) : null,
      gradeE: row.parameter ? Number(row.parameter.gradeE) : null,
      updatedAt: row.updatedAt,
    }));
  }

  private async validateDefinition(
    id: string | null,
    expectedType: DefinitionType,
    label: string,
  ): Promise<string | null> {
    if (!id) return null;

    const definition = await this.definitions.findOne({
      where: { id },
    });

    if (!definition || definition.type !== expectedType) {
      throw new BadRequestException(`${label} انتخاب‌شده معتبر نیست`);
    }

    return definition.id;
  }

  private async resolveDefinitionIds(body: CustomerInput, current?: Customer) {
    const customerTypeId =
      body.customerTypeId === undefined
        ? (current?.customerTypeId ?? null)
        : this.definitionId(body.customerTypeId);

    const activityTypeId =
      body.activityTypeId === undefined
        ? (current?.activityTypeId ?? null)
        : this.definitionId(body.activityTypeId);

    const industryId =
      body.industryId === undefined
        ? (current?.industryId ?? null)
        : this.definitionId(body.industryId);

    const purchasePowerId =
      body.purchasePowerId === undefined
        ? (current?.purchasePowerId ?? null)
        : this.definitionId(body.purchasePowerId);

    const referralSourceId =
      body.referralSourceId === undefined
        ? (current?.referralSourceId ?? null)
        : this.definitionId(body.referralSourceId);

    const [
      validCustomerTypeId,
      validActivityTypeId,
      validIndustryId,
      validPurchasePowerId,
      validReferralSourceId,
    ] = await Promise.all([
      this.validateDefinition(customerTypeId, 'customer_type', 'نوع مشتری'),
      this.validateDefinition(activityTypeId, 'activity_type', 'نوع فعالیت'),
      this.validateDefinition(industryId, 'industry', 'صنعت'),
      this.validateDefinition(purchasePowerId, 'purchase_power', 'قدرت خرید'),
      this.validateDefinition(
        referralSourceId,
        'referral_source',
        'راه آشنایی',
      ),
    ]);

    return {
      customerTypeId: validCustomerTypeId,
      activityTypeId: validActivityTypeId,
      industryId: validIndustryId,
      purchasePowerId: validPurchasePowerId,
      referralSourceId: validReferralSourceId,
    };
  }

  private async definitionMapForCustomers(
    customers: Customer[],
  ): Promise<DefinitionMap> {
    const ids = Array.from(
      new Set(
        customers.flatMap((customer) =>
          [
            customer.customerTypeId,
            customer.activityTypeId,
            customer.industryId,
            customer.purchasePowerId,
            customer.referralSourceId,
          ].filter((id): id is string => Boolean(id)),
        ),
      ),
    );

    if (ids.length === 0) {
      return new Map();
    }

    const rows = await this.definitions.find({
      where: { id: In(ids) },
    });

    return new Map(rows.map((row) => [row.id, row]));
  }

  private async customerDefinitionsPayload(loyaltyUserId?: string | null) {
    const [rows, creditParameters, loyaltyResult] = await Promise.all([
      this.definitions.find({
        where: { isActive: true },
        order: {
          type: 'ASC',
          sortOrder: 'ASC',
          name: 'ASC',
        },
      }),
      this.creditParameters.find({
        where: { isActive: true },
        order: { name: 'ASC' },
      }),
      loyaltyUserId
        ? this.loyaltyService.getActiveTiers(loyaltyUserId)
        : Promise.resolve(null),
    ]);

    const mapItems = (type: DefinitionType) =>
      rows
        .filter((row) => row.type === type)
        .map((row) => ({
          id: row.id,
          name: row.name,
          color: row.color,
          icon: row.icon,
        }));

    const loyaltyTiers = Array.isArray(loyaltyResult?.data)
      ? loyaltyResult.data.map((tier) => ({
          id: tier.id,
          name: tier.name,
        }))
      : [];

    return {
      success: true,
      data: {
        customerTypes: mapItems('customer_type'),
        activityTypes: mapItems('activity_type'),
        industries: mapItems('industry'),
        purchasePowers: mapItems('purchase_power'),
        referralSources: mapItems('referral_source'),
        loyaltyTiers,
        creditParameters: creditParameters.map((parameter) => ({
          id: parameter.id,
          name: parameter.name,
          unit: parameter.unit,
          gradeA: Number(parameter.gradeA),
          gradeB: Number(parameter.gradeB),
          gradeC: Number(parameter.gradeC),
          gradeD: Number(parameter.gradeD),
          gradeE: Number(parameter.gradeE),
          isActive: parameter.isActive,
        })),
      },
    };
  }

  async getCustomerDefinitions(userId: string) {
    return this.customerDefinitionsPayload(userId);
  }

  async getAdminCustomerDefinitions(assignedUserId?: string) {
    const assignee = assignedUserId
      ? await this.resolveSalesEmployee(assignedUserId)
      : null;

    return this.customerDefinitionsPayload(assignee?.id ?? null);
  }

  private async resolveSalesEmployee(value: unknown): Promise<User | null> {
    const id = String(value ?? '').trim();

    if (!id) {
      return null;
    }

    const user = await this.users.findOne({
      where: { id },
    });

    if (!user) {
      throw new BadRequestException('کارشناس فروش انتخاب‌شده یافت نشد');
    }

    if (user.status !== UserStatus.ACTIVE) {
      throw new BadRequestException(
        'فقط کارمند فروش فعال می‌تواند مسئول مشتری باشد',
      );
    }

    return user;
  }

  async getAssignableSalesEmployees() {
    const rows = await this.users.find({
      where: { status: UserStatus.ACTIVE },
      order: {
        firstName: 'ASC',
        familyName: 'ASC',
      },
    });

    return {
      success: true,
      data: rows.map((user) => ({
        id: user.id,
        firstName: user.firstName,
        familyName: user.familyName,
        fullName:
          this.name(`${user.firstName || ''} ${user.familyName || ''}`) ||
          user.username ||
          user.mobile,
        username: user.username || null,
        mobile: user.mobile,
        email: user.email || null,
        jobTitle: user.jobTitle || null,
        status: user.status,
      })),
    };
  }

  // =========================================================
  // User Panel - کارشناس فروش
  // =========================================================

  async createCustomer(userId: string, body: CustomerInput) {
    const preparedCreditValues = await this.prepareCreditParameterValues(
      body.creditParameterValues,
    );

    // Creating a customer is intentionally idempotent for the owning user.
    // All panels can submit the quick-create form more than once (for example
    // after a retry); return the existing record instead of reporting it as a
    // duplicate belonging to somebody else.
    const normalizedPhone = this.validatePhone(body.phone ?? body.mobile);
    this.validateFullName(body.fullName);
    this.validateCustomerTextFields(body);

    const existing = await this.customers.findOne({
      where: { phone: normalizedPhone },
    });
    if (existing && existing.userId === userId) {
      await this.persistCreditParameterValues(
        existing.id,
        preparedCreditValues,
      );

      return {
        success: true,
        created: false,
        message: 'مشتری قبلاً در پنل ثبت شده است',
        data: (await this.getCustomer(userId, existing.id)).data,
      };
    }

    const { fullName, phone } = await this.validate(body);

    const [definitionIds, loyaltyTier] = await Promise.all([
      this.resolveDefinitionIds(body),
      this.validateLoyaltyTier(userId, body.loyaltyTier),
    ]);

    const validatedText = this.validateCustomerTextFields(body);

    const customer = this.customers.create({
      userId,
      user: { id: userId },
      firstName: fullName,
      lastName: '',
      phone,
      email: validatedText.email,
      dateOfBirth: body.dateOfBirth
        ? new Date(`${body.dateOfBirth}T00:00:00`)
        : null,
      province: validatedText.province,
      city: validatedText.city,
      address: validatedText.address,
      postalCode: validatedText.postalCode,
      ...definitionIds,
      loyaltyTier,
      storageType: 'manual',
      isActive: body.isActive !== false,
      metadata: {
        businessName: validatedText.businessName,
        managerFullName: validatedText.managerFullName,
        liaisonFullName: validatedText.liaisonFullName,
        purchasePowerAmount: this.creditValue(body.purchasePowerAmount),
        ...(body.metadata || {}),
      },
    });

    const saved = await this.customers.save(customer);
    await this.persistCreditParameterValues(saved.id, preparedCreditValues);

    return {
      success: true,
      message: 'مشتری با موفقیت ثبت و به شما تخصیص داده شد',
      data: (await this.getCustomer(userId, saved.id)).data,
    };
  }

  async updateCustomer(userId: string, id: string, body: CustomerInput) {
    const preparedCreditValues = await this.prepareCreditParameterValues(
      body.creditParameterValues,
    );

    const customer = await this.customers.findOne({
      where: { id, userId },
    });

    if (!customer) {
      throw new NotFoundException('مشتری یافت نشد');
    }

    const { fullName, phone } = await this.validate(body, id);

    const [definitionIds, loyaltyTier] = await Promise.all([
      this.resolveDefinitionIds(body, customer),
      this.validateLoyaltyTier(userId, body.loyaltyTier, customer),
    ]);

    const validatedText = this.validateCustomerTextFields(body);

    Object.assign(customer, {
      firstName: fullName,
      lastName: '',
      phone,
      email: validatedText.email,
      dateOfBirth: body.dateOfBirth
        ? new Date(`${body.dateOfBirth}T00:00:00`)
        : null,
      province: validatedText.province,
      city: validatedText.city,
      address: validatedText.address,
      postalCode: validatedText.postalCode,
      ...definitionIds,
      loyaltyTier,
      ...(body.isActive === undefined ? {} : { isActive: body.isActive }),
      metadata: {
        ...(customer.metadata || {}),
        ...(body.businessName === undefined
          ? {}
          : { businessName: validatedText.businessName }),
        ...(body.managerFullName === undefined
          ? {}
          : { managerFullName: validatedText.managerFullName }),
        ...(body.liaisonFullName === undefined
          ? {}
          : { liaisonFullName: validatedText.liaisonFullName }),
        ...(body.purchasePowerAmount === undefined
          ? {}
          : {
              purchasePowerAmount: this.creditValue(body.purchasePowerAmount),
            }),
      },
    });

    const saved = await this.customers.save(customer);
    await this.persistCreditParameterValues(saved.id, preparedCreditValues);

    return {
      success: true,
      message: 'مشتری با موفقیت ویرایش شد',
      data: (await this.getCustomer(userId, saved.id)).data,
    };
  }

  async getCustomerStats(userId: string) {
    const ownerIds = await this.visibleCustomerOwnerIds(userId);

    const [total, active, stats] = await Promise.all([
      this.customers.count({
        where: { userId: In(ownerIds) } as any,
      }),
      this.customers.count({
        where: {
          userId: In(ownerIds),
          isActive: true,
        } as any,
      }),
      this.quotes
        .createQueryBuilder('quote')
        .select('COUNT(quote.id)', 'quoteCount')
        .addSelect('COUNT(DISTINCT quote.customerId)', 'customersWithQuotes')
        .addSelect('COALESCE(SUM(quote.total), 0)', 'quoteTotal')
        .where('quote.ownerId IN (:...ownerIds)', { ownerIds })
        .andWhere('quote.customerId IS NOT NULL')
        .getRawOne(),
    ]);

    return {
      success: true,
      data: {
        total,
        active,
        inactive: total - active,
        customersWithQuotes: Number(stats?.customersWithQuotes || 0),
        quoteCount: Number(stats?.quoteCount || 0),
        quoteTotal: Number(stats?.quoteTotal || 0),
      },
    };
  }

  async getCustomers(userId: string, options: Options = {}) {
    const page = Math.max(1, Number(options.page || 1));
    const limit = Math.min(50, Math.max(1, Number(options.limit || 25)));
    const ownerIds = await this.visibleCustomerOwnerIds(userId);

    const qb = this.customers
      .createQueryBuilder('customer')
      .where('customer.userId IN (:...ownerIds)', { ownerIds });

    this.applyCommonFilters(qb, options);

    const sort: Record<string, string> = {
      fullName: 'customer.firstName',
      mobile: 'customer.phone',
      email: 'customer.email',
      createdAt: 'customer.createdAt',
      status: 'customer.isActive',
    };

    qb.orderBy(
      sort[options.sortKey || 'createdAt'] || 'customer.createdAt',
      options.sortDir === 'asc' ? 'ASC' : 'DESC',
    )
      .skip((page - 1) * limit)
      .take(limit);

    const [rows, total] = await qb.getManyAndCount();
    const quoteStats = await this.quoteStats(rows);
    const definitions = await this.definitionMapForCustomers(rows);

    return {
      success: true,
      data: rows.map((row) => {
        const stat = quoteStats.get(row.id);

        return this.serialize(
          row,
          stat?.count || 0,
          stat?.total || 0,
          definitions,
        );
      }),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getCustomer(userId: string, id: string) {
    const ownerIds = await this.visibleCustomerOwnerIds(userId);

    const customer = await this.customers.findOne({
      where: {
        userId: In(ownerIds),
        id,
      },
    });

    if (!customer) {
      throw new NotFoundException('مشتری یافت نشد');
    }

    const [stats, definitions, creditParameterValues] = await Promise.all([
      this.quotes
        .createQueryBuilder('quote')
        .select('COUNT(quote.id)', 'count')
        .addSelect('COALESCE(SUM(quote.total), 0)', 'total')
        .where('quote.ownerId = :ownerId AND quote.customerId = :id', {
          ownerId: customer.userId,
          id,
        })
        .getRawOne(),
      this.definitionMapForCustomers([customer]),
      this.customerCreditValuesPayload(customer.id),
    ]);

    return {
      success: true,
      data: {
        ...this.serialize(
          customer,
          Number(stats?.count || 0),
          Number(stats?.total || 0),
          definitions,
        ),
        creditParameterValues,
      },
    };
  }

  // =========================================================
  // Admin Panel - مدیر کارخانه
  // =========================================================

  async getAdminCustomers(options: AdminOptions = {}) {
    const page = Math.max(1, Number(options.page || 1));
    const limit = Math.min(100, Math.max(1, Number(options.limit || 25)));

    const qb = this.customers
      .createQueryBuilder('customer')
      .leftJoinAndSelect('customer.user', 'assignedUser');

    this.applyCommonFilters(qb, options);

    if (options.assignedUserId) {
      qb.andWhere('customer.userId = :assignedUserId', {
        assignedUserId: options.assignedUserId,
      });
    }

    if (options.assignment === 'assigned') {
      qb.andWhere('customer.userId IS NOT NULL');
    }

    if (options.assignment === 'unassigned') {
      qb.andWhere('customer.userId IS NULL');
    }

    const sort: Record<string, string> = {
      fullName: 'customer.firstName',
      mobile: 'customer.phone',
      email: 'customer.email',
      createdAt: 'customer.createdAt',
      status: 'customer.isActive',
      assignedEmployee: 'assignedUser.familyName',
    };

    qb.orderBy(
      sort[options.sortKey || 'createdAt'] || 'customer.createdAt',
      options.sortDir === 'asc' ? 'ASC' : 'DESC',
    )
      .skip((page - 1) * limit)
      .take(limit);

    const [rows, total] = await qb.getManyAndCount();
    const quoteStats = await this.quoteStats(rows);
    const definitions = await this.definitionMapForCustomers(rows);

    return {
      success: true,
      data: rows.map((row) => {
        const stat = quoteStats.get(row.id);

        return this.serialize(
          row,
          stat?.count || 0,
          stat?.total || 0,
          definitions,
        );
      }),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getAdminCustomer(id: string) {
    const customer = await this.customers.findOne({
      where: { id },
      relations: {
        user: true,
      },
    });

    if (!customer) {
      throw new NotFoundException('مشتری یافت نشد');
    }

    const [quoteStats, definitions, creditParameterValues] = await Promise.all([
      this.quotes
        .createQueryBuilder('quote')
        .select('COUNT(quote.id)', 'count')
        .addSelect('COALESCE(SUM(quote.total), 0)', 'total')
        .where('quote.customerId = :id', { id })
        .getRawOne(),
      this.definitionMapForCustomers([customer]),
      this.customerCreditValuesPayload(customer.id),
    ]);

    return {
      success: true,
      data: {
        ...this.serialize(
          customer,
          Number(quoteStats?.count || 0),
          Number(quoteStats?.total || 0),
          definitions,
        ),
        creditParameterValues,
      },
    };
  }

  async createAdminCustomer(body: AdminCustomerInput) {
    const preparedCreditValues = await this.prepareCreditParameterValues(
      body.creditParameterValues,
    );

    const { fullName, phone } = await this.validate(body);
    const assignee = await this.resolveSalesEmployee(body.assignedUserId);

    const definitionIds = await this.resolveDefinitionIds(body);

    const loyaltyTier = assignee
      ? await this.validateLoyaltyTier(assignee.id, body.loyaltyTier)
      : this.text(body.loyaltyTier);

    const validatedText = this.validateCustomerTextFields(body);

    const customer = this.customers.create({
      userId: assignee?.id ?? null,
      user: assignee,
      firstName: fullName,
      lastName: '',
      phone,
      email: validatedText.email,
      dateOfBirth: body.dateOfBirth
        ? new Date(`${body.dateOfBirth}T00:00:00`)
        : null,
      province: validatedText.province,
      city: validatedText.city,
      address: validatedText.address,
      postalCode: validatedText.postalCode,
      ...definitionIds,
      loyaltyTier,
      storageType: 'manual-admin',
      isActive: body.isActive !== false,
    });

    const saved = await this.customers.save(customer);
    await this.persistCreditParameterValues(saved.id, preparedCreditValues);

    return {
      success: true,
      message: assignee
        ? 'مشتری ثبت و به کارشناس فروش تخصیص داده شد'
        : 'مشتری ثبت شد و در حال حاضر کارشناس فروش ندارد',
      data: (await this.getAdminCustomer(saved.id)).data,
    };
  }

  async updateAdminCustomer(id: string, body: CustomerInput) {
    const preparedCreditValues = await this.prepareCreditParameterValues(
      body.creditParameterValues,
    );

    const customer = await this.customers.findOne({
      where: { id },
      relations: {
        user: true,
      },
    });

    if (!customer) {
      throw new NotFoundException('مشتری یافت نشد');
    }

    const { fullName, phone } = await this.validate(body, id);
    const definitionIds = await this.resolveDefinitionIds(body, customer);

    const loyaltyTier = customer.userId
      ? await this.validateLoyaltyTier(
          customer.userId,
          body.loyaltyTier,
          customer,
        )
      : body.loyaltyTier === undefined
        ? customer.loyaltyTier
        : this.text(body.loyaltyTier);

    const validatedText = this.validateCustomerTextFields(body);

    Object.assign(customer, {
      firstName: fullName,
      lastName: '',
      phone,
      email: validatedText.email,
      dateOfBirth: body.dateOfBirth
        ? new Date(`${body.dateOfBirth}T00:00:00`)
        : null,
      province: validatedText.province,
      city: validatedText.city,
      address: validatedText.address,
      postalCode: validatedText.postalCode,
      ...definitionIds,
      loyaltyTier,
      ...(body.isActive === undefined ? {} : { isActive: body.isActive }),
    });

    await this.customers.save(customer);
    await this.persistCreditParameterValues(id, preparedCreditValues);

    return {
      success: true,
      message: 'اطلاعات مشتری با موفقیت ویرایش شد',
      data: (await this.getAdminCustomer(id)).data,
    };
  }

  async assignCustomer(id: string, userId: unknown) {
    const [customer, assignee] = await Promise.all([
      this.customers.findOne({ where: { id } }),
      this.resolveSalesEmployee(userId),
    ]);

    if (!customer) {
      throw new NotFoundException('مشتری یافت نشد');
    }

    customer.userId = assignee?.id ?? null;
    customer.user = assignee;

    try {
      await this.customers.save(customer);
    } catch (error: any) {
      if (error?.code === '23505') {
        throw new ConflictException(
          'تخصیص این مشتری با داده همگام‌سازی‌شده کارشناس مقصد تداخل دارد',
        );
      }
      throw error;
    }

    return {
      success: true,
      message: assignee
        ? 'مشتری با موفقیت به کارشناس فروش جدید تخصیص داده شد'
        : 'تخصیص کارشناس فروش از مشتری برداشته شد',
      data: (await this.getAdminCustomer(id)).data,
    };
  }

  async bulkAssignCustomers(customerIds: unknown, userId: unknown) {
    if (!Array.isArray(customerIds)) {
      throw new BadRequestException('لیست مشتریان نامعتبر است');
    }

    const ids = Array.from(
      new Set(
        customerIds.map((value) => String(value ?? '').trim()).filter(Boolean),
      ),
    );

    if (ids.length === 0) {
      throw new BadRequestException('حداقل یک مشتری را انتخاب کنید');
    }

    if (ids.length > 500) {
      throw new BadRequestException(
        'در هر عملیات حداکثر ۵۰۰ مشتری قابل تخصیص است',
      );
    }

    const assignee = await this.resolveSalesEmployee(userId);

    const existing = await this.customers.find({
      where: { id: In(ids) },
      select: ['id'],
    });

    if (existing.length !== ids.length) {
      throw new BadRequestException(
        'یک یا چند مشتری انتخاب‌شده دیگر وجود ندارند',
      );
    }

    try {
      await this.customers.update(
        { id: In(ids) },
        { userId: assignee?.id ?? null },
      );
    } catch (error: any) {
      if (error?.code === '23505') {
        throw new ConflictException(
          'تخصیص گروهی با داده همگام‌سازی‌شده کارشناس مقصد تداخل دارد',
        );
      }
      throw error;
    }

    return {
      success: true,
      message: assignee
        ? `${ids.length} مشتری با موفقیت تخصیص داده شدند`
        : `تخصیص ${ids.length} مشتری برداشته شد`,
      data: {
        affected: ids.length,
        assignedEmployee: assignee
          ? {
              id: assignee.id,
              fullName:
                this.name(
                  `${assignee.firstName || ''} ${assignee.familyName || ''}`,
                ) ||
                assignee.username ||
                assignee.mobile,
            }
          : null,
      },
    };
  }

  private applyCommonFilters(
    qb: ReturnType<Repository<Customer>['createQueryBuilder']>,
    options: Options,
  ) {
    const q = this.name(options.q).toLowerCase();

    if (q) {
      qb.andWhere(
        "LOWER(CONCAT(COALESCE(customer.firstName, ''), ' ', COALESCE(customer.lastName, ''), ' ', COALESCE(customer.email, ''), ' ', COALESCE(customer.phone, ''))) LIKE :q",
        { q: `%${q}%` },
      );
    }

    if (options.mobile) {
      qb.andWhere('customer.phone LIKE :mobile', {
        mobile: `%${this.phone(options.mobile)}%`,
      });
    }

    if (options.email) {
      qb.andWhere("LOWER(COALESCE(customer.email, '')) LIKE :email", {
        email: `%${options.email.toLowerCase()}%`,
      });
    }

    if (options.level) {
      qb.andWhere('customer.loyaltyTier = :level', {
        level: options.level,
      });
    }

    if (options.clubOnly) {
      qb.andWhere('customer.isMember = true');
    }

    if (options.status === 'فعال' || options.status === 'active') {
      qb.andWhere('customer.isActive = true');
    }

    if (
      options.status === 'غیرفعال' ||
      options.status === 'مسدود' ||
      options.status === 'inactive'
    ) {
      qb.andWhere('customer.isActive = false');
    }

    return qb;
  }

  private async quoteStats(rows: Customer[], ownerId?: string) {
    const ids = rows.map((row) => row.id);
    const result = new Map<string, { count: number; total: number }>();

    if (ids.length === 0) {
      return result;
    }

    const qb = this.quotes
      .createQueryBuilder('quote')
      .select('quote.customerId', 'customerId')
      .addSelect('COUNT(quote.id)', 'count')
      .addSelect('COALESCE(SUM(quote.total), 0)', 'total')
      .where('quote.customerId IN (:...ids)', { ids });

    if (ownerId) {
      qb.andWhere('quote.ownerId = :ownerId', { ownerId });
    }

    const stats = await qb.groupBy('quote.customerId').getRawMany<{
      customerId: string;
      count: string;
      total: string;
    }>();

    for (const stat of stats) {
      result.set(String(stat.customerId), {
        count: Number(stat.count),
        total: Number(stat.total),
      });
    }

    return result;
  }
}
