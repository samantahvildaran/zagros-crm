import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MarketingSetting } from './entities/marketing-setting.entity';

const ALLOWED_KEYS = new Set(['permanent_discount', 'seasonal_calendar']);

@Injectable()
export class MarketingSettingsService {
  constructor(
    @InjectRepository(MarketingSetting)
    private readonly repo: Repository<MarketingSetting>,
  ) {}
  async get(userId: string, key: string) {
    if (!ALLOWED_KEYS.has(key))
      throw new BadRequestException('تنظیمات نامعتبر است');
    return (await this.repo.findOne({ where: { userId, key } }))?.value ?? null;
  }
  async upsert(userId: string, key: string, value: Record<string, any>) {
    if (
      !ALLOWED_KEYS.has(key) ||
      !value ||
      typeof value !== 'object' ||
      Array.isArray(value)
    )
      throw new BadRequestException('مقدار تنظیمات نامعتبر است');
    if (key === 'permanent_discount') {
      const levels =
        value.discountByLevel && typeof value.discountByLevel === 'object'
          ? value.discountByLevel
          : {};
      for (const level of ['bronze', 'silver', 'gold', 'diamond']) {
        if (
          levels[level] !== undefined &&
          (!Number.isFinite(Number(levels[level])) ||
            Number(levels[level]) < 0 ||
            Number(levels[level]) > 100)
        ) {
          throw new BadRequestException('درصد تخفیف باید بین ۰ تا ۱۰۰ باشد');
        }
      }
    }
    const row = await this.repo.findOne({ where: { userId, key } });
    if (row) {
      row.value = value;
      return this.repo.save(row);
    }
    return this.repo.save(this.repo.create({ userId, key, value }));
  }
}
