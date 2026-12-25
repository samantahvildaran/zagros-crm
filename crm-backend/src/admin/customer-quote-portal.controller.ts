import {
  BadRequestException,
  Body,
  Controller,
  Param,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { In, Repository } from 'typeorm';
import { SalesQuote } from './catalog.entities';
import { SalesShipment } from './entities/sales-shipment.entity';
import { SmsService } from '../sms/sms.service';

const CUSTOMER_DECISION_STATUSES = [
  'awaiting_customer',
  // Legacy statuses: older records were customer-actionable under these names.
  'financial_approved',
  'manager_approved',
] as const;

@Controller('customer-portal')
export class CustomerQuotePortalController {
  constructor(
    @InjectRepository(SalesQuote)
    private readonly quotes: Repository<SalesQuote>,
    @InjectRepository(SalesShipment)
    private readonly shipments: Repository<SalesShipment>,
    private readonly sms: SmsService,
    private readonly jwt: JwtService,
  ) {}

  private normalizeComparableMobile(value: unknown) {
    const raw = String(value || '')
      .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
      .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
      .replace(/\D/g, '');

    return raw.startsWith('98') ? `0${raw.slice(2)}` : raw;
  }

  private mobile(value: unknown) {
    const digits = String(value || '')
      .trim()
      .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
      .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
      .replace(/[\s()-]/g, '');

    const normalized = digits.startsWith('+98')
      ? `0${digits.slice(3)}`
      : digits.startsWith('98')
        ? `0${digits.slice(2)}`
        : digits;

    if (!/^09\d{9}$/.test(normalized)) {
      throw new BadRequestException('شماره موبایل معتبر نیست');
    }

    return normalized;
  }


  private async isCustomerPortalOtpTestMode() {
    const rows = await this.quotes.manager.query(
      `SELECT COALESCE("customerPortalOtpTestMode", false) AS "enabled"
       FROM dashboard_settings
       WHERE "singletonKey" = 'default'
       LIMIT 1`,
    );

    return Boolean(rows?.[0]?.enabled);
  }

  @Post('otp/send')
  async sendOtp(@Body() body: { mobile?: string }) {
    const mobile = this.mobile(body?.mobile);
    const testMode = await this.isCustomerPortalOtpTestMode();

    if (testMode || process.env.NODE_ENV !== 'production') {
      return {
        success: true,
        expiresIn: 180,
        testMode: true,
        testCode: '1111',
      };
    }

    await this.sms.sendOtp(mobile, 'customer_quote_portal');

    return { success: true, expiresIn: 180, testMode: false };
  }

  @Post('otp/verify')
  async verifyOtp(@Body() body: { mobile?: string; code?: string }) {
    const mobile = this.mobile(body?.mobile);
    const code = String(body?.code || '').trim();
    const testMode = await this.isCustomerPortalOtpTestMode();

    const valid =
      (testMode || process.env.NODE_ENV !== 'production') && code === '1111'
        ? true
        : await this.sms.verifyOtp(
            mobile,
            code,
            'customer_quote_portal',
          );

    if (!valid) {
      throw new UnauthorizedException('کد تایید اشتباه یا منقضی شده است');
    }

    return {
      token: await this.jwt.signAsync(
        {
          sub: mobile,
          scope: 'customer_quote_portal',
        },
        {
          secret:
            process.env.JWT_SECRET || 'customer-portal-dev-secret',
          expiresIn: '30m',
        },
      ),
    };
  }

  @Post('quotes')
  async list(@Body() body: { token?: string }) {
    return this.listForToken(String(body?.token || ''));
  }

  @Post('quotes/:id/approve')
  async approve(
    @Param('id') id: string,
    @Body() body: { token?: string },
  ) {
    return this.changeStatus(
      Number(id),
      String(body?.token || ''),
      'customer_approved',
    );
  }

  @Post('quotes/:id/reject')
  async reject(
    @Param('id') id: string,
    @Body() body: { token?: string },
  ) {
    return this.changeStatus(
      Number(id),
      String(body?.token || ''),
      'draft',
    );
  }

  private async changeStatus(
    id: number,
    token: string,
    status: 'customer_approved' | 'draft',
  ) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new BadRequestException('شناسه پیش‌فاکتور نامعتبر است');
    }

    const decoded = await this.decode(token);

    return this.quotes.manager.transaction(async (manager) => {
      const quoteRepository = manager.getRepository(SalesQuote);

      const quote = await quoteRepository
        .createQueryBuilder('quote')
        .setLock('pessimistic_write')
        .where('quote.id = :id', { id })
        .getOne();

      if (
        !quote ||
        this.normalizeComparableMobile(quote.customerPhone) !==
          this.normalizeComparableMobile(decoded.sub)
      ) {
        throw new UnauthorizedException(
          'پیش‌فاکتور برای این مشتری پیدا نشد',
        );
      }

      const shipment = await manager.getRepository(SalesShipment).findOne({
        where: { quoteId: quote.id },
        select: ['id', 'status'],
      });

      if (shipment) {
        throw new BadRequestException(
          'برای این پیش‌فاکتور بارگیری ثبت شده و مهلت تأیید یا رد مشتری پایان یافته است',
        );
      }

      if (quote.status === 'customer_approved') {
        throw new BadRequestException(
          'این نسخه از پیش‌فاکتور قبلاً توسط مشتری تأیید شده است',
        );
      }

      if (
        !CUSTOMER_DECISION_STATUSES.includes(
          quote.status as (typeof CUSTOMER_DECISION_STATUSES)[number],
        )
      ) {
        throw new BadRequestException(
          quote.status === 'submitted'
            ? 'این پیش‌فاکتور هنوز در انتظار تأیید مالی است'
            : 'این پیش‌فاکتور در حال حاضر منتظر تصمیم مشتری نیست',
        );
      }

      if (
        status === 'draft' &&
        quote.settlementMethod === 'credit' &&
        quote.customerId &&
        Number(quote.creditAmount || 0) > 0
      ) {
        // ارسال نهایی اعتبار را رزرو می‌کند؛ با رد مشتری باید رزرو آزاد شود
        // تا ارسال مجدد باعث رزرو دوباره همان مبلغ نشود.
        await manager.query(
          `UPDATE customers
           SET "creditReserved" = GREATEST(
             0,
             COALESCE("creditReserved", 0) - $1
           )
           WHERE id = $2`,
          [Number(quote.creditAmount || 0), quote.customerId],
        );
      }

      quote.status = status;
      await quoteRepository.save(quote);

      return { success: true, data: quote };
    });
  }

  private async decode(token: string) {
    try {
      const decoded: any = await this.jwt.verifyAsync(token, {
        secret:
          process.env.JWT_SECRET || 'customer-portal-dev-secret',
      });

      if (decoded?.scope !== 'customer_quote_portal') {
        throw new Error('scope');
      }

      return decoded;
    } catch {
      throw new UnauthorizedException('ورود مشتری منقضی شده است');
    }
  }

  private async listForToken(token: string) {
    const decoded = await this.decode(token);

    const mobile = this.normalizeComparableMobile(decoded.sub);

    const allQuotes = await this.quotes.find({
      order: { createdAt: 'DESC' },
    });

    const quotes = allQuotes.filter(
      (quote) =>
        this.normalizeComparableMobile(quote.customerPhone) === mobile,
    );

    const quoteIds = quotes.map((quote) => quote.id);
    const shipmentRows = quoteIds.length
      ? await this.shipments.find({
          where: { quoteId: In(quoteIds) },
          select: ['quoteId', 'status'],
        })
      : [];

    const shipmentByQuoteId = new Map(
      shipmentRows.map((shipment) => [
        Number(shipment.quoteId),
        shipment.status,
      ]),
    );

    return {
      data: quotes.map((quote) => {
        const shipmentStatus = shipmentByQuoteId.get(quote.id) || null;

        return {
          ...quote,
          customerDecisionLocked: shipmentStatus !== null,
          shipmentStatus,
        };
      }),
    };
  }
}
