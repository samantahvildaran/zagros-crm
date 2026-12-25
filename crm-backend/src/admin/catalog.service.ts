import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import {
  CatalogBrand,
  CatalogFactory,
  CatalogInventory,
  CatalogInventoryStockUnit,
  CatalogProduct,
  CatalogProductCategory,
  CatalogProductUnit,
  CatalogSpec,
  CatalogWarehouse,
  CommissionRule,
  QuoteDiscountType,
  QuoteRemainderMethod,
  QuoteSettlementMethod,
  SalesQuote,
} from './catalog.entities';
import { Customer } from '../customers/entities/customer.entity';
import { User } from '../users/entities/user.entity';

const PRODUCT_UNITS: CatalogProductUnit[] = ['ton', 'kg', 'meter', 'liter'];
const INVENTORY_STOCK_UNITS: CatalogInventoryStockUnit[] = [
  'pallet',
  'carton',
  'ton',
  'kg',
  'meter',
  'liter',
];
const DISCOUNT_TYPES: QuoteDiscountType[] = ['percent', 'amount'];
const SETTLEMENT_METHODS: QuoteSettlementMethod[] = ['cash', 'check', 'credit'];
const REMAINDER_METHODS: QuoteRemainderMethod[] = ['cash', 'check'];

const normalizeDigits = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));

const div = (a: number, b: number) => Math.floor(a / b);

const jalaliToGregorian = (jy: number, jm: number, jd: number) => {
  let gy: number;

  if (jy > 979) {
    gy = 1600;
    jy -= 979;
  } else {
    gy = 621;
  }

  let days =
    365 * jy +
    div(jy, 33) * 8 +
    div((jy % 33) + 3, 4) +
    78 +
    jd +
    (jm < 7 ? (jm - 1) * 31 : (jm - 7) * 30 + 186);

  gy += 400 * div(days, 146097);
  days %= 146097;

  if (days > 36524) {
    gy += 100 * div(--days, 36524);
    days %= 36524;
    if (days >= 365) days += 1;
  }

  gy += 4 * div(days, 1461);
  days %= 1461;

  if (days > 365) {
    gy += div(days - 1, 365);
    days = (days - 1) % 365;
  }

  let gd = days + 1;
  const monthDays = [
    0,
    31,
    (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0 ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];

  let gm = 1;
  while (gm <= 12 && gd > monthDays[gm]) {
    gd -= monthDays[gm];
    gm += 1;
  }

  return { gy, gm, gd };
};

const isLeapJalali = (year: number) => {
  const first = jalaliToGregorian(year, 1, 1);
  const next = jalaliToGregorian(year + 1, 1, 1);
  const firstDay = Date.UTC(first.gy, first.gm - 1, first.gd);
  const nextDay = Date.UTC(next.gy, next.gm - 1, next.gd);

  return (nextDay - firstDay) / 86400000 === 366;
};

const isValidJalaliDate = (year: number, month: number, day: number) => {
  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day) ||
    year < 1200 ||
    year > 1700 ||
    month < 1 ||
    month > 12 ||
    day < 1
  ) {
    return false;
  }

  const maxDay =
    month <= 6 ? 31 : month <= 11 ? 30 : isLeapJalali(year) ? 30 : 29;

  return day <= maxDay;
};

@Injectable()
export class CatalogService {
  constructor(
    @InjectRepository(CatalogFactory)
    private factories: Repository<CatalogFactory>,
    @InjectRepository(CatalogBrand)
    private brands: Repository<CatalogBrand>,
    @InjectRepository(CatalogSpec)
    private specs: Repository<CatalogSpec>,
    @InjectRepository(CatalogProductCategory)
    private productCategories: Repository<CatalogProductCategory>,
    @InjectRepository(CatalogWarehouse)
    private warehouses: Repository<CatalogWarehouse>,
    @InjectRepository(CatalogProduct)
    private products: Repository<CatalogProduct>,
    @InjectRepository(CatalogInventory)
    private inventory: Repository<CatalogInventory>,
    @InjectRepository(CommissionRule)
    private commissionRules: Repository<CommissionRule>,
    @InjectRepository(SalesQuote)
    private quotes: Repository<SalesQuote>,
    @InjectRepository(Customer)
    private customers: Repository<Customer>,
  ) {}

  private normalizePositiveId(value: unknown, label: string) {
    const id = Number(value);
    if (!Number.isInteger(id) || id <= 0) {
      throw new BadRequestException(`${label} نامعتبر است`);
    }
    return id;
  }

  private normalizePage(value: unknown) {
    const page = Number(value || 1);
    return Number.isInteger(page) && page > 0 ? page : 1;
  }

  private normalizeProductLimit(value: unknown) {
    const limit = Number(value || 20);
    if (!Number.isInteger(limit) || limit <= 0) return 20;
    return Math.min(limit, 20);
  }

  private normalizeRequiredText(
    value: unknown,
    label: string,
    maxLength?: number,
  ) {
    const text = String(value || '').trim();
    if (!text) throw new BadRequestException(`${label} الزامی است`);

    if (maxLength && text.length > maxLength) {
      throw new BadRequestException(
        `${label} نمی‌تواند بیشتر از ${maxLength} کاراکتر باشد`,
      );
    }

    return text;
  }

  private normalizePhone(value: unknown, label: string) {
    const normalized = normalizeDigits(String(value || '').trim()).replace(
      /\D/g,
      '',
    );

    if (!normalized) {
      throw new BadRequestException(`${label} الزامی است`);
    }

    if (normalized.length > 11) {
      throw new BadRequestException(`${label} نمی‌تواند بیشتر از ۱۱ رقم باشد`);
    }

    if (!/^\d{1,11}$/.test(normalized)) {
      throw new BadRequestException(`${label} فقط باید شامل عدد باشد`);
    }

    return normalized;
  }

  private normalizeInventoryStockUnit(
    value: unknown,
  ): CatalogInventoryStockUnit {
    const unit = String(value || '')
      .trim()
      .toLowerCase() as CatalogInventoryStockUnit;

    if (!INVENTORY_STOCK_UNITS.includes(unit)) {
      throw new BadRequestException(
        'واحد موجودی باید یکی از پالت، کارتن، تن، کیلوگرم، متر یا لیتر باشد',
      );
    }

    return unit;
  }

