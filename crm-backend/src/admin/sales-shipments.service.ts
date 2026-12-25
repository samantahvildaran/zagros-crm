import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CatalogInventory, SalesQuote } from './catalog.entities';
import {
  SalesShipment,
  SalesShipmentAnnouncement,
  SalesShipmentStatus,
  SalesShipmentWeightUnit,
} from './entities/sales-shipment.entity';
import { User } from '../users/entities/user.entity';
import { ShippingCompany } from '../definitions/entities/shipping-company.entity';
import { SmsService } from '../sms/sms.service';

type SaveMode = 'draft' | 'announce' | 'finalize';

const SHIPMENT_ELIGIBLE_QUOTE_STATUSES = [
  'financial_approved',
  'manager_approved',
  'awaiting_customer',
  'customer_approved',
] as const;

@Injectable()
export class SalesShipmentsService {
  constructor(
    @InjectRepository(SalesShipment)
    private readonly shipments: Repository<SalesShipment>,
    @InjectRepository(SalesQuote)
    private readonly quotes: Repository<SalesQuote>,
    @InjectRepository(CatalogInventory)
    private readonly inventory: Repository<CatalogInventory>,
    @InjectRepository(User)
    private readonly users: Repository<User>,
    @InjectRepository(ShippingCompany)
    private readonly shippingCompanies: Repository<ShippingCompany>,
    private readonly smsService: SmsService,
  ) {}

  private positiveId(value: unknown, label: string) {
    const parsed = Number(value);
    if (!Number.isInteger(parsed) || parsed <= 0) {
      throw new BadRequestException(`${label} نامعتبر است`);
    }
    return parsed;
  }

  private page(value: unknown) {
    const parsed = Number(value || 1);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
  }

  private text(value: unknown, maxLength: number) {
    const normalized = String(value ?? '')
      .replace(/\s+/g, ' ')
      .trim();

    if (normalized.length > maxLength) {
      throw new BadRequestException(
        `مقدار واردشده نباید بیشتر از ${maxLength} کاراکتر باشد`,
      );
    }

    return normalized || null;
  }

