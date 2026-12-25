import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual, MoreThanOrEqual } from 'typeorm';

import { LoyaltyTier } from './entities/loyalty-tier.entity';
import { LoyaltyTierReward } from './entities/loyalty-tier-reward.entity';
import { LoyaltySettings } from './entities/loyalty-settings.entity';
import { Customer } from '../customers/entities/customer.entity';

import { CreateLoyaltyTierDto } from './dto/create-loyalty-tier.dto';
import { UpdateLoyaltyTierDto } from './dto/update-loyalty-tier.dto';
import {
  PreviewPointRateDto,
  TogglePointRateDto,
  UpdatePointRateDto,
} from './dto/point-rate.dto';

@Injectable()
export class LoyaltyService {
  constructor(
    @InjectRepository(LoyaltyTier)
    private readonly loyaltyTierRepository: Repository<LoyaltyTier>,

    @InjectRepository(LoyaltyTierReward)
    private readonly loyaltyTierRewardRepository: Repository<LoyaltyTierReward>,

    @InjectRepository(LoyaltySettings)
    private readonly loyaltySettingsRepository: Repository<LoyaltySettings>,

    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
  ) {}

  private calculateMoneyValue(
    points: number,
    pointsUnit: number,
    amountPerUnit: number,
  ): number {
    const safePoints = Math.max(0, Math.floor(Number(points || 0)));
    const safeUnit = Math.max(1, Math.floor(Number(pointsUnit || 1)));
    const safeAmount = Math.max(0, Number(amountPerUnit || 0));

    return Math.floor(safePoints / safeUnit) * safeAmount;
  }

  private async getOrCreateSettings(userId: string): Promise<LoyaltySettings> {
    const existing = await this.loyaltySettingsRepository.findOne({
      where: { userId },
    });

    if (existing) {
      return existing;
    }

    const created = this.loyaltySettingsRepository.create({
      userId,
      user: { id: userId },
      pointValue: 0,
      pointsUnit: 1,
      amountPerUnit: 0,
      currency: 'IRT',
      isActive: true,
      earningEnabled: true,
      redeemEnabled: true,
      deletedAt: null,
      metadata: null,
    });

    return this.loyaltySettingsRepository.save(created);
  }

  private async getPointStats(userId: string) {
    const raw = await this.customerRepository
      .createQueryBuilder('customer')
      .select('COUNT(customer.id)', 'clubMembersCount')
      .addSelect('COALESCE(SUM(customer.usablePoints), 0)', 'totalUsablePoints')
      .where('customer.userId = :userId', { userId })
      .andWhere('customer.isMember = :isMember', { isMember: true })
      .getRawOne();

    return {
      clubMembersCount: Number(raw?.clubMembersCount || 0),
      totalUsablePoints: Number(raw?.totalUsablePoints || 0),
    };
  }

  private validatePointRate(pointsUnit: number, amountPerUnit: number) {
    if (!Number.isFinite(Number(pointsUnit)) || Number(pointsUnit) < 1) {
      throw new BadRequestException('مقدار امتیاز باید حداقل 1 باشد');
    }

    if (!Number.isFinite(Number(amountPerUnit)) || Number(amountPerUnit) < 1) {
      throw new BadRequestException('قیمت ریال باید بیشتر از صفر باشد');
    }
  }

  // ========== سطح‌بندی (Tiers) ==========

  private validateTierInput(data: {
    fromPoints?: number;
    toPoints?: number;
    rewards?: { type: string; value?: number }[];
  }) {
    if (
      typeof data.fromPoints === 'number' &&
      typeof data.toPoints === 'number' &&
      data.toPoints < data.fromPoints
    ) {
      throw new BadRequestException(
        'امتیاز پایان نمی‌تواند کمتر از امتیاز شروع باشد',
      );
    }

    for (const reward of data.rewards || []) {
      if (
        (reward.type === 'cashback' || reward.type === 'discount') &&
        (reward.value === undefined ||
          reward.value === null ||
          reward.value <= 0)
      ) {
        throw new BadRequestException(
          'برای پاداش کش‌بک یا تخفیف، مقدار درصد باید بزرگ‌تر از صفر باشد',
        );
      }
    }
  }

  private async assertNoOverlap(
    userId: string,
    fromPoints: number,
    toPoints: number,
    excludeTierId?: string,
  ) {
    const qb = this.loyaltyTierRepository
      .createQueryBuilder('tier')
      .where('tier.userId = :userId', { userId })
      .andWhere('tier.fromPoints <= :toPoints', { toPoints })
      .andWhere('tier.toPoints >= :fromPoints', { fromPoints });

    if (excludeTierId) {
      qb.andWhere('tier.id != :excludeTierId', { excludeTierId });
    }

    const overlapping = await qb.getOne();

    if (overlapping) {
      throw new BadRequestException(
        `بازه‌ی امتیاز با سطح «${overlapping.name}» تداخل دارد`,
      );
    }
  }