  private productSize(value: unknown) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      return '';
    }

    const specs = value as Record<string, unknown>;

    for (const key of ['سایز', 'سایز کالا', 'اندازه', 'size', 'Size', 'SIZE']) {
      const raw = specs[key];

      if (raw !== undefined && raw !== null && String(raw).trim()) {
        return String(raw).trim();
      }
    }

    return '';
  }

  private normalizeInventoryQuantity(value: unknown) {
    const quantity = Number(value);

    if (!Number.isFinite(quantity) || quantity < 0) {
      throw new BadRequestException('موجودی باید عددی و صفر یا بیشتر باشد');
    }

    // numeric(18,3) => حداکثر 15 رقم صحیح + 3 رقم اعشار
    if (quantity > 999_999_999_999_999.999) {
      throw new BadRequestException('مقدار موجودی بیشتر از حد مجاز است');
    }

    return Math.round(quantity * 1000) / 1000;
  }

  private normalizeCommissionRate(value: unknown) {
    const rate = Number(value);
    if (!Number.isFinite(rate) || rate < 0 || rate > 100) {
      throw new BadRequestException('درصد پورسانت باید بین ۰ تا ۱۰۰ باشد');
    }
    return Math.round(rate * 100) / 100;
  }

  private normalizeMoney(value: unknown, label: string) {
    const amount = Number(value ?? 0);

    if (!Number.isFinite(amount) || amount < 0) {
      throw new BadRequestException(`${label} نامعتبر است`);
    }

    return amount;
  }

  private validateProductPrices(cashPrice: number, creditPrice: number) {
    if (creditPrice < cashPrice) {
      throw new BadRequestException(
        'قیمت اعتباری نمی‌تواند کمتر از قیمت نقدی باشد',
      );
    }
  }

  private normalizeProductSpecifications(value: unknown) {
    if (value == null || value === '') return {};

    let parsed = value;

    if (typeof value === 'string') {
      try {
        parsed = JSON.parse(value);
      } catch {
        throw new BadRequestException('مشخصات محصول نامعتبر است');
      }
    }

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new BadRequestException('مشخصات محصول نامعتبر است');
    }

    return parsed as Record<string, string>;
  }

  private normalizeBoolean(value: unknown, fallback: boolean) {
    if (value === undefined || value === null || value === '') return fallback;
    if (typeof value === 'boolean') return value;

    const normalized = String(value).trim().toLowerCase();
    if (['true', '1', 'yes', 'on'].includes(normalized)) return true;
    if (['false', '0', 'no', 'off'].includes(normalized)) return false;

    throw new BadRequestException('مقدار وضعیت نامعتبر است');
  }

  private normalizeQuoteDate(value: unknown, label = 'تاریخ') {
    const normalized = normalizeDigits(String(value ?? '').trim()).replace(
      /\//g,
      '-',
    );
    const match = normalized.match(/^(\d{4})-(\d{2})-(\d{2})$/);

    if (!match) {
      throw new BadRequestException(`${label} باید با فرمت YYYY-MM-DD باشد`);
    }

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);

    if (year >= 1900 && year <= 2200) {
      const date = new Date(Date.UTC(year, month - 1, day));
      if (
        date.getUTCFullYear() !== year ||
        date.getUTCMonth() !== month - 1 ||
        date.getUTCDate() !== day
      ) {
        throw new BadRequestException(`${label} میلادی معتبر نیست`);
      }
      return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    }

    if (!isValidJalaliDate(year, month, day)) {
      throw new BadRequestException(`${label} شمسی معتبر نیست`);
    }

    const gregorian = jalaliToGregorian(year, month, day);
    return `${gregorian.gy}-${String(gregorian.gm).padStart(2, '0')}-${String(gregorian.gd).padStart(2, '0')}`;
  }

  private normalizeProductUnit(value: unknown): CatalogProductUnit {
    const unit = String(value || '').trim() as CatalogProductUnit;

    if (!PRODUCT_UNITS.includes(unit)) {
      throw new BadRequestException('واحد اندازه‌گیری محصول نامعتبر است');
    }

    return unit;
  }

  private normalizeOptionalProductUnit(
    value: unknown,
  ): CatalogProductUnit | undefined {
    if (value == null || value === '') return undefined;
    return this.normalizeProductUnit(value);
  }

  private normalizeDiscountType(value: unknown): QuoteDiscountType {
    const type = String(value || 'percent').trim() as QuoteDiscountType;

    if (!DISCOUNT_TYPES.includes(type)) {
      throw new BadRequestException('نوع تخفیف نامعتبر است');
    }

    return type;
  }

  private normalizeSettlementMethod(value: unknown): QuoteSettlementMethod {
    const method = String(value || 'cash').trim() as QuoteSettlementMethod;

    if (!/^[a-z][a-z0-9_-]{1,29}$/.test(method)) {
      throw new BadRequestException('نحوه تسویه نامعتبر است');
    }

    return method;
  }

  private normalizeRemainderMethod(
    value: unknown,
  ): QuoteRemainderMethod | null {
    if (value == null || value === '') return null;

    const method = String(value).trim() as QuoteRemainderMethod;

    if (!REMAINDER_METHODS.includes(method)) {
      throw new BadRequestException('روش پرداخت مانده نامعتبر است');
    }

    return method;
  }

  private normalizeQuoteItems(items: unknown) {
    if (!Array.isArray(items) || !items.length) {
      throw new BadRequestException('حداقل یک کالا برای پیش‌فاکتور الزامی است');
    }

    return items.map((item: any) => {
      const productId = Number(item.productId);
      const quantity = Number(item.quantity);
      const price = Number(item.price);

      if (!Number.isFinite(productId) || productId <= 0) {
        throw new BadRequestException('شناسه کالا نامعتبر است');
      }

      if (!Number.isFinite(quantity) || quantity <= 0) {
        throw new BadRequestException('تعداد کالا باید بیشتر از صفر باشد');
      }

      if (!Number.isFinite(price) || price < 0) {
        throw new BadRequestException('قیمت کالا نامعتبر است');
      }

      return {
        productId,
        name: String(item.name || '').trim(),
        quantity,
        price,
        unit: this.normalizeOptionalProductUnit(item.unit),
      };
    });
  }

  private calculateQuoteAmounts(
    items: Array<{ quantity: number; price: number }>,
    discountType: QuoteDiscountType,
    rawDiscountValue: unknown,
  ) {
    const subtotal = items.reduce(
      (sum, item) => sum + Number(item.quantity) * Number(item.price),
      0,
    );

    const discountValue = Number(rawDiscountValue || 0);

    if (!Number.isFinite(discountValue) || discountValue < 0) {
      throw new BadRequestException('مقدار تخفیف نامعتبر است');
    }

    let discountAmount = 0;

    if (discountType === 'percent') {
      if (discountValue > 100) {
        throw new BadRequestException('درصد تخفیف نمی‌تواند بیشتر از ۱۰۰ باشد');
      }

      discountAmount = (subtotal * discountValue) / 100;
    } else {
      if (discountValue > subtotal) {
        throw new BadRequestException(
          'مبلغ تخفیف نمی‌تواند بیشتر از جمع کالاها باشد',
        );
      }

      discountAmount = discountValue;
    }

    const total = Math.max(0, subtotal - discountAmount);

    return {
      subtotal,
      discountValue,
      discountAmount,
      total,
    };
  }

  private creditValue(value: unknown) {
    const parsed = Number(value ?? 0);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  private async lockOwnedCustomer(
    manager: EntityManager,
    ownerId: string,
    customerId: string,
  ): Promise<Customer> {
    const customer = await manager
      .getRepository(Customer)
      .createQueryBuilder('customer')
      .setLock('pessimistic_write')
      .where('customer.id = :customerId', { customerId })
      .andWhere('customer.userId = :ownerId', { ownerId })
      .getOne();

    if (!customer) {
      throw new NotFoundException('مشتری انتخاب‌شده یافت نشد');
    }

    return customer;
  }

  private customerCreditAvailable(customer: Customer) {
    const creditLimit = this.creditValue(customer.creditLimit);
    const creditReserved = this.creditValue(customer.creditReserved);
    const creditUsed = this.creditValue(customer.creditUsed);

    return Math.max(0, creditLimit - creditReserved - creditUsed);
  }

  private buildCreditAllocation(
    customer: Customer,
    total: number,
    rawRemainderMethod: unknown,
    status: 'draft' | 'submitted',
  ) {
    const available = this.customerCreditAvailable(customer);
    const creditAmount = Math.min(Math.max(0, total), available);
    const remainderAmount = Math.max(0, total - creditAmount);
    const remainderMethod = this.normalizeRemainderMethod(rawRemainderMethod);

    if (status === 'submitted' && creditAmount <= 0) {
      throw new BadRequestException(
        'این مشتری اعتبار قابل استفاده برای خرید اعتباری ندارد',
      );
    }

    if (status === 'submitted' && remainderAmount > 0 && !remainderMethod) {
      throw new BadRequestException(
        'برای مبلغ باقی‌مانده، روش پرداخت نقدی یا چکی را مشخص کنید',
      );
    }

    return {
      creditAmount,
      remainderAmount,
      remainderMethod: remainderAmount > 0 ? remainderMethod : null,
    };
  }

  private reserveCustomerCredit(customer: Customer, amount: number) {
    const creditReserved = this.creditValue(customer.creditReserved);
    const available = this.customerCreditAvailable(customer);

    if (amount > available) {
      throw new BadRequestException(
        'اعتبار قابل استفاده مشتری برای این خرید کافی نیست',
      );
    }

    customer.creditReserved = creditReserved + amount;
  }

  private async resolveSubmittedQuoteStatus(
    manager: EntityManager,
  ): Promise<'submitted' | 'awaiting_customer'> {
    const rows = await manager.query(
      `SELECT "quoteApprovalMode"
       FROM dashboard_settings
       WHERE "singletonKey" = 'default'
       LIMIT 1`,
    );

    return rows?.[0]?.quoteApprovalMode === 'financial_approved'
      ? 'awaiting_customer'
      : 'submitted';
  }

  private normalizeReservationStatus(value: unknown) {
    const status = String(value || 'draft').trim();

    if (!['draft', 'pending_accounting'].includes(status)) {
      throw new BadRequestException('وضعیت رزرو نامعتبر است');
    }

    return status as 'draft' | 'pending_accounting';
  }

  private normalizeReservationItems(items: unknown) {
    if (!Array.isArray(items) || !items.length) {
      throw new BadRequestException('حداقل یک کالا برای رزرو الزامی است');
    }

    return items.map((item: any) => {
      const productId = this.normalizePositiveId(item.productId, 'کالا');
      const warehouseId = this.normalizePositiveId(item.warehouseId, 'انبار');
      const quantity = Number(item.quantity);
      const price = Number(item.price);
      const inventoryQuantity = Number(item.inventoryQuantity);
      const stockUnit = this.normalizeInventoryStockUnit(item.stockUnit);

      if (!Number.isFinite(quantity) || quantity <= 0) {
        throw new BadRequestException('مقدار فروش کالا باید بیشتر از صفر باشد');
      }

      if (!Number.isFinite(price) || price < 0) {
        throw new BadRequestException('قیمت کالا نامعتبر است');
      }

      if (!Number.isFinite(inventoryQuantity) || inventoryQuantity <= 0) {
        throw new BadRequestException(
          'مقدار رزرو از موجودی باید بیشتر از صفر باشد',
        );
      }

      if (inventoryQuantity > 999_999_999_999_999.999) {
        throw new BadRequestException(
          'مقدار رزرو از موجودی بیشتر از حد مجاز است',
        );
      }

      return {
        productId,
        name: String(item.name || '').trim(),
        quantity,
        price,
        unit: this.normalizeOptionalProductUnit(item.unit),
        warehouseId,
        warehouseName: String(item.warehouseName || '').trim(),
        inventoryQuantity: Math.round(inventoryQuantity * 1000) / 1000,
        stockUnit,
      };
    });
  }

  private reservationOutput(row: any) {
    if (!row) return row;

    return {
      id: Number(row.id),
      ownerId: String(row.owner_id || row.ownerId || ''),
      ownerName: row.owner_name || row.ownerName || undefined,
      ownerMobile: row.owner_mobile || row.ownerMobile || undefined,
      customerId: row.customer_id || row.customerId || null,
      customerName: row.customer_name || row.customerName || '',
      customerPhone: row.customer_phone || row.customerPhone || null,
      reservationDate: row.reservation_date || row.reservationDate || '',
      description: row.description || null,
      items: Array.isArray(row.items) ? row.items : [],
      subtotal: Number(row.subtotal || 0),
      discountType: row.discount_type || row.discountType || 'percent',
      discountValue: Number(row.discount_value || row.discountValue || 0),
      discountAmount: Number(row.discount_amount || row.discountAmount || 0),
      total: Number(row.total || 0),
      settlementMethod: row.settlement_method || row.settlementMethod || 'cash',
      remainderMethod: row.remainder_method || row.remainderMethod || null,
      status: row.status,
      accountingNote: row.accounting_note || row.accountingNote || null,
      approvedAt: row.approved_at || row.approvedAt || null,
      quoteId:
        row.quote_id === null || row.quote_id === undefined
          ? (row.quoteId ?? null)
          : Number(row.quote_id),
      createdAt: row.created_at || row.createdAt,
      updatedAt: row.updated_at || row.updatedAt,
      itemCount: Array.isArray(row.items) ? row.items.length : 0,
    };
  }

  private async validateReservationStockReferences(
    items: Array<{
      productId: number;
      warehouseId: number;
      inventoryQuantity: number;
      stockUnit: CatalogInventoryStockUnit;
    }>,
  ) {
    for (const item of items) {
      const row = await this.inventory.findOne({
        where: {
          productId: item.productId,
          warehouseId: item.warehouseId,
        },
      });

      if (!row) {
        throw new BadRequestException(
          'برای یکی از کالاها موجودی در انبار انتخاب‌شده ثبت نشده است',
        );
      }

      if (row.stockUnit !== item.stockUnit) {
        throw new BadRequestException(
          'واحد رزرو با واحد موجودی انبار یکسان نیست',
        );
      }

      if (Number(row.quantity) < item.inventoryQuantity) {
        throw new BadRequestException(
          'موجودی فعلی انبار برای یکی از اقلام رزرو کافی نیست',
        );
      }
    }
  }

  async listReservationStock(productId?: number) {
    if (!productId || !Number.isInteger(productId) || productId <= 0) {
      throw new BadRequestException('شناسه کالا نامعتبر است');
    }

    const rows = await this.inventory
      .createQueryBuilder('inventory')
      .leftJoin(
        CatalogWarehouse,
        'warehouse',
        'warehouse.id = inventory.warehouseId',
      )
      .select('inventory.id', 'id')
      .addSelect('inventory.productId', 'productId')
      .addSelect('inventory.warehouseId', 'warehouseId')
      .addSelect('inventory.quantity', 'quantity')
      .addSelect('inventory.stockUnit', 'stockUnit')
      .addSelect('warehouse.name', 'warehouseName')
      .where('inventory.productId = :productId', { productId })
      .andWhere('inventory.quantity > 0')
      .orderBy('warehouse.name', 'ASC')
      .getRawMany();

    return rows.map((row: any) => ({
      id: Number(row.id),
      productId: Number(row.productId),
      warehouseId: Number(row.warehouseId),
      warehouseName: String(row.warehouseName || ''),
      quantity: Number(row.quantity || 0),
      stockUnit: row.stockUnit as CatalogInventoryStockUnit,
    }));
  }

  async listReservations(
    ownerId: string,
    filters: {
      q?: string;
      status?: string;
      page?: number;
      limit?: number;
    } = {},
  ) {
    if (!ownerId) throw new BadRequestException('شناسه مالک الزامی است');

    const page = this.normalizePage(filters.page);
    const limit = this.normalizeProductLimit(filters.limit);
    const q = String(filters.q || '').trim();
    const status = String(filters.status || '').trim();

    const params: any[] = [ownerId];
    const where: string[] = ['r.owner_id = $1'];

    if (q) {
      params.push(`%${q.toLowerCase()}%`);
      const p = params.length;
      where.push(`(
        CAST(r.id AS TEXT) ILIKE $${p}
        OR LOWER(COALESCE(r.customer_name, '')) LIKE $${p}
        OR LOWER(COALESCE(r.customer_phone, '')) LIKE $${p}
      )`);
    }

    if (
      [
        'draft',
        'pending_accounting',
        'approved',
        'rejected',
        'converted',
      ].includes(status)
    ) {
      params.push(status);
      where.push(`r.status = $${params.length}`);
    }

    const countRows = await this.quotes.manager.query(
      `SELECT COUNT(*)::int AS total
       FROM sales_reservations r
       WHERE ${where.join(' AND ')}`,
      params,
    );

    params.push(limit, (page - 1) * limit);
    const dataRows = await this.quotes.manager.query(
      `SELECT r.*
       FROM sales_reservations r
       WHERE ${where.join(' AND ')}
       ORDER BY r.created_at DESC, r.id DESC
       LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params,
    );

    const total = Number(countRows?.[0]?.total || 0);

    return {
      data: dataRows.map((row: any) => this.reservationOutput(row)),
      total,
      page,
      limit,
      hasMore: page * limit < total,
    };
  }

  async listAdminReservations(
    filters: {
      q?: string;
      status?: string;
      page?: number;
      limit?: number;
    } = {},
  ) {
    const page = this.normalizePage(filters.page);
    const limit = this.normalizeProductLimit(filters.limit);
    const q = String(filters.q || '').trim();
    const status = String(filters.status || '').trim();

    const params: any[] = [];
    const where: string[] = ['1=1'];

    if (q) {
      params.push(`%${q.toLowerCase()}%`);
      const p = params.length;
      where.push(`(
        CAST(r.id AS TEXT) ILIKE $${p}
        OR LOWER(COALESCE(r.customer_name, '')) LIKE $${p}
        OR LOWER(COALESCE(r.customer_phone, '')) LIKE $${p}
        OR LOWER(COALESCE(u."firstName", '')) LIKE $${p}
        OR LOWER(COALESCE(u."familyName", '')) LIKE $${p}
        OR LOWER(COALESCE(u.username, '')) LIKE $${p}
      )`);
    }

    if (
      [
        'draft',
        'pending_accounting',
        'approved',
        'rejected',
        'converted',
      ].includes(status)
    ) {
      params.push(status);
      where.push(`r.status = $${params.length}`);
    }

    const countRows = await this.quotes.manager.query(
      `SELECT COUNT(*)::int AS total
       FROM sales_reservations r
       LEFT JOIN users u ON u.id = r.owner_id
       WHERE ${where.join(' AND ')}`,
      params,
    );

    params.push(limit, (page - 1) * limit);
    const dataRows = await this.quotes.manager.query(
      `SELECT
         r.*,
         COALESCE(
           NULLIF(TRIM(CONCAT_WS(' ', u."firstName", u."familyName")), ''),
           u.username,
           u.mobile,
           r.owner_id::text
         ) AS owner_name,
         u.mobile AS owner_mobile
       FROM sales_reservations r
       LEFT JOIN users u ON u.id = r.owner_id
       WHERE ${where.join(' AND ')}
       ORDER BY r.created_at DESC, r.id DESC
       LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params,
    );

    const total = Number(countRows?.[0]?.total || 0);

    return {
      data: dataRows.map((row: any) => this.reservationOutput(row)),
      total,
      page,
      limit,
      hasMore: page * limit < total,
    };
  }

  async getReservation(id: number, ownerId: string) {
    if (!ownerId) throw new BadRequestException('شناسه مالک الزامی است');

    const rows = await this.quotes.manager.query(
      `SELECT *
       FROM sales_reservations
       WHERE id = $1 AND owner_id = $2
       LIMIT 1`,
      [id, ownerId],
    );

    if (!rows.length) {
      throw new NotFoundException('رزرو کالا یافت نشد');
    }

    return this.reservationOutput(rows[0]);
  }

  async createReservation(body: any) {
    const ownerId = String(body.ownerId || '').trim();
    const customerId = body.customerId ? String(body.customerId).trim() : '';
    const customerName = String(body.customerName || '').trim();

    if (!ownerId) {
      throw new BadRequestException('شناسه مالک الزامی است');
    }

    if (!customerId || !customerName) {
      throw new BadRequestException('انتخاب مشتری الزامی است');
    }

    const reservationDate = this.normalizeQuoteDate(
      body.reservationDate,
      'تاریخ رزرو',
    );
    const items = this.normalizeReservationItems(body.items);
    const discountType = this.normalizeDiscountType(body.discountType);
    const settlementMethod = this.normalizeSettlementMethod(
      body.settlementMethod,
    );
    const amounts = this.calculateQuoteAmounts(
      items,
      discountType,
      body.discountValue,
    );
    const remainderMethod = this.normalizeRemainderMethod(body.remainderMethod);
    const status = this.normalizeReservationStatus(body.status);

    const customer = await this.customers.findOne({
      where: { id: customerId, userId: ownerId },
      select: ['id'],
    });

    if (!customer) {
      throw new NotFoundException('مشتری انتخاب‌شده یافت نشد');
    }

    await this.validateReservationStockReferences(items);

    const rows = await this.quotes.manager.transaction(async (manager) => {
      for (const item of items) {
        const result = await manager.query(
          `UPDATE catalog_inventory
           SET quantity = quantity - $1, "updatedAt" = NOW()
           WHERE "productId" = $2
             AND "warehouseId" = $3
             AND quantity >= $1`,
          [item.inventoryQuantity, item.productId, item.warehouseId],
        );
        const affected = Number(result?.rowCount ?? result?.[1] ?? 0);
        if (!affected) {
          throw new BadRequestException(
            `موجودی «${item.name}» در زمان ثبت رزرو کافی نیست`,
          );
        }
      }

      return manager.query(
        `INSERT INTO sales_reservations (
         owner_id,
         customer_id,
         customer_name,
         customer_phone,
         reservation_date,
         description,
         items,
         subtotal,
         discount_type,
         discount_value,
         discount_amount,
         total,
         settlement_method,
         remainder_method,
         status,
         created_at,
         updated_at
       )
       VALUES (
         $1, $2, $3, $4, $5, $6, $7::jsonb,
         $8, $9, $10, $11, $12, $13, $14, $15,
         NOW(), NOW()
       )
       RETURNING *`,
        [
          ownerId,
          customerId,
          customerName,
          body.customerPhone ? String(body.customerPhone).trim() : null,
          reservationDate,
          body.description ? String(body.description).trim() : null,
          JSON.stringify(items),
          amounts.subtotal,
          discountType,
          amounts.discountValue,
          amounts.discountAmount,
          amounts.total,
          settlementMethod,
          settlementMethod === 'credit' ? remainderMethod : null,
          status,
        ],
      );
    });

    return this.reservationOutput(rows[0]);
  }

  async updateReservation(id: number, ownerId: string, body: any) {
    if (!ownerId) throw new BadRequestException('شناسه مالک الزامی است');

    return this.quotes.manager.transaction(async (manager) => {
      const rows = await manager.query(
        `SELECT *
         FROM sales_reservations
         WHERE id = $1 AND owner_id = $2
         FOR UPDATE`,
        [id, ownerId],
      );

      if (!rows.length) {
        throw new NotFoundException('رزرو کالا یافت نشد');
      }

      const current = this.reservationOutput(rows[0]);

      if (current.status !== 'draft') {
        throw new BadRequestException(
          'فقط رزرو موقت قابل ویرایش و ارسال به حسابداری است',
        );
      }

      const customerId =
        body.customerId === undefined
          ? current.customerId
          : String(body.customerId || '').trim();
      const customerName =
        body.customerName === undefined
          ? current.customerName
          : String(body.customerName || '').trim();

      if (!customerId || !customerName) {
        throw new BadRequestException('انتخاب مشتری الزامی است');
      }

      const customer = await manager.getRepository(Customer).findOne({
        where: { id: customerId, userId: ownerId },
        select: ['id'],
      });

      if (!customer) {
        throw new NotFoundException('مشتری انتخاب‌شده یافت نشد');
      }

      const items =
        body.items === undefined
          ? this.normalizeReservationItems(current.items)
          : this.normalizeReservationItems(body.items);

      const discountType =
        body.discountType === undefined
          ? current.discountType
          : this.normalizeDiscountType(body.discountType);

      const discountValue =
        body.discountValue === undefined
          ? current.discountValue
          : body.discountValue;

      const settlementMethod =
        body.settlementMethod === undefined
          ? current.settlementMethod
          : this.normalizeSettlementMethod(body.settlementMethod);

      const amounts = this.calculateQuoteAmounts(
        items,
        discountType,
        discountValue,
      );

      const status = this.normalizeReservationStatus(
        body.status === undefined ? 'draft' : body.status,
      );

      const remainderMethod =
        settlementMethod === 'credit'
          ? this.normalizeRemainderMethod(
              body.remainderMethod === undefined
                ? current.remainderMethod
                : body.remainderMethod,
            )
          : null;

      await this.validateReservationStockReferences(items);

      const updated = await manager.query(
        `UPDATE sales_reservations
         SET
           customer_id = $1,
           customer_name = $2,
           customer_phone = $3,
           reservation_date = $4,
           description = $5,
           items = $6::jsonb,
           subtotal = $7,
           discount_type = $8,
           discount_value = $9,
           discount_amount = $10,
           total = $11,
           settlement_method = $12,
           remainder_method = $13,
           status = $14,
           updated_at = NOW()
         WHERE id = $15 AND owner_id = $16
         RETURNING *`,
        [
          customerId,
          customerName,
          body.customerPhone === undefined
            ? current.customerPhone
            : body.customerPhone
              ? String(body.customerPhone).trim()
              : null,
          body.reservationDate === undefined
            ? current.reservationDate
            : this.normalizeQuoteDate(body.reservationDate, 'تاریخ رزرو'),
          body.description === undefined
            ? current.description
            : body.description
              ? String(body.description).trim()
              : null,
          JSON.stringify(items),
          amounts.subtotal,
          discountType,
          amounts.discountValue,
          amounts.discountAmount,
          amounts.total,
          settlementMethod,
          remainderMethod,
          status,
          id,
          ownerId,
        ],
      );

      return this.reservationOutput(updated[0]);
    });
  }

  async deleteReservation(id: number, ownerId: string) {
    const rows = await this.quotes.manager.query(
      `DELETE FROM sales_reservations
       WHERE id = $1
         AND owner_id = $2
         AND status = 'draft'
       RETURNING id`,
      [id, ownerId],
    );

    if (!rows.length) {
      throw new BadRequestException(
        'فقط رزرو موقت قابل حذف است یا رزرو یافت نشد',
      );
    }

    return { success: true };
  }

  async approveReservation(id: number) {
    return this.quotes.manager.transaction(async (manager) => {
      const rows = await manager.query(
        `SELECT *
         FROM sales_reservations
         WHERE id = $1
         FOR UPDATE`,
        [id],
      );

      if (!rows.length) {
        throw new NotFoundException('رزرو کالا یافت نشد');
      }

      const reservation = this.reservationOutput(rows[0]);

      if (reservation.status !== 'pending_accounting') {
        throw new BadRequestException(
          'فقط رزرو در انتظار حسابداری قابل تایید است',
        );
      }

      for (const item of reservation.items) {
        const stockRows = await manager.query(
          `SELECT *
           FROM catalog_inventory
           WHERE "productId" = $1
             AND "warehouseId" = $2
           FOR UPDATE`,
          [item.productId, item.warehouseId],
        );

        if (!stockRows.length) {
          throw new BadRequestException(
            `موجودی انبار برای کالای «${item.name || item.productId}» یافت نشد`,
          );
        }

        const stock = stockRows[0];
        const available = Number(stock.quantity || 0);

        if (stock.stockUnit !== item.stockUnit) {
          throw new BadRequestException(
            `واحد موجودی کالای «${item.name || item.productId}» تغییر کرده است`,
          );
        }

        if (available < Number(item.inventoryQuantity || 0)) {
          throw new BadRequestException(
            `موجودی کالای «${item.name || item.productId}» برای تایید رزرو کافی نیست`,
          );
        }

        await manager.query(
          `UPDATE catalog_inventory
           SET quantity = quantity - $1,
               "updatedAt" = NOW()
           WHERE id = $2`,
          [Number(item.inventoryQuantity), stock.id],
        );
      }

      const updated = await manager.query(
        `UPDATE sales_reservations
         SET status = 'approved',
             approved_at = NOW(),
             accounting_note = NULL,
             updated_at = NOW()
         WHERE id = $1
         RETURNING *`,
        [id],
      );

      return this.reservationOutput(updated[0]);
    });
  }

  async rejectReservation(id: number, note = '') {
    return this.quotes.manager.transaction(async (manager) => {
      const rows = await manager.query(
        `SELECT *
         FROM sales_reservations
         WHERE id = $1
         FOR UPDATE`,
        [id],
      );

      if (!rows.length) {
        throw new NotFoundException('رزرو کالا یافت نشد');
      }

      if (rows[0].status !== 'pending_accounting') {
        throw new BadRequestException(
          'فقط رزرو در انتظار حسابداری قابل رد است',
        );
      }

      const updated = await manager.query(
        `UPDATE sales_reservations
         SET status = 'rejected',
             accounting_note = $1,
             updated_at = NOW()
         WHERE id = $2
         RETURNING *`,
        [
          String(note || '')
            .trim()
            .slice(0, 1000) || null,
          id,
        ],
      );

      return this.reservationOutput(updated[0]);
    });
  }

  async convertReservationToQuote(id: number, ownerId: string) {
    if (!ownerId) throw new BadRequestException('شناسه مالک الزامی است');

    return this.quotes.manager.transaction(async (manager) => {
      const rows = await manager.query(
        `SELECT *
         FROM sales_reservations
         WHERE id = $1 AND owner_id = $2
         FOR UPDATE`,
        [id, ownerId],
      );

      if (!rows.length) {
        throw new NotFoundException('رزرو کالا یافت نشد');
      }

      const reservation = this.reservationOutput(rows[0]);

      if (reservation.status === 'converted' && reservation.quoteId) {
        const existing = await manager.getRepository(SalesQuote).findOne({
          where: { id: reservation.quoteId, ownerId },
        });

        if (existing) {
          return {
            reservation,
            quote: existing,
            alreadyConverted: true,
          };
        }
      }

      if (reservation.status !== 'approved') {
        throw new BadRequestException(
          'فقط رزرو تاییدشده حسابداری قابل تبدیل به پیش‌فاکتور است',
        );
      }

      const quoteItems = reservation.items.map((item: any) => ({
        productId: Number(item.productId),
        name: String(item.name || ''),
        quantity: Number(item.quantity),
        price: Number(item.price),
        unit: item.unit,
      }));

      let creditAmount = 0;
      let remainderAmount = 0;
      let remainderMethod: QuoteRemainderMethod | null = null;

      if (reservation.settlementMethod === 'credit') {
        const customer = await this.lockOwnedCustomer(
          manager,
          ownerId,
          reservation.customerId,
        );

        const allocation = this.buildCreditAllocation(
          customer,
          Number(reservation.total || 0),
          reservation.remainderMethod,
          'submitted',
        );

        creditAmount = allocation.creditAmount;
        remainderAmount = allocation.remainderAmount;
        remainderMethod = allocation.remainderMethod;

        if (creditAmount > 0) {
          this.reserveCustomerCredit(customer, creditAmount);
          await manager.getRepository(Customer).save(customer);
        }
      } else {
        const customer = await manager.getRepository(Customer).findOne({
          where: {
            id: reservation.customerId,
            userId: ownerId,
          },
          select: ['id'],
        });

        if (!customer) {
          throw new NotFoundException('مشتری انتخاب‌شده یافت نشد');
        }
      }

      const quoteRepository = manager.getRepository(SalesQuote);
      const quote = await quoteRepository.save(
        quoteRepository.create({
          ownerId,
          customerId: reservation.customerId,
          customerName: reservation.customerName,
          customerPhone: reservation.customerPhone,
          quoteDate: reservation.reservationDate,
          description: reservation.description
            ? `${reservation.description}\nرزرو کالا #${reservation.id}`
            : `تبدیل از رزرو کالا #${reservation.id}`,
          items: quoteItems,
          subtotal: Number(reservation.subtotal || 0),
          discountType: reservation.discountType,
          discountValue: Number(reservation.discountValue || 0),
          discountAmount: Number(reservation.discountAmount || 0),
          total: Number(reservation.total || 0),
          settlementMethod: reservation.settlementMethod,
          creditAmount,
          remainderAmount,
          remainderMethod,
          status: 'financial_approved',
        }),
      );

      const updated = await manager.query(
        `UPDATE sales_reservations
         SET status = 'converted',
             quote_id = $1,
             updated_at = NOW()
         WHERE id = $2
         RETURNING *`,
        [quote.id, id],
      );

      return {
        reservation: this.reservationOutput(updated[0]),
        quote,
        alreadyConverted: false,
      };
    });
  }

  listProductCategories() {
    return this.productCategories.find({ order: { name: 'ASC' } });
  }

  createProductCategory(body: any) {
    const name = this.normalizeRequiredText(body.name, 'نام دسته‌بندی');
    return this.productCategories.save(this.productCategories.create({ name }));
  }

  async updateProductCategory(id: number, body: any) {
    const row = await this.productCategories.findOne({ where: { id } });
    if (!row) throw new NotFoundException('دسته‌بندی کالا یافت نشد');
    row.name = this.normalizeRequiredText(body.name, 'نام دسته‌بندی');
    return this.productCategories.save(row);
  }

  async deleteProductCategory(id: number) {
    const result = await this.productCategories.delete(id);
    if (!result.affected) {
      throw new NotFoundException('دسته‌بندی کالا یافت نشد');
    }
    return { success: true };
  }

  listWarehouses() {
    return this.warehouses.find({ order: { name: 'ASC' } });
  }

  createWarehouse(body: any) {
    return this.warehouses.save(
      this.warehouses.create({
        name: this.normalizeRequiredText(body.name, 'نام انبار', 120),
        address: this.normalizeRequiredText(body.address, 'آدرس انبار', 500),
        phone: this.normalizePhone(body.phone, 'شماره تماس انبار'),
        managerName: this.normalizeRequiredText(
          body.managerName,
          'نام مسئول انبار',
          160,
        ),
        managerPhone: this.normalizePhone(
          body.managerPhone,
          'شماره مسئول انبار',
        ),
      }),
    );
  }

  async updateWarehouse(id: number, body: any) {
    const row = await this.warehouses.findOne({ where: { id } });
    if (!row) throw new NotFoundException('انبار یافت نشد');

    if (body.name !== undefined) {
      row.name = this.normalizeRequiredText(body.name, 'نام انبار', 120);
    }
    if (body.address !== undefined) {
      row.address = this.normalizeRequiredText(body.address, 'آدرس انبار', 500);
    }
    if (body.phone !== undefined) {
      row.phone = this.normalizePhone(body.phone, 'شماره تماس انبار');
    }
    if (body.managerName !== undefined) {
      row.managerName = this.normalizeRequiredText(
        body.managerName,
        'نام مسئول انبار',
        160,
      );
    }
    if (body.managerPhone !== undefined) {
      row.managerPhone = this.normalizePhone(
        body.managerPhone,
        'شماره مسئول انبار',
      );
    }

    return this.warehouses.save(row);
  }

  async deleteWarehouse(id: number) {
    const result = await this.warehouses.delete(id);
    if (!result.affected) throw new NotFoundException('انبار یافت نشد');
    return { success: true };
  }

  async listInventory(
    filters: {
      q?: string;
      warehouseId?: number;
      productId?: number;
      page?: number;
      limit?: number;
    } = {},
  ) {
    const page = this.normalizePage(filters.page);
    const limit = this.normalizeProductLimit(filters.limit);
    const q = String(filters.q || '').trim();

    const qb = this.inventory
      .createQueryBuilder('inventory')
      .leftJoin(CatalogProduct, 'product', 'product.id = inventory.productId')
      .leftJoin(
        CatalogWarehouse,
        'warehouse',
        'warehouse.id = inventory.warehouseId',
      )
      .leftJoin(CatalogFactory, 'factory', 'factory.id = product.factoryId')
      .select('inventory')
      .addSelect('product.name', 'product_name')
      .addSelect('product.unit', 'product_unit')
      .addSelect('product.factoryId', 'product_factory_id')
      .addSelect('product.imageUrl', 'product_image_url')
      .addSelect('product.cashPrice', 'product_cash_price')
      .addSelect('product.specifications', 'product_specifications')
      .addSelect('warehouse.name', 'warehouse_name')
      .addSelect('factory.name', 'factory_name');

    if (q) {
      qb.andWhere(
        '(product.name ILIKE :q OR factory.name ILIKE :q OR warehouse.name ILIKE :q)',
        { q: `%${q}%` },
      );
    }

    if (filters.warehouseId) {
      qb.andWhere('inventory.warehouseId = :warehouseId', {
        warehouseId: filters.warehouseId,
      });
    }

    if (filters.productId) {
      qb.andWhere('inventory.productId = :productId', {
        productId: filters.productId,
      });
    }

    const total = await qb.clone().getCount();

    const rows = await qb
      .orderBy('inventory.updatedAt', 'DESC')
      .addOrderBy('product.name', 'ASC')
      .skip((page - 1) * limit)
      .take(limit)
      .getRawAndEntities();

    const data = rows.entities.map((row, index) => {
      const raw = rows.raw[index] || {};
      const specifications = raw.product_specifications || {};

      return {
        ...row,
        productName: raw.product_name || '',
        productUnit: raw.product_unit || '',
        factoryId: raw.product_factory_id
          ? Number(raw.product_factory_id)
          : null,
        factoryName: raw.factory_name || '',
        warehouseName: raw.warehouse_name || '',
        productImageUrl: raw.product_image_url || null,
        productCashPrice: Number(raw.product_cash_price || 0),
        productSize: this.productSize(specifications),
        productSpecifications: specifications,
      };
    });

    return {
      data,
      total,
      page,
      limit,
      hasMore: page * limit < total,
    };
  }

  async createInventory(body: any) {
    const productId = this.normalizePositiveId(body.productId, 'محصول');
    const warehouseId = this.normalizePositiveId(body.warehouseId, 'انبار');
    const quantity = this.normalizeInventoryQuantity(body.quantity);
    const stockUnit = this.normalizeInventoryStockUnit(body.stockUnit);

    const [product, warehouse] = await Promise.all([
      this.products.findOne({ where: { id: productId }, select: ['id'] }),
      this.warehouses.findOne({ where: { id: warehouseId }, select: ['id'] }),
    ]);

    if (!product) throw new NotFoundException('محصول یافت نشد');
    if (!warehouse) throw new NotFoundException('انبار یافت نشد');

    let row = await this.inventory.findOne({
      where: { productId, warehouseId },
    });

    if (!row) {
      row = this.inventory.create({
        productId,
        warehouseId,
        quantity,
        stockUnit,
      });
    } else {
      row.quantity = quantity;
      row.stockUnit = stockUnit;
    }

    return this.inventory.save(row);
  }

  async updateInventory(id: number, body: any) {
    const row = await this.inventory.findOne({ where: { id } });
    if (!row) throw new NotFoundException('رکورد موجودی یافت نشد');

    if (body.quantity !== undefined) {
      row.quantity = this.normalizeInventoryQuantity(body.quantity);
    }

    if (body.stockUnit !== undefined) {
      row.stockUnit = this.normalizeInventoryStockUnit(body.stockUnit);
    }

    return this.inventory.save(row);
  }

  async deleteInventory(id: number) {
    const result = await this.inventory.delete(id);
    if (!result.affected) throw new NotFoundException('رکورد موجودی یافت نشد');
    return { success: true };
  }

  async listCommissionRules(
    filters: {
      q?: string;
      manufacturerId?: number;
      productCategoryId?: number;
      page?: number;
      limit?: number;
    } = {},
  ) {
    const page = this.normalizePage(filters.page);
    const limit = this.normalizeProductLimit(filters.limit);
    const q = String(filters.q || '').trim();

    const qb = this.commissionRules
      .createQueryBuilder('rule')
      .leftJoin(
        CatalogProductCategory,
        'category',
        'category.id = rule.productCategoryId',
      )
      .leftJoin(CatalogFactory, 'factory', 'factory.id = rule.manufacturerId')
      .select('rule')
      .addSelect('category.name', 'category_name')
      .addSelect('factory.name', 'factory_name');

    if (q) {
      qb.andWhere('(category.name ILIKE :q OR factory.name ILIKE :q)', {
        q: `%${q}%`,
      });
    }

    if (filters.manufacturerId) {
      qb.andWhere('rule.manufacturerId = :manufacturerId', {
        manufacturerId: filters.manufacturerId,
      });
    }

    if (filters.productCategoryId) {
      qb.andWhere('rule.productCategoryId = :productCategoryId', {
        productCategoryId: filters.productCategoryId,
      });
    }

    const total = await qb.clone().getCount();

    const rows = await qb
      .orderBy('factory.name', 'ASC')
      .addOrderBy('category.name', 'ASC')
      .skip((page - 1) * limit)
      .take(limit)
      .getRawAndEntities();

    const data = rows.entities.map((row, index) => ({
      ...row,
      categoryName: rows.raw[index]?.category_name || '',
      factoryName: rows.raw[index]?.factory_name || '',
    }));

    return {
      data,
      total,
      page,
      limit,
      hasMore: page * limit < total,
    };
  }

  async createCommissionRule(body: any) {
    const productCategoryId = this.normalizePositiveId(
      body.productCategoryId,
      'دسته‌بندی محصول',
    );
    const manufacturerId = this.normalizePositiveId(
      body.manufacturerId,
      'کارخانه',
    );
    const commissionRate = this.normalizeCommissionRate(body.commissionRate);

    const [category, factory] = await Promise.all([
      this.productCategories.findOne({
        where: { id: productCategoryId },
        select: ['id'],
      }),
      this.factories.findOne({
        where: { id: manufacturerId },
        select: ['id'],
      }),
    ]);

    if (!category) throw new NotFoundException('دسته‌بندی محصول یافت نشد');
    if (!factory) throw new NotFoundException('کارخانه یافت نشد');

    const exists = await this.commissionRules.findOne({
      where: { productCategoryId, manufacturerId },
      select: ['id'],
    });

    if (exists) {
      throw new BadRequestException(
        'برای این ترکیب کارخانه و دسته‌بندی قبلاً پورسانت تعریف شده است',
      );
    }

    return this.commissionRules.save(
      this.commissionRules.create({
        productCategoryId,
        manufacturerId,
        commissionRate,
      }),
    );
  }

  async updateCommissionRule(id: number, body: any) {
    const row = await this.commissionRules.findOne({ where: { id } });
    if (!row) throw new NotFoundException('قانون پورسانت یافت نشد');

    const productCategoryId =
      body.productCategoryId === undefined
        ? row.productCategoryId
        : this.normalizePositiveId(body.productCategoryId, 'دسته‌بندی محصول');

    const manufacturerId =
      body.manufacturerId === undefined
        ? row.manufacturerId
        : this.normalizePositiveId(body.manufacturerId, 'کارخانه');

    if (
      productCategoryId !== row.productCategoryId ||
      manufacturerId !== row.manufacturerId
    ) {
      const exists = await this.commissionRules.findOne({
        where: { productCategoryId, manufacturerId },
        select: ['id'],
      });

      if (exists && exists.id !== id) {
        throw new BadRequestException(
          'برای این ترکیب کارخانه و دسته‌بندی قبلاً پورسانت تعریف شده است',
        );
      }
    }

    row.productCategoryId = productCategoryId;
    row.manufacturerId = manufacturerId;

    if (body.commissionRate !== undefined) {
      row.commissionRate = this.normalizeCommissionRate(body.commissionRate);
    }

    return this.commissionRules.save(row);
  }

  async deleteCommissionRule(id: number) {
    const result = await this.commissionRules.delete(id);
    if (!result.affected) throw new NotFoundException('قانون پورسانت یافت نشد');
    return { success: true };
  }

  listFactories() {
    return this.factories.find({ order: { name: 'ASC' } });
  }

  createFactory(body: any, file?: Express.Multer.File) {
    return this.factories.save(
      this.factories.create({
        name: String(body.name || '').trim(),
        logoUrl: file ? `/uploads/catalog-logos/${file.filename}` : null,
      }),
    );
  }

  async updateFactory(id: number, body: any, file?: Express.Multer.File) {
    const row = await this.factories.findOne({ where: { id } });
    if (!row) throw new NotFoundException('کارخانه یافت نشد');
    row.name = String(body.name || '').trim();
    if (file) row.logoUrl = `/uploads/catalog-logos/${file.filename}`;
    return this.factories.save(row);
  }

  async deleteFactory(id: number) {
    const result = await this.factories.delete(id);
    if (!result.affected) throw new NotFoundException('کارخانه یافت نشد');
    return { success: true };
  }

  listBrands() {
    return this.brands.find({ order: { name: 'ASC' } });
  }

  createBrand(body: any, file?: Express.Multer.File) {
    return this.brands.save(
      this.brands.create({
        name: String(body.name || '').trim(),
        logoUrl: file ? `/uploads/catalog-logos/${file.filename}` : null,
      }),
    );
  }

  async updateBrand(id: number, body: any, file?: Express.Multer.File) {
    const row = await this.brands.findOne({ where: { id } });
    if (!row) throw new NotFoundException('برند یافت نشد');
    row.name = String(body.name || '').trim();
    if (file) row.logoUrl = `/uploads/catalog-logos/${file.filename}`;
    return this.brands.save(row);
  }

  async deleteBrand(id: number) {
    const result = await this.brands.delete(id);
    if (!result.affected) throw new NotFoundException('برند یافت نشد');
    return { success: true };
  }

  listSpecs() {
    return this.specs.find({ order: { name: 'ASC' } });
  }

  createSpec(body: any) {
    return this.specs.save(
      this.specs.create({
        name: String(body.name || '').trim(),
        inputType: ['select', 'number', 'range', 'text'].includes(
          body.inputType,
        )
          ? body.inputType
          : 'select',
        values: Array.isArray(body.values) ? body.values : [],
      }),
    );
  }

  async updateSpec(id: number, body: any) {
    const row = await this.specs.findOne({ where: { id } });
    if (!row) throw new NotFoundException('مشخصه یافت نشد');

    row.name = String(body.name || '').trim();
    row.inputType = ['select', 'number', 'range', 'text'].includes(
      body.inputType,
    )
      ? body.inputType
      : row.inputType;
    row.values = Array.isArray(body.values) ? body.values : row.values;

    return this.specs.save(row);
  }

  async deleteSpec(id: number) {
    const result = await this.specs.delete(id);
    if (!result.affected) throw new NotFoundException('مشخصه یافت نشد');
    return { success: true };
  }

  async listProducts(
    filters: {
      factoryId?: number;
      categoryId?: number;
      available?: boolean;
      q?: string;
      page?: number;
      limit?: number;
    } = {},
  ) {
    const wantsMeta = filters.page !== undefined || filters.limit !== undefined;
    const page = this.normalizePage(filters.page);
    const limit = this.normalizeProductLimit(filters.limit);
    const q = String(filters.q || '').trim();

    const qb = this.products.createQueryBuilder('product');

    if (filters.factoryId) {
      qb.andWhere('product.factoryId = :factoryId', {
        factoryId: filters.factoryId,
      });
    }

    if (filters.categoryId) {
      qb.andWhere('product.categoryId = :categoryId', {
        categoryId: filters.categoryId,
      });
    }

    if (filters.available !== undefined) {
      qb.andWhere('product.available = :available', {
        available: filters.available,
      });
    }

    if (q) {
      qb.andWhere('product.name ILIKE :q', { q: `%${q}%` });
    }

    qb.orderBy('product.name', 'ASC')
      .addOrderBy('product.id', 'ASC')
      .skip((page - 1) * limit)
      .take(limit);

    const [data, total] = await qb.getManyAndCount();

    if (!wantsMeta) {
      return data;
    }

    return {
      data,
      total,
      page,
      limit,
      hasMore: page * limit < total,
    };
  }

  async getProduct(id: number) {
    const row = await this.products.findOne({ where: { id } });

    if (!row) {
      throw new NotFoundException('محصول یافت نشد');
    }

    return row;
  }

  async createProduct(body: any, file?: Express.Multer.File) {
    const name = String(body.name || '').trim();
    const factoryId = Number(body.factoryId);
    const categoryId = body.categoryId ? Number(body.categoryId) : null;
    const brandId = body.brandId ? Number(body.brandId) : null;
    const cashPrice = this.normalizeMoney(body.cashPrice, 'قیمت نقدی');
    const creditPrice = this.normalizeMoney(body.creditPrice, 'قیمت اعتباری');

    if (!name) {
      throw new BadRequestException('نام محصول الزامی است');
    }

    if (!Number.isFinite(factoryId) || factoryId <= 0) {
      throw new BadRequestException('کارخانه نامعتبر است');
    }

    if (
      categoryId !== null &&
      (!Number.isFinite(categoryId) || categoryId <= 0)
    ) {
      throw new BadRequestException('دسته‌بندی محصول نامعتبر است');
    }

    if (categoryId !== null) {
      const category = await this.productCategories.findOne({
        where: { id: categoryId },
        select: ['id'],
      });
      if (!category) {
        throw new BadRequestException('دسته‌بندی محصول یافت نشد');
      }
    }

    if (brandId !== null && (!Number.isFinite(brandId) || brandId <= 0)) {
      throw new BadRequestException('برند نامعتبر است');
    }

    this.validateProductPrices(cashPrice, creditPrice);

    const row = this.products.create({
      name,
      factoryId,
      categoryId,
      brandId,
      unit: this.normalizeProductUnit(body.unit),
      specifications: this.normalizeProductSpecifications(body.specifications),
      imageUrl: file
        ? `/uploads/catalog-products/${file.filename}`
        : body.imageUrl
          ? String(body.imageUrl).trim()
          : null,
      available: this.normalizeBoolean(body.available, true),
      cashPrice,
      creditPrice,
    });

    return this.products.save(row);
  }

  async updateProduct(id: number, body: any, file?: Express.Multer.File) {
    const row = await this.getProduct(id);

    if (body.name !== undefined) {
      const name = String(body.name || '').trim();
      if (!name) throw new BadRequestException('نام محصول الزامی است');
      row.name = name;
    }

    if (body.factoryId !== undefined) {
      const factoryId = Number(body.factoryId);
      if (!Number.isFinite(factoryId) || factoryId <= 0) {
        throw new BadRequestException('کارخانه نامعتبر است');
      }
      row.factoryId = factoryId;
    }

    if (body.categoryId !== undefined) {
      if (body.categoryId === null || body.categoryId === '') {
        row.categoryId = null;
      } else {
        const categoryId = Number(body.categoryId);
        if (!Number.isFinite(categoryId) || categoryId <= 0) {
          throw new BadRequestException('دسته‌بندی محصول نامعتبر است');
        }

        const category = await this.productCategories.findOne({
          where: { id: categoryId },
          select: ['id'],
        });
        if (!category) {
          throw new BadRequestException('دسته‌بندی محصول یافت نشد');
        }

        row.categoryId = categoryId;
      }
    }

    if (body.brandId !== undefined) {
      if (body.brandId === null || body.brandId === '') {
        row.brandId = null;
      } else {
        const brandId = Number(body.brandId);
        if (!Number.isFinite(brandId) || brandId <= 0) {
          throw new BadRequestException('برند نامعتبر است');
        }
        row.brandId = brandId;
      }
    }

    if (body.unit !== undefined) {
      row.unit = this.normalizeProductUnit(body.unit);
    }

    if (body.specifications !== undefined) {
      row.specifications = this.normalizeProductSpecifications(
        body.specifications,
      );
    }

    if (file) {
      row.imageUrl = `/uploads/catalog-products/${file.filename}`;
    } else if (this.normalizeBoolean(body.removeImage, false)) {
      row.imageUrl = null;
    } else if (body.imageUrl !== undefined) {
      row.imageUrl = body.imageUrl ? String(body.imageUrl).trim() : null;
    }

    if (body.available !== undefined) {
      row.available = this.normalizeBoolean(body.available, row.available);
    }

    if (body.cashPrice !== undefined) {
      row.cashPrice = this.normalizeMoney(body.cashPrice, 'قیمت نقدی');
    }

    if (body.creditPrice !== undefined) {
      row.creditPrice = this.normalizeMoney(body.creditPrice, 'قیمت اعتباری');
    }

    this.validateProductPrices(
      this.normalizeMoney(row.cashPrice, 'قیمت نقدی'),
      this.normalizeMoney(row.creditPrice, 'قیمت اعتباری'),
    );

    return this.products.save(row);
  }

  async deleteProduct(id: number) {
    const result = await this.products.delete(id);
    if (!result.affected) throw new NotFoundException('محصول یافت نشد');
    return { success: true };
  }

  async getAdminReservation(id: number) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new BadRequestException('شناسه رزرو نامعتبر است');
    }

    const rows = await this.quotes.manager.query(
      `SELECT
         r.*,
         COALESCE(
           NULLIF(TRIM(CONCAT_WS(' ', u."firstName", u."familyName")), ''),
           u.username,
           u.mobile,
           r.owner_id::text
         ) AS owner_name,
         u.mobile AS owner_mobile,
         u.username AS owner_username,
         u."jobTitle" AS owner_job_title,
         u.status AS owner_status
       FROM sales_reservations r
       LEFT JOIN users u ON u.id = r.owner_id
       WHERE r.id = $1
       LIMIT 1`,
      [id],
    );

    if (!rows.length) {
      throw new NotFoundException('رزرو کالا یافت نشد');
    }

    const output = this.reservationOutput(rows[0]);

    return {
      ...output,
      ownerUsername: rows[0]?.owner_username || null,
      ownerJobTitle: rows[0]?.owner_job_title || null,
      ownerStatus: rows[0]?.owner_status || null,
    };
  }

  async getAdminQuote(id: number) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new BadRequestException('شناسه پیش‌فاکتور نامعتبر است');
    }

    const result = await this.quotes
      .createQueryBuilder('quote')
      .leftJoin(User, 'owner', 'owner.id::text = quote.ownerId')
      .select('quote')
      .addSelect('owner.firstName', 'owner_first_name')
      .addSelect('owner.familyName', 'owner_family_name')
      .addSelect('owner.username', 'owner_username')
      .addSelect('owner.mobile', 'owner_mobile')
      .addSelect('owner.jobTitle', 'owner_job_title')
      .addSelect('owner.status', 'owner_status')
      .where('quote.id = :id', { id })
      .getRawAndEntities();

    if (!result.entities.length) {
      throw new NotFoundException('پیش‌فاکتور یافت نشد');
    }

    const quote = result.entities[0];
    const raw = result.raw[0] || {};
    const ownerName =
      [
        String(raw.owner_first_name || '').trim(),
        String(raw.owner_family_name || '').trim(),
      ]
        .filter(Boolean)
        .join(' ') ||
      String(raw.owner_username || '').trim() ||
      String(raw.owner_mobile || '').trim() ||
      quote.ownerId;

    return {
      ...quote,
      ownerName,
      ownerMobile: String(raw.owner_mobile || '').trim() || null,
      ownerUsername: String(raw.owner_username || '').trim() || null,
      ownerJobTitle: String(raw.owner_job_title || '').trim() || null,
      ownerStatus: raw.owner_status || null,
      itemCount: Array.isArray(quote.items) ? quote.items.length : 0,
    };
  }

  async approveQuoteFinancial(id: number) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new BadRequestException('شناسه پیش‌فاکتور نامعتبر است');
    }

    const quote = await this.quotes.findOne({
      where: { id },
    });

    if (!quote) {
      throw new NotFoundException('پیش‌فاکتور یافت نشد');
    }

    if (quote.status === 'awaiting_customer') {
      return this.getAdminQuote(id);
    }

    // وضعیت‌های قدیمی را به وضعیت واحد و صریحِ انتظار مشتری منتقل می‌کنیم.
    if (
      quote.status === 'financial_approved' ||
      quote.status === 'manager_approved'
    ) {
      quote.status = 'awaiting_customer';
      await this.quotes.save(quote);
      return this.getAdminQuote(id);
    }

    if (quote.status !== 'submitted') {
      throw new BadRequestException(
        'فقط پیش‌فاکتور ارسال‌شده به مالی قابل تایید است',
      );
    }

    quote.status = 'awaiting_customer';
    await this.quotes.save(quote);

    return this.getAdminQuote(id);
  }

  async listAdminQuotes(
    filters: {
      q?: string;
      status?:
        | 'draft'
        | 'submitted'
        | 'financial_approved'
        | 'manager_approved'
        | 'awaiting_customer'
        | 'customer_approved';
      page?: number;
      limit?: number;
    } = {},
  ) {
    const page = this.normalizePage(filters.page);
    const limit = this.normalizeProductLimit(filters.limit);
    const q = String(filters.q || '')
      .trim()
      .toLowerCase();

    const qb = this.quotes
      .createQueryBuilder('quote')
      .leftJoin(User, 'owner', 'owner.id::text = quote.ownerId')
      .select('quote')
      .addSelect('owner.firstName', 'owner_first_name')
      .addSelect('owner.familyName', 'owner_family_name')
      .addSelect('owner.username', 'owner_username')
      .addSelect('owner.mobile', 'owner_mobile');

    if (q) {
      qb.andWhere(
        `(
          CAST(quote.id AS TEXT) LIKE :qRaw
          OR LOWER(COALESCE(quote.customerName, '')) LIKE :q
          OR LOWER(COALESCE(quote.customerPhone, '')) LIKE :q
          OR LOWER(COALESCE(owner.firstName, '')) LIKE :q
          OR LOWER(COALESCE(owner.familyName, '')) LIKE :q
          OR LOWER(COALESCE(owner.username, '')) LIKE :q
          OR LOWER(COALESCE(owner.mobile, '')) LIKE :q
        )`,
        {
          q: `%${q}%`,
          qRaw: `%${q}%`,
        },
      );
    }

    if (filters.status) {
      qb.andWhere('quote.status = :status', {
        status: filters.status,
      });
    }

    const total = await qb.clone().getCount();

    const result = await qb
      .orderBy('quote.createdAt', 'DESC')
      .addOrderBy('quote.id', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getRawAndEntities();

    const data = result.entities.map((quote, index) => {
      const raw = result.raw[index] || {};
      const ownerName =
        [
          String(raw.owner_first_name || '').trim(),
          String(raw.owner_family_name || '').trim(),
        ]
          .filter(Boolean)
          .join(' ') ||
        String(raw.owner_username || '').trim() ||
        String(raw.owner_mobile || '').trim() ||
        quote.ownerId;

      return {
        ...quote,
        ownerName,
        ownerMobile: String(raw.owner_mobile || '').trim() || null,
        itemCount: Array.isArray(quote.items) ? quote.items.length : 0,
      };
    });

    return {
      data,
      total,
      page,
      limit,
      hasMore: page * limit < total,
    };
  }

  async listQuotes(
    ownerId: string,
    filters: {
      q?: string;
      dateFrom?: string;
      dateTo?: string;
      province?: string;
      customerGroup?: string;
    } = {},
  ) {
    if (!ownerId) throw new BadRequestException('شناسه مالک الزامی است');

    const q = String(filters.q || '')
      .trim()
      .toLowerCase();
    const dateFrom = filters.dateFrom
      ? this.normalizeQuoteDate(filters.dateFrom, 'تاریخ شروع')
      : '';
    const dateTo = filters.dateTo
      ? this.normalizeQuoteDate(filters.dateTo, 'تاریخ پایان')
      : '';
    const province = String(filters.province || '').trim();
    const customerGroup = String(filters.customerGroup || '').trim();

    if (dateFrom && dateTo && dateFrom > dateTo) {
      throw new BadRequestException(
        'تاریخ شروع نمی‌تواند بعد از تاریخ پایان باشد',
      );
    }

    const qb = this.quotes
      .createQueryBuilder('quote')
      .where('quote.ownerId = :ownerId', { ownerId });

    if (q) {
      qb.andWhere(
        `(
          CAST(quote.id AS TEXT) LIKE :qRaw
          OR LOWER(COALESCE(quote.customerName, '')) LIKE :q
          OR LOWER(COALESCE(quote.customerPhone, '')) LIKE :q
        )`,
        {
          q: `%${q}%`,
          qRaw: `%${q}%`,
        },
      );
    }

    if (dateFrom) {
      qb.andWhere('quote.quoteDate >= :dateFrom', { dateFrom });
    }

    if (dateTo) {
      qb.andWhere('quote.quoteDate <= :dateTo', { dateTo });
    }

    if (province) {
      qb.andWhere(
        `EXISTS (
          SELECT 1
          FROM customers customer
          WHERE customer.id = quote."customerId"
            AND customer."userId"::text = quote."ownerId"
            AND customer.province = :province
        )`,
        { province },
      );
    }

    if (customerGroup) {
      qb.andWhere(
        `EXISTS (
          SELECT 1
          FROM customers customer
          WHERE customer.id = quote."customerId"
            AND customer."userId"::text = quote."ownerId"
            AND customer."loyaltyTier" = :customerGroup
        )`,
        { customerGroup },
      );
    }

    return qb.orderBy('quote.createdAt', 'DESC').getMany();
  }

  async getQuoteFilterOptions(ownerId: string) {
    if (!ownerId) throw new BadRequestException('شناسه مالک الزامی است');

    const rows = await this.quotes.manager.query(
      `
        SELECT DISTINCT customer."loyaltyTier" AS "customerGroup"
        FROM sales_quotes sales_quote
        INNER JOIN customers customer
          ON customer.id = sales_quote."customerId"
         AND customer."userId"::text = sales_quote."ownerId"
        WHERE sales_quote."ownerId" = $1
          AND customer."loyaltyTier" IS NOT NULL
          AND TRIM(customer."loyaltyTier") <> ''
        ORDER BY customer."loyaltyTier" ASC
      `,
      [ownerId],
    );

    return {
      customerGroups: rows
        .map((row: any) => String(row.customerGroup || '').trim())
        .filter(Boolean),
    };
  }

  async getQuote(id: number, ownerId: string) {
    const quote = await this.quotes.findOne({ where: { id, ownerId } });

    if (!quote) {
      throw new NotFoundException('پیش‌فاکتور یافت نشد');
    }

    return quote;
  }

  async createQuote(body: any) {
    const ownerId = String(body.ownerId || '').trim();
    const customerId = body.customerId ? String(body.customerId).trim() : null;
    const customerName = String(body.customerName || '').trim();
    const quoteDate = body.quoteDate
      ? this.normalizeQuoteDate(body.quoteDate, 'تاریخ پیش‌فاکتور')
      : '';

    if (!ownerId) {
      throw new BadRequestException('شناسه مالک الزامی است');
    }

    if (!customerId || !customerName) {
      throw new BadRequestException('انتخاب مشتری الزامی است');
    }

    if (!quoteDate) {
      throw new BadRequestException('تاریخ پیش‌فاکتور الزامی است');
    }

    const items = this.normalizeQuoteItems(body.items);
    const discountType = this.normalizeDiscountType(body.discountType);
    const settlementMethod = this.normalizeSettlementMethod(
      body.settlementMethod,
    );
    const amounts = this.calculateQuoteAmounts(
      items,
      discountType,
      body.discountValue,
    );
    const requestedStatus: 'draft' | 'submitted' =
      body.status === 'submitted' ? 'submitted' : 'draft';

    return this.quotes.manager.transaction(async (manager) => {
      const status: 'draft' | 'submitted' | 'awaiting_customer' =
        requestedStatus === 'submitted'
          ? await this.resolveSubmittedQuoteStatus(manager)
          : 'draft';

      // برای اعتبار، هر وضعیت نهایی/ارسالی مثل submitted رفتار می‌کند:
      // اعتبار رزرو می‌شود، ولی draft رزرو ایجاد نمی‌کند.
      const workflowStatus: 'draft' | 'submitted' =
        status === 'draft' ? 'draft' : 'submitted';

      const customerRepository = manager.getRepository(Customer);
      let creditAmount = 0;
      let remainderAmount = 0;
      let remainderMethod: QuoteRemainderMethod | null = null;

      if (settlementMethod === 'credit') {
        const customer =
          workflowStatus === 'submitted'
            ? await this.lockOwnedCustomer(manager, ownerId, customerId)
            : await customerRepository.findOne({
                where: { id: customerId, userId: ownerId },
              });

        if (!customer) {
          throw new NotFoundException('مشتری انتخاب‌شده یافت نشد');
        }

        const allocation = this.buildCreditAllocation(
          customer,
          amounts.total,
          body.remainderMethod,
          workflowStatus,
        );

        creditAmount = allocation.creditAmount;
        remainderAmount = allocation.remainderAmount;
        remainderMethod = allocation.remainderMethod;

        if (workflowStatus === 'submitted' && creditAmount > 0) {
          this.reserveCustomerCredit(customer, creditAmount);
          await customerRepository.save(customer);
        }
      } else {
        const customer = await customerRepository.findOne({
          where: { id: customerId, userId: ownerId },
          select: ['id'],
        });

        if (!customer) {
          throw new NotFoundException('مشتری انتخاب‌شده یافت نشد');
        }
      }

      const quoteRepository = manager.getRepository(SalesQuote);

      return quoteRepository.save(
        quoteRepository.create({
          ownerId,
          customerId,
          customerName,
          customerPhone: body.customerPhone
            ? String(body.customerPhone).trim()
            : null,
          quoteDate,
          description: body.description || null,
          items,
          subtotal: amounts.subtotal,
          discountType,
          discountValue: amounts.discountValue,
          discountAmount: amounts.discountAmount,
          total: amounts.total,
          settlementMethod,
          creditAmount,
          remainderAmount,
          remainderMethod,
          status,
        }),
      );
    });
  }

  async updateQuote(id: number, ownerId: string, body: any) {
    return this.quotes.manager.transaction(async (manager) => {
      const quoteRepository = manager.getRepository(SalesQuote);
      const customerRepository = manager.getRepository(Customer);

      const quote = await quoteRepository
        .createQueryBuilder('quote')
        .setLock('pessimistic_write')
        .where('quote.id = :id', { id })
        .andWhere('quote.ownerId = :ownerId', { ownerId })
        .getOne();

      if (!quote) {
        throw new NotFoundException('پیش‌فاکتور یافت نشد');
      }

      if (quote.status !== 'draft') {
        throw new BadRequestException('پیش‌فاکتور ارسال‌شده قابل ویرایش نیست');
      }

      const customerId =
        body.customerId === undefined
          ? quote.customerId
          : body.customerId
            ? String(body.customerId).trim()
            : null;

      const customerName =
        body.customerName === undefined
          ? quote.customerName
          : String(body.customerName || '').trim();

      if (!customerId || !customerName) {
        throw new BadRequestException('انتخاب مشتری الزامی است');
      }

      const items =
        body.items === undefined
          ? quote.items
          : this.normalizeQuoteItems(body.items);

      const discountType =
        body.discountType === undefined
          ? quote.discountType
          : this.normalizeDiscountType(body.discountType);

      const discountValue =
        body.discountValue === undefined
          ? quote.discountValue
          : body.discountValue;

      const settlementMethod =
        body.settlementMethod === undefined
          ? quote.settlementMethod
          : this.normalizeSettlementMethod(body.settlementMethod);

      const amounts = this.calculateQuoteAmounts(
        items,
        discountType,
        discountValue,
      );

      const requestedStatus: 'draft' | 'submitted' =
        body.status === 'submitted' ? 'submitted' : 'draft';

      const status: 'draft' | 'submitted' | 'awaiting_customer' =
        requestedStatus === 'submitted'
          ? await this.resolveSubmittedQuoteStatus(manager)
          : 'draft';

      const workflowStatus: 'draft' | 'submitted' =
        status === 'draft' ? 'draft' : 'submitted';

      let creditAmount = 0;
      let remainderAmount = 0;
      let remainderMethod: QuoteRemainderMethod | null = null;

      if (settlementMethod === 'credit') {
        const customer =
          workflowStatus === 'submitted'
            ? await this.lockOwnedCustomer(manager, ownerId, customerId)
            : await customerRepository.findOne({
                where: { id: customerId, userId: ownerId },
              });

        if (!customer) {
          throw new NotFoundException('مشتری انتخاب‌شده یافت نشد');
        }

        const allocation = this.buildCreditAllocation(
          customer,
          amounts.total,
          body.remainderMethod,
          workflowStatus,
        );

        creditAmount = allocation.creditAmount;
        remainderAmount = allocation.remainderAmount;
        remainderMethod = allocation.remainderMethod;

        if (workflowStatus === 'submitted' && creditAmount > 0) {
          this.reserveCustomerCredit(customer, creditAmount);
          await customerRepository.save(customer);
        }
      } else {
        const customer = await customerRepository.findOne({
          where: { id: customerId, userId: ownerId },
          select: ['id'],
        });

        if (!customer) {
          throw new NotFoundException('مشتری انتخاب‌شده یافت نشد');
        }
      }

      Object.assign(quote, {
        customerId,
        customerName,
        customerPhone:
          body.customerPhone === undefined
            ? quote.customerPhone
            : body.customerPhone
              ? String(body.customerPhone).trim()
              : null,
        quoteDate:
          body.quoteDate === undefined
            ? quote.quoteDate
            : this.normalizeQuoteDate(body.quoteDate, 'تاریخ پیش‌فاکتور'),
        description: body.description ?? quote.description,
        items,
        subtotal: amounts.subtotal,
        discountType,
        discountValue: amounts.discountValue,
        discountAmount: amounts.discountAmount,
        total: amounts.total,
        settlementMethod,
        creditAmount,
        remainderAmount,
        remainderMethod,
        status,
      });

      return quoteRepository.save(quote);
    });
  }

  async deleteQuote(id: number, ownerId: string) {
    const quote = await this.quotes.findOne({ where: { id, ownerId } });

    if (!quote) {
      throw new NotFoundException('پیش‌فاکتور یافت نشد');
    }

    if (quote.status !== 'draft') {
      throw new BadRequestException('پیش‌فاکتور ارسال‌شده قابل حذف نیست');
    }

    await this.quotes.remove(quote);
    return { success: true };
  }
}