  private money(value: unknown, fallback = 0) {
    if (value === undefined || value === null || value === '') return fallback;
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed < 0) {
      throw new BadRequestException('مبلغ کرایه معتبر نیست');
    }
    return Math.round(parsed);
  }

  private shipmentWeight(value: unknown, fallback: number | null) {
    if (value === undefined || value === null || value === '') return fallback;

    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      throw new BadRequestException('وزن بار باید بیشتر از صفر باشد');
    }

    return Math.round(parsed * 1000) / 1000;
  }

  private weightUnit(
    value: unknown,
    fallback: SalesShipmentWeightUnit = 'ton',
  ): SalesShipmentWeightUnit {
    const normalized = String(
      value || fallback,
    ).trim() as SalesShipmentWeightUnit;

    if (!['kg', 'ton'].includes(normalized)) {
      throw new BadRequestException('واحد وزن معتبر نیست');
    }

    return normalized;
  }

  private mode(value: unknown): SaveMode {
    const normalized = String(value || 'draft').trim() as SaveMode;

    if (!['draft', 'announce', 'finalize'].includes(normalized)) {
      throw new BadRequestException('نوع عملیات بارگیری نامعتبر است');
    }

    return normalized;
  }

  private shipmentOutput(row: SalesShipment | null) {
    if (!row) return null;

    return {
      ...row,
      id: Number(row.id),
      quoteId: Number(row.quoteId),
      weight:
        row.weight === null || row.weight === undefined
          ? null
          : Number(row.weight),
      freightAmount: Number(row.freightAmount || 0),
      announcements: Array.isArray(row.announcements) ? row.announcements : [],
    };
  }

  async list(filters: {
    q?: string;
    ownerId?: string;
    status?: string;
    dateFrom?: string;
    dateTo?: string;
    page?: number;
  }) {
    const page = this.page(filters.page);
    const limit = 20;
    const q = String(filters.q || '')
      .trim()
      .toLowerCase();
    const ownerId = String(filters.ownerId || '').trim();
    const status = String(filters.status || '').trim();
    const dateFrom = String(filters.dateFrom || '').trim();
    const dateTo = String(filters.dateTo || '').trim();

    const qb = this.quotes
      .createQueryBuilder('quote')
      .leftJoin(User, 'owner', 'owner.id::text = quote.ownerId')
      .leftJoin(SalesShipment, 'shipment', 'shipment.quoteId = quote.id')
      .select('quote')
      .addSelect('owner.firstName', 'owner_first_name')
      .addSelect('owner.familyName', 'owner_family_name')
      .addSelect('owner.username', 'owner_username')
      .addSelect('owner.mobile', 'owner_mobile')
      .addSelect('shipment.id', 'shipment_id')
      .addSelect('shipment.status', 'shipment_status')
      .addSelect('shipment.destination', 'shipment_destination')
      .addSelect('shipment.vehicleType', 'shipment_vehicle_type')
      .addSelect('shipment.weight', 'shipment_weight')
      .addSelect('shipment.weightUnit', 'shipment_weight_unit')
      .addSelect('shipment.freightAmount', 'shipment_freight_amount')
      .addSelect('shipment.shippingCompanyId', 'shipment_shipping_company_id')
      .addSelect(
        'shipment.shippingCompanyName',
        'shipment_shipping_company_name',
      )
      .addSelect('shipment.announcements', 'shipment_announcements')
      .addSelect('shipment.adminComment', 'shipment_admin_comment')
      .addSelect('shipment.smsSent', 'shipment_sms_sent')
      .addSelect('shipment.smsMeta', 'shipment_sms_meta')
      .addSelect('shipment.finalizedAt', 'shipment_finalized_at')
      .addSelect('shipment.createdAt', 'shipment_created_at')
      .addSelect('shipment.updatedAt', 'shipment_updated_at')
      .where('quote.status IN (:...shipmentEligibleStatuses)', {
        shipmentEligibleStatuses: [...SHIPMENT_ELIGIBLE_QUOTE_STATUSES],
      });

    if (q) {
      qb.andWhere(
        `(
          CAST(quote.id AS TEXT) LIKE :qRaw
          OR LOWER(COALESCE(quote.customerName, '')) LIKE :q
          OR LOWER(COALESCE(owner.firstName, '')) LIKE :q
          OR LOWER(COALESCE(owner.familyName, '')) LIKE :q
          OR LOWER(COALESCE(owner.username, '')) LIKE :q
        )`,
        { q: `%${q}%`, qRaw: `%${q}%` },
      );
    }

    if (ownerId) {
      qb.andWhere('quote.ownerId = :ownerId', { ownerId });
    }

    if (dateFrom) {
      qb.andWhere('quote.quoteDate >= :dateFrom', { dateFrom });
    }

    if (dateTo) {
      qb.andWhere('quote.quoteDate <= :dateTo', { dateTo });
    }

    if (status === 'registered') {
      qb.andWhere('shipment.id IS NOT NULL');
    } else if (status === 'ready') {
      qb.andWhere('shipment.id IS NULL');
    } else if (['draft', 'announced', 'finalized'].includes(status)) {
      qb.andWhere('shipment.status = :shipmentStatus', {
        shipmentStatus: status,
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

      const shipmentId = Number(raw.shipment_id || 0);
      const shipment = shipmentId
        ? {
            id: shipmentId,
            quoteId: quote.id,
            destination: raw.shipment_destination || null,
            vehicleType: raw.shipment_vehicle_type || null,
            weight:
              raw.shipment_weight === null || raw.shipment_weight === undefined
                ? null
                : Number(raw.shipment_weight),
            weightUnit: raw.shipment_weight_unit || 'ton',
            freightAmount: Number(raw.shipment_freight_amount || 0),
            shippingCompanyId: raw.shipment_shipping_company_id || null,
            shippingCompanyName: raw.shipment_shipping_company_name || null,
            announcements: Array.isArray(raw.shipment_announcements)
              ? raw.shipment_announcements
              : [],
            adminComment: raw.shipment_admin_comment || null,
            status: raw.shipment_status as SalesShipmentStatus,
            smsSent: Boolean(raw.shipment_sms_sent),
            smsMeta: raw.shipment_sms_meta || null,
            finalizedAt: raw.shipment_finalized_at || null,
            createdAt: raw.shipment_created_at || null,
            updatedAt: raw.shipment_updated_at || null,
          }
        : null;

      return {
        id: quote.id,
        ownerId: quote.ownerId,
        ownerName,
        customerId: quote.customerId,
        customerName: quote.customerName,
        customerPhone: quote.customerPhone,
        quoteDate: quote.quoteDate,
        meterage: Array.isArray(quote.items)
          ? quote.items.reduce(
              (sum, item) => sum + Number(item?.quantity || 0),
              0,
            )
          : 0,
        total: Number(quote.total || 0),
        shipment,
      };
    });

    const managerRows = await this.quotes
      .createQueryBuilder('quote')
      .leftJoin(User, 'owner', 'owner.id::text = quote.ownerId')
      .select('quote.ownerId', 'id')
      .addSelect('owner.firstName', 'firstName')
      .addSelect('owner.familyName', 'familyName')
      .addSelect('owner.username', 'username')
      .addSelect('owner.mobile', 'mobile')
      .where('quote.status IN (:...shipmentEligibleStatuses)', {
        shipmentEligibleStatuses: [...SHIPMENT_ELIGIBLE_QUOTE_STATUSES],
      })
      .groupBy('quote.ownerId')
      .addGroupBy('owner.firstName')
      .addGroupBy('owner.familyName')
      .addGroupBy('owner.username')
      .addGroupBy('owner.mobile')
      .orderBy('owner.firstName', 'ASC')
      .getRawMany();

    const managers = managerRows.map((row: any) => ({
      id: String(row.id || ''),
      name:
        `${row.firstName || ''} ${row.familyName || ''}`
          .replace(/\s+/g, ' ')
          .trim() || String(row.username || row.mobile || row.id || 'بدون نام'),
    }));

    const shippingCompanies = await this.shippingCompanies.find({
      where: { isActive: true },
      order: { sortOrder: 'ASC', name: 'ASC' },
    });

    return {
      data,
      total,
      page,
      limit,
      managers,
      shippingCompanies,
    };
  }

  private async normalizeAnnouncements(
    raw: unknown,
    existing: SalesShipmentAnnouncement[],
    markAnnounced: boolean,
  ): Promise<SalesShipmentAnnouncement[]> {
    if (raw === undefined) return existing;

    if (!Array.isArray(raw)) {
      throw new BadRequestException(
        'شرکت‌های باربری باید به صورت فهرست ارسال شوند',
      );
    }

    const requested = Array.from(
      new Map(
        raw
          .map((item: any) => ({
            companyId: String(item?.companyId || '').trim(),
            comment: String(item?.comment || '')
              .trim()
              .slice(0, 1000),
          }))
          .filter((item) => item.companyId)
          .map((item) => [item.companyId, item]),
      ).values(),
    );

    if (!requested.length) return [];

    const companies = await this.shippingCompanies.find({
      where: {
        id: In(requested.map((item) => item.companyId)),
        isActive: true,
      },
    });

    if (companies.length !== requested.length) {
      throw new BadRequestException(
        'یک یا چند شرکت باربری انتخاب‌شده معتبر یا فعال نیستند',
      );
    }

    const byId = new Map(companies.map((company) => [company.id, company]));
    const existingById = new Map(
      existing.map((item) => [item.companyId, item]),
    );
    const now = new Date().toISOString();

    return requested.map((item) => {
      const company = byId.get(item.companyId)!;
      const old = existingById.get(item.companyId);

      return {
        companyId: company.id,
        companyName: company.name,
        phone: company.phone || null,
        responsiblePerson: company.responsiblePerson || null,
        comment: item.comment,
        announcedAt: old?.announcedAt || (markAnnounced ? now : null),
      };
    });
  }

  async save(body: any) {
    const quoteId = this.positiveId(body?.quoteId, 'پیش‌فاکتور');
    const mode = this.mode(body?.mode);
    const ownerId = String(body?.ownerId || '').trim();

    const quote = await this.quotes.findOne({
      where: ownerId
        ? {
            id: quoteId,
            ownerId,
            status: In([...SHIPMENT_ELIGIBLE_QUOTE_STATUSES]),
          }
        : {
            id: quoteId,
            status: In([...SHIPMENT_ELIGIBLE_QUOTE_STATUSES]),
          },
    });

    if (!quote) {
      throw new NotFoundException('پیش‌فاکتور نهایی و آماده بارگیری یافت نشد');
    }

    let row = await this.shipments.findOne({ where: { quoteId } });

    if (row?.status === 'finalized') {
      throw new BadRequestException('این بارگیری قبلاً نهایی و ارسال شده است');
    }

    const currentAnnouncements = Array.isArray(row?.announcements)
      ? row.announcements
      : [];

    const destination =
      body?.destination === undefined
        ? row?.destination || null
        : this.text(body.destination, 250);

    const vehicleType =
      body?.vehicleType === undefined
        ? row?.vehicleType || null
        : this.text(body.vehicleType, 100);

    const weight = this.shipmentWeight(body?.weight, row?.weight ?? null);
    const weightUnit = this.weightUnit(
      body?.weightUnit,
      row?.weightUnit || 'ton',
    );
    const freightAmount = this.money(
      body?.freightAmount,
      Number(row?.freightAmount || 0),
    );

    const adminComment =
      body?.adminComment === undefined
        ? row?.adminComment || null
        : this.text(body.adminComment, 2000);

    const announcements = await this.normalizeAnnouncements(
      body?.announcements,
      currentAnnouncements,
      mode === 'announce' || mode === 'finalize',
    );

    const shippingCompanyId =
      body?.shippingCompanyId === undefined
        ? row?.shippingCompanyId || null
        : String(body.shippingCompanyId || '').trim() || null;

    let shippingCompanyName = row?.shippingCompanyName || null;

    if (shippingCompanyId) {
      const company = await this.shippingCompanies.findOne({
        where: { id: shippingCompanyId, isActive: true },
      });

      if (!company) {
        throw new BadRequestException('شرکت باربری نهایی معتبر نیست');
      }

      shippingCompanyName = company.name;
    } else {
      shippingCompanyName = null;
    }

    if (mode === 'announce' || mode === 'finalize') {
      if (!destination) throw new BadRequestException('مقصد بار الزامی است');
      if (!vehicleType) throw new BadRequestException('نوع ماشین الزامی است');
      if (!weight || weight <= 0) {
        throw new BadRequestException('وزن بار الزامی است');
      }
      if (!announcements.length) {
        throw new BadRequestException(
          'حداقل یک شرکت باربری را برای اعلام بار انتخاب کنید',
        );
      }
    }

    if (mode === 'finalize') {
      if (!shippingCompanyId) {
        throw new BadRequestException('شرکت باربری نهایی را انتخاب کنید');
      }

      if (freightAmount <= 0) {
        throw new BadRequestException('کرایه نهایی باید بیشتر از صفر باشد');
      }

      if (
        !announcements.some(
          (announcement) => announcement.companyId === shippingCompanyId,
        )
      ) {
        throw new BadRequestException(
          'شرکت باربری نهایی باید قبلاً در لیست اعلام بار انتخاب شده باشد',
        );
      }

      // A finalized loading slip is the point at which goods leave stock.
      // Validate and reserve all lines before changing any row so a failed
      // finalization never leaves a partially deducted inventory.
      await this.deductQuoteInventory(quote);
    }

    const nextStatus: SalesShipmentStatus =
      mode === 'finalize'
        ? 'finalized'
        : mode === 'announce'
          ? 'announced'
          : row?.status || 'draft';

    row =
      row ||
      this.shipments.create({
        quoteId,
        ownerId: quote.ownerId,
        customerId: quote.customerId,
        customerName: quote.customerName,
        customerPhone: quote.customerPhone,
        weightUnit: 'ton',
        freightAmount: 0,
        announcements: [],
        status: 'draft',
        smsSent: false,
        smsMeta: null,
        finalizedAt: null,
      });

    Object.assign(row, {
      ownerId: quote.ownerId,
      customerId: quote.customerId,
      customerName: quote.customerName,
      customerPhone: quote.customerPhone,
      destination,
      vehicleType,
      weight,
      weightUnit,
      freightAmount,
      shippingCompanyId,
      shippingCompanyName,
      announcements,
      adminComment,
      status: nextStatus,
      finalizedAt: mode === 'finalize' ? new Date() : row.finalizedAt,
    });

    row = await this.shipments.save(row);

    let sms: Record<string, unknown> | null = null;

    if (mode === 'finalize') {
      if (!quote.customerPhone) {
        sms = {
          success: false,
          skipped: true,
          reason: 'customer_phone_missing',
          message: 'برای مشتری شماره موبایل ثبت نشده است',
        };
      } else {
        try {
          const result = await this.smsService.send({
            mobile: quote.customerPhone,
            message: `مشتری گرامی ${quote.customerName}، بار مربوط به پیش‌فاکتور شماره ${quote.id} ارسال شد. مقصد: ${destination}. باربری: ${shippingCompanyName}.`,
          });

          sms = {
            success: Boolean(result.success),
            provider: result.provider,
            messageId: result.messageId,
            skipped: Boolean(result.skipped),
            skipReason: result.skipReason || null,
            error: result.error || null,
          };
        } catch (error: any) {
          sms = {
            success: false,
            skipped: false,
            error: error?.message || 'ارسال پیامک انجام نشد',
          };
        }
      }

      row.smsSent = Boolean(sms?.success);
      row.smsMeta = sms;
      row = await this.shipments.save(row);
    }

    return {
      success: true,
      data: this.shipmentOutput(row),
      sms,
    };
  }

  private async deductQuoteInventory(quote: SalesQuote) {
    const items = Array.isArray(quote.items) ? quote.items : [];
    if (!items.length) return;

    await this.inventory.manager.transaction(async (manager) => {
      const deductions: Array<{ id: number; quantity: number; name: string }> =
        [];

      for (const item of items) {
        const productId = Number(item.productId);
        const quantity = Number(item.quantity);
        if (
          !Number.isInteger(productId) ||
          !Number.isFinite(quantity) ||
          quantity <= 0
        ) {
          throw new BadRequestException(
            `مقدار کالای «${item.name || productId}» معتبر نیست`,
          );
        }

        const rows = await manager.query(
          `SELECT id, quantity, "stockUnit"
             FROM catalog_inventory
            WHERE "productId" = $1 AND quantity > 0
            ORDER BY id
            FOR UPDATE`,
          [productId],
        );
        // Inventory is currently maintained as a numeric quantity per product.
        // A quote's sales unit can differ from the warehouse display unit
        // (for example carton vs kg), so do not reject a valid stock row only
        // because its presentation unit differs.
        const matching = rows;
        const available = matching.reduce(
          (sum: number, row: any) => sum + Number(row.quantity || 0),
          0,
        );
        if (available < quantity) {
          throw new BadRequestException(
            `موجودی کالای «${item.name || productId}» برای نهایی‌سازی فیش کافی نیست`,
          );
        }

        let remaining = quantity;
        for (const row of matching) {
          if (remaining <= 0) break;
          const take = Math.min(remaining, Number(row.quantity));
          deductions.push({
            id: Number(row.id),
            quantity: take,
            name: String(item.name || productId),
          });
          remaining -= take;
        }
      }

      for (const deduction of deductions) {
        await manager.query(
          `UPDATE catalog_inventory
              SET quantity = quantity - $1, "updatedAt" = NOW()
            WHERE id = $2`,
          [deduction.quantity, deduction.id],
        );
      }
    });
  }
}