  async createTier(userId: string, dto: CreateLoyaltyTierDto) {
    this.validateTierInput(dto);
    await this.assertNoOverlap(userId, dto.fromPoints, dto.toPoints);

    const tier = this.loyaltyTierRepository.create({
      name: dto.name,
      fromPoints: dto.fromPoints,
      toPoints: dto.toPoints,
      isActive: dto.isActive !== false,
      priority: dto.priority || 0,
      userId,
      user: { id: userId },
      rewards: (dto.rewards || []).map((r) => ({
        type: r.type,
        value: r.value ?? null,
      })),
    });

    const saved = await this.loyaltyTierRepository.save(tier);

    return {
      success: true,
      message: 'سطح با موفقیت ایجاد شد',
      data: saved,
    };
  }

  async updateTier(userId: string, tierId: string, dto: UpdateLoyaltyTierDto) {
    const tier = await this.loyaltyTierRepository.findOne({
      where: { id: tierId, userId },
    });

    if (!tier) {
      throw new NotFoundException('سطح مورد نظر یافت نشد');
    }

    const fromPoints =
      dto.fromPoints !== undefined ? dto.fromPoints : tier.fromPoints;
    const toPoints = dto.toPoints !== undefined ? dto.toPoints : tier.toPoints;

    this.validateTierInput({ fromPoints, toPoints, rewards: dto.rewards });
    await this.assertNoOverlap(userId, fromPoints, toPoints, tierId);

    tier.name = dto.name !== undefined ? dto.name : tier.name;
    tier.fromPoints = fromPoints;
    tier.toPoints = toPoints;
    tier.isActive = dto.isActive !== undefined ? dto.isActive : tier.isActive;
    tier.priority = dto.priority !== undefined ? dto.priority : tier.priority;

    if (dto.rewards !== undefined) {
      await this.loyaltyTierRewardRepository.delete({ tierId });
      tier.rewards = dto.rewards.map(
        (r) =>
          ({
            tierId,
            type: r.type,
            value: r.value ?? null,
          }) as LoyaltyTierReward,
      );
    }

    const saved = await this.loyaltyTierRepository.save(tier);

    return {
      success: true,
      message: 'سطح با موفقیت بروزرسانی شد',
      data: saved,
    };
  }

  async deleteTier(userId: string, tierId: string) {
    const tier = await this.loyaltyTierRepository.findOne({
      where: { id: tierId, userId },
    });

    if (!tier) {
      throw new NotFoundException('سطح مورد نظر یافت نشد');
    }

    await this.loyaltyTierRepository.delete({ id: tierId, userId });

    return {
      success: true,
      message: 'سطح با موفقیت حذف شد',
    };
  }

  async getTiers(userId: string) {
    const tiers = await this.loyaltyTierRepository.find({
      where: { userId },
      order: {
        fromPoints: 'ASC',
        createdAt: 'DESC',
      } as any,
    });

    return {
      success: true,
      data: tiers,
    };
  }

  async getTierById(userId: string, tierId: string) {
    const tier = await this.loyaltyTierRepository.findOne({
      where: { id: tierId, userId },
    });

    if (!tier) {
      throw new NotFoundException('سطح مورد نظر یافت نشد');
    }

    return {
      success: true,
      data: tier,
    };
  }

  async getActiveTiers(userId: string) {
    const tiers = await this.loyaltyTierRepository.find({
      where: { userId, isActive: true },
      order: {
        priority: 'DESC',
        fromPoints: 'ASC',
      } as any,
    });

    return {
      success: true,
      data: tiers,
    };
  }

  // با توجه به مجموع امتیاز مشتری، سطح منطبق را پیدا می‌کند (برای همگام‌سازی
  // مشتریان استفاده می‌شود). اگر مشتری در هیچ بازه‌ای نباشد null برمی‌گردد.
  async resolveTierForPoints(
    userId: string,
    points: number,
  ): Promise<LoyaltyTier | null> {
    const tiers = await this.loyaltyTierRepository.find({
      where: {
        userId,
        isActive: true,
        fromPoints: LessThanOrEqual(points),
        toPoints: MoreThanOrEqual(points),
      },
      order: {
        priority: 'DESC',
        fromPoints: 'DESC',
      } as any,
    });

    return tiers[0] || null;
  }

  // نگاشت سریع userId -> سطح‌های فعال، برای فراخوانی یک‌باره در حلقه‌ی
  // همگام‌سازی به‌جای کوئری تکراری برای هر مشتری.
  async getActiveTiersMap(
    userId: string,
  ): Promise<{ resolve: (points: number) => LoyaltyTier | null }> {
    const { data: tiers } = await this.getActiveTiers(userId);

    return {
      resolve: (points: number) => {
        const matched = tiers.filter(
          (t) => t.fromPoints <= points && t.toPoints >= points,
        );
        if (matched.length === 0) return null;
        return matched.sort(
          (a, b) => b.priority - a.priority || b.fromPoints - a.fromPoints,
        )[0];
      },
    };
  }

