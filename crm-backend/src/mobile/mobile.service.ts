import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CustomersService } from '../customers/customers.service';
import { Customer } from '../customers/entities/customer.entity';
import { CreateCallLogDto, QuickCustomerDto } from './dto/mobile.dto';
import { MobileCallLog } from './entities/mobile-call-log.entity';

@Injectable()
export class MobileService {
  constructor(
    @InjectRepository(MobileCallLog) private readonly logs: Repository<MobileCallLog>,
    @InjectRepository(Customer) private readonly customers: Repository<Customer>,
    private readonly customersService: CustomersService,
  ) {}

  private phone(value: unknown): string {
    let phone = String(value ?? '').trim().replace(/[^\d+]/g, '');
    if (phone.startsWith('+98')) phone = `0${phone.slice(3)}`;
    if (phone.startsWith('0098')) phone = `0${phone.slice(4)}`;
    phone = phone.replace(/\D/g, '');
    if (phone.length < 5 || phone.length > 15) {
      throw new BadRequestException('شماره تماس معتبر نیست');
    }
    return phone;
  }

  async quickCustomer(userId: string, dto: QuickCustomerDto) {
    const phone = this.phone(dto.phoneNumber);
    if (!/^09\d{9}$/.test(phone)) {
      throw new BadRequestException('شماره مشتری باید موبایل ۱۱ رقمی و با 09 باشد');
    }
    const existing = await this.customers.findOne({ where: { phone } });
    if (existing) {
      if (existing.userId !== userId) {
        throw new BadRequestException('این شماره قبلاً برای کارشناس دیگری ثبت شده است');
      }
      return { success: true, created: false, message: 'مشتری قبلاً در پنل ثبت شده است', data: existing };
    }
    const result = await this.customersService.createCustomer(userId, {
      fullName: `${dto.firstName.trim()} ${(dto.lastName || '').trim()}`.trim(),
      phone,
      businessName: dto.businessName,
      purchasePowerAmount: dto.purchasePercent,
      metadata: { callComment: dto.comment, purchasePercent: dto.purchasePercent },
    });
    return { ...result, created: true };
  }

  async createCallLog(userId: string, dto: CreateCallLogDto) {
    if (dto.deviceCallId) {
      const duplicate = await this.logs.findOne({
        where: { userId, deviceCallId: dto.deviceCallId },
        relations: { customer: true },
      });
      if (duplicate) return { success: true, created: false, data: this.serialize(duplicate) };
    }

    const phoneNumber = this.phone(dto.phoneNumber);
    const customer = dto.customerId
      ? await this.customers.findOne({ where: { id: dto.customerId, userId } as any })
      : await this.customers.findOne({ where: { userId, phone: phoneNumber } as any });
    if (dto.customerId && !customer) {
      throw new NotFoundException('مشتری متعلق به این کاربر یافت نشد');
    }

    const startedAt = new Date(dto.startedAt);
    const endedAt = dto.endedAt ? new Date(dto.endedAt) : null;
    if (endedAt && endedAt < startedAt) {
      throw new BadRequestException('زمان پایان نمی‌تواند قبل از شروع تماس باشد');
    }
    const durationSeconds = dto.durationSeconds ??
      (endedAt ? Math.max(0, Math.round((endedAt.getTime() - startedAt.getTime()) / 1000)) : 0);

    const saved = await this.logs.save(this.logs.create({
      userId,
      customerId: customer?.id ?? null,
      customer,
      phoneNumber,
      direction: dto.direction,
      status: dto.status,
      startedAt,
      endedAt,
      durationSeconds,
      deviceCallId: dto.deviceCallId?.trim() || null,
      simSlot: dto.simSlot ?? null,
      phoneAccountId: dto.phoneAccountId?.trim() || null,
      note: dto.note?.trim() || null,
      source: 'android',
      metadata: dto.metadata ?? null,
    }));
    return { success: true, created: true, data: this.serialize(saved) };
  }

  async listCallLogs(userId: string, query: Record<string, string | undefined>) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(query.limit) || 25));
    const qb = this.logs.createQueryBuilder('log')
      .leftJoinAndSelect('log.customer', 'customer')
      .where('log.userId = :userId', { userId });
    if (query.direction) qb.andWhere('log.direction = :direction', { direction: query.direction });
    if (query.status) qb.andWhere('log.status = :status', { status: query.status });
    if (query.customerId) qb.andWhere('log.customerId = :customerId', { customerId: query.customerId });
    if (query.phoneNumber) qb.andWhere('log.phoneNumber LIKE :phone', { phone: `%${this.phone(query.phoneNumber)}%` });
    if (query.from) qb.andWhere('log.startedAt >= :from', { from: query.from });
    if (query.to) qb.andWhere('log.startedAt <= :to', { to: query.to });
    qb.orderBy('log.startedAt', 'DESC').skip((page - 1) * limit).take(limit);
    const [rows, total] = await qb.getManyAndCount();
    const phones = [...new Set(rows.filter((row) => !row.customer).map((row) => this.phone(row.phoneNumber)))];
    const matched = phones.length
      ? await this.customers.find({ where: { userId, phone: In(phones) } as any })
      : [];
    const byPhone = new Map(matched.map((customer) => [customer.phone, customer]));
    return {
      success: true,
      data: rows.map((row) => this.serialize(row, row.customer ?? byPhone.get(this.phone(row.phoneNumber)) ?? null)),
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }

  async callLogStats(userId: string) {
    const [total, missed, unanswered, answered] = await Promise.all([
      this.logs.count({ where: { userId } as any }),
      this.logs.count({ where: { userId, status: 'missed' } as any }),
      this.logs.count({ where: [{ userId, status: 'rejected' }, { userId, status: 'busy' }, { userId, status: 'failed' }, { userId, status: 'canceled' }] as any }),
      this.logs.count({ where: { userId, status: 'answered' } as any }),
    ]);
    return { success: true, data: { total, missed, unanswered, answered } };
  }

  private serialize(log: MobileCallLog, resolvedCustomer?: Customer | null) {
    const { user, customer: relatedCustomer, ...safe } = log;
    const customer = resolvedCustomer === undefined ? relatedCustomer : resolvedCustomer;
    return {
      ...safe,
      // Backfill the relation in the response for historic logs that were
      // recorded before this phone number was attached to a customer.
      customerId: customer?.id ?? safe.customerId ?? null,
      customer: customer ? {
        id: customer.id,
        firstName: customer.firstName,
        lastName: customer.lastName,
        fullName: `${customer.firstName || ''} ${customer.lastName || ''}`.trim(),
        phoneNumber: customer.phone,
      } : null,
    };
  }
}
