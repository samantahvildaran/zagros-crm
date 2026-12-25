import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SalesTarget } from './entities/sales-target.entity';

@Injectable()
export class SalesTargetsService {
  constructor(
    @InjectRepository(SalesTarget)
    private readonly targets: Repository<SalesTarget>,
  ) {}

  private page(value: unknown) {
    const page = Number(value || 1);
    return Number.isInteger(page) && page > 0 ? page : 1;
  }

  private limit(value: unknown) {
    const limit = Number(value || 20);

    if (!Number.isInteger(limit) || limit <= 0) return 20;

    return Math.min(limit, 20);
  }

  private teamName(value: unknown) {
    const name = String(value || '')
      .replace(/\s+/g, ' ')
      .trim();

    if (!name) {
      throw new BadRequestException('نام تیم الزامی است');
    }

    if (name.length > 150) {
      throw new BadRequestException(
        'نام تیم نمی‌تواند بیشتر از ۱۵۰ کاراکتر باشد',
      );
    }

    return name;
  }

  private targetAmount(value: unknown) {
    const amount = Number(value);

    if (!Number.isFinite(amount) || amount <= 0) {
      throw new BadRequestException('تارگت فروش باید عددی و بیشتر از صفر باشد');
    }

    if (amount > 999_999_999_999_999) {
      throw new BadRequestException('مبلغ تارگت فروش بیشتر از حد مجاز است');
    }

    return Math.round(amount);
  }

  private deadline(value: unknown) {
    const normalized = String(value || '').trim();

    if (!/^\d{4}-\d{2}-\d{2}$/.test(normalized)) {
      throw new BadRequestException('تاریخ پایان تارگت معتبر نیست');
    }

    const parsed = new Date(`${normalized}T00:00:00Z`);

    if (Number.isNaN(parsed.getTime())) {
      throw new BadRequestException('تاریخ پایان تارگت معتبر نیست');
    }

    const [year, month, day] = normalized.split('-').map(Number);

    if (
      parsed.getUTCFullYear() !== year ||
      parsed.getUTCMonth() + 1 !== month ||
      parsed.getUTCDate() !== day
    ) {
      throw new BadRequestException('تاریخ پایان تارگت معتبر نیست');
    }

    return normalized;
  }

  async list(
    filters: {
      q?: string;
      page?: number;
      limit?: number;
    } = {},
  ) {
    const page = this.page(filters.page);
    const limit = this.limit(filters.limit);
    const q = String(filters.q || '').trim();

    const qb = this.targets.createQueryBuilder('target');

    if (q) {
      qb.andWhere('target.teamName ILIKE :q', { q: `%${q}%` });
    }

    qb.orderBy('target.deadline', 'ASC')
      .addOrderBy('target.updatedAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    const [data, total] = await qb.getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      hasMore: page * limit < total,
    };
  }

  async create(body: any) {
    return this.targets.save(
      this.targets.create({
        teamName: this.teamName(body.teamName),
        targetAmount: this.targetAmount(body.targetAmount),
        deadline: this.deadline(body.deadline),
      }),
    );
  }

  async update(id: number, body: any) {
    const row = await this.targets.findOne({ where: { id } });

    if (!row) {
      throw new NotFoundException('تارگت فروش یافت نشد');
    }

    if (body.teamName !== undefined) {
      row.teamName = this.teamName(body.teamName);
    }

    if (body.targetAmount !== undefined) {
      row.targetAmount = this.targetAmount(body.targetAmount);
    }

    if (body.deadline !== undefined) {
      row.deadline = this.deadline(body.deadline);
    }

    return this.targets.save(row);
  }

  async remove(id: number) {
    const result = await this.targets.delete(id);

    if (!result.affected) {
      throw new NotFoundException('تارگت فروش یافت نشد');
    }

    return { success: true };
  }
}