  // ========== نرخ امتیاز (Point Rate) ==========

  async getPointRate(userId: string) {
    const settings = await this.getOrCreateSettings(userId);
    const stats = await this.getPointStats(userId);

    const pointsUnit = Number(settings.pointsUnit || 1);
    const amountPerUnit = Number(settings.amountPerUnit || 0);

    return {
      success: true,
      data: {
        rate: {
          id: settings.id,
          pointsUnit,
          amountPerUnit,
          pointValue: Number(settings.pointValue || 0),
          currency: settings.currency || 'IRT',
          isActive: !!settings.isActive,
          earningEnabled: !!settings.earningEnabled,
          redeemEnabled: !!settings.redeemEnabled,
          deletedAt: settings.deletedAt,
          createdAt: settings.createdAt,
          updatedAt: settings.updatedAt,
        },
        summary: {
          clubMembersCount: stats.clubMembersCount,
          totalUsablePoints: stats.totalUsablePoints,
          totalMoneyValue: this.calculateMoneyValue(
            stats.totalUsablePoints,
            pointsUnit,
            amountPerUnit,
          ),
        },
      },
    };
  }

  async updatePointRate(userId: string, dto: UpdatePointRateDto) {
    this.validatePointRate(dto.pointsUnit, dto.amountPerUnit);

    const settings = await this.getOrCreateSettings(userId);

    await this.loyaltySettingsRepository.update(
      { id: settings.id, userId },
      {
        pointsUnit: Math.floor(Number(dto.pointsUnit)),
        amountPerUnit: Number(dto.amountPerUnit),
        pointValue: Number(dto.amountPerUnit),
        currency: dto.currency || settings.currency || 'IRT',
        isActive: true,
        earningEnabled: true,
        redeemEnabled: true,
        deletedAt: null,
      },
    );

    return this.getPointRate(userId);
  }

  async previewPointRate(userId: string, dto: PreviewPointRateDto) {
    this.validatePointRate(dto.pointsUnit, dto.amountPerUnit);

    const stats = await this.getPointStats(userId);
    const samplePoints =
      dto.samplePoints !== undefined
        ? Math.max(0, Math.floor(Number(dto.samplePoints)))
        : stats.totalUsablePoints;

    return {
      success: true,
      data: {
        input: {
          pointsUnit: Math.floor(Number(dto.pointsUnit)),
          amountPerUnit: Number(dto.amountPerUnit),
          samplePoints,
        },
        summary: {
          clubMembersCount: stats.clubMembersCount,
          totalUsablePoints: stats.totalUsablePoints,
          totalMoneyValue: this.calculateMoneyValue(
            stats.totalUsablePoints,
            dto.pointsUnit,
            dto.amountPerUnit,
          ),
          sampleMoneyValue: this.calculateMoneyValue(
            samplePoints,
            dto.pointsUnit,
            dto.amountPerUnit,
          ),
        },
      },
    };
  }

  async togglePointRate(userId: string, dto: TogglePointRateDto) {
    const settings = await this.getOrCreateSettings(userId);

    if (settings.deletedAt) {
      throw new BadRequestException(
        'نرخ امتیاز حذف شده است. ابتدا نرخ جدید تعریف کنید.',
      );
    }

    await this.loyaltySettingsRepository.update(
      { id: settings.id, userId },
      {
        isActive: dto.isActive,
        earningEnabled: dto.isActive,
        redeemEnabled: true,
      },
    );

    return this.getPointRate(userId);
  }

  async deletePointRate(userId: string) {
    const settings = await this.getOrCreateSettings(userId);

    const result = await this.customerRepository
      .createQueryBuilder()
      .update(Customer)
      .set({
        loyaltyPoints: 0,
        totalPoints: 0,
        usablePoints: 0,
        loyaltyTier: null,
      })
      .where('"userId" = :userId', { userId })
      .andWhere('"isMember" = :isMember', { isMember: true })
      .execute();

    await this.loyaltySettingsRepository.update(
      { id: settings.id, userId },
      {
        pointValue: 0,
        pointsUnit: 1,
        amountPerUnit: 0,
        isActive: false,
        earningEnabled: false,
        redeemEnabled: false,
        deletedAt: new Date(),
      },
    );

    return {
      success: true,
      message: 'نرخ امتیاز حذف شد و امتیاز کاربران باشگاه صفر شد.',
      data: {
        affectedCustomers: result.affected || 0,
      },
    };
  }
}
