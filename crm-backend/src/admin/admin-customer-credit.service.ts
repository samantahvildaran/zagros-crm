import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository } from 'typeorm';
import { Customer } from '../customers/entities/customer.entity';

type ListCustomerCreditsOptions = {
  q?: string;
  ownerId?: string;
  page?: number;
  limit?: number;
};

@Injectable()
export class AdminCustomerCreditService {
  constructor(
    @InjectRepository(Customer)
    private readonly customers: Repository<Customer>,
  ) {}

  private money(value: unknown) {
    const parsed = Number(value ?? 0);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  private serialize(customer: Customer) {
    const owner = customer.user as any;
    const creditLimit = this.money(customer.creditLimit);
    const creditReserved = this.money(customer.creditReserved);
    const creditUsed = this.money(customer.creditUsed);
    const creditAvailable = Math.max(
      0,
      creditLimit - creditReserved - creditUsed,
    );

    return {
      id: customer.id,
      ownerId: customer.userId,
      fullName:
        `${customer.firstName || ''} ${customer.lastName || ''}`
          .replace(/\s+/g, ' ')
          .trim() || 'بدون نام',
      mobile: customer.phone || '',
      email: customer.email || '',
      province: customer.province || '',
      city: customer.city || '',
      memberCode: customer.memberCode || null,
      isActive: customer.isActive,
      creditLimit,
      creditReserved,
      creditUsed,
      creditAvailable,
      creditCommitted: creditReserved + creditUsed,
      owner: owner
        ? {
            id: owner.id,
            name:
              `${owner.firstName || ''} ${owner.familyName || ''}`
                .replace(/\s+/g, ' ')
                .trim() ||
              owner.companyName ||
              owner.businessName ||
              owner.mobile ||
              'بدون نام',
            companyName: owner.companyName || owner.businessName || '',
            mobile: owner.mobile || '',
            email: owner.email || '',
          }
        : null,
      createdAt: customer.createdAt,
      updatedAt: customer.updatedAt,
    };
  }

  async list(options: ListCustomerCreditsOptions = {}) {
    const page = Math.max(1, Number(options.page || 1));
    const limit = Math.min(100, Math.max(1, Number(options.limit || 25)));
    const q = String(options.q || '').trim();
    const ownerId = String(options.ownerId || '').trim();

    const query = this.customers
      .createQueryBuilder('customer')
      .leftJoinAndSelect('customer.user', 'owner');

    if (ownerId) {
      query.andWhere('customer.userId = :ownerId', { ownerId });
    }

    if (q) {
      query.andWhere(
        new Brackets((qb) => {
          qb.where(
            `CONCAT(
              COALESCE(customer.firstName, ''),
              ' ',
              COALESCE(customer.lastName, '')
            ) ILIKE :q`,
            { q: `%${q}%` },
          )
            .orWhere('customer.phone ILIKE :q', { q: `%${q}%` })
            .orWhere('customer.email ILIKE :q', { q: `%${q}%` })
            .orWhere(
              `CONCAT(
                COALESCE(owner.firstName, ''),
                ' ',
                COALESCE(owner.familyName, '')
              ) ILIKE :q`,
              { q: `%${q}%` },
            )
            .orWhere('owner.companyName ILIKE :q', {
              q: `%${q}%`,
            })
            .orWhere('owner.businessName ILIKE :q', {
              q: `%${q}%`,
            })
            .orWhere('owner.mobile ILIKE :q', { q: `%${q}%` });
        }),
      );
    }

    const [rows, total] = await query
      .orderBy('customer.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return {
      success: true,
      data: rows.map((row) => this.serialize(row)),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    };
  }

  async get(id: string) {
    const customer = await this.customers.findOne({
      where: { id },
      relations: { user: true },
    });

    if (!customer) {
      throw new NotFoundException('مشتری یافت نشد');
    }

    return {
      success: true,
      data: this.serialize(customer),
    };
  }

  async updateLimit(id: string, rawLimit: number) {
    const creditLimit = Number(rawLimit);

    if (!Number.isFinite(creditLimit) || creditLimit < 0) {
      throw new BadRequestException('سقف اعتبار نامعتبر است');
    }

    return this.customers.manager.transaction(async (manager) => {
      const repository = manager.getRepository(Customer);

      // Lock only the customers row.
      // PostgreSQL rejects FOR UPDATE when it is applied to the nullable
      // side of the LEFT JOIN used for the owner relation.
      const customer = await repository
        .createQueryBuilder('customer')
        .setLock('pessimistic_write')
        .where('customer.id = :id', { id })
        .getOne();

      if (!customer) {
        throw new NotFoundException('مشتری یافت نشد');
      }

      const creditReserved = this.money(customer.creditReserved);
      const creditUsed = this.money(customer.creditUsed);
      const minimumLimit = creditReserved + creditUsed;

      if (creditLimit < minimumLimit) {
        throw new BadRequestException(
          'سقف اعتبار نمی‌تواند کمتر از مجموع اعتبار رزروشده و مصرف‌شده باشد',
        );
      }

      customer.creditLimit = creditLimit;
      await repository.save(customer);

      const saved = await repository.findOne({
        where: { id },
        relations: { user: true },
      });

      if (!saved) {
        throw new NotFoundException('مشتری یافت نشد');
      }

      return {
        success: true,
        message: 'سقف اعتبار مشتری با موفقیت به‌روزرسانی شد',
        data: this.serialize(saved),
      };
    });
  }
}
