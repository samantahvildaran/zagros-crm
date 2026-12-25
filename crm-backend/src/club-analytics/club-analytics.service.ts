import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CategoryRepurchaseSetting } from './entities/category-repurchase-setting.entity';
import { Occasion } from './entities/occasion.entity';
import { Campaign } from './entities/campaign.entity';
import { LoyaltySettings } from '../loyalty/entities/loyalty-settings.entity';
import { LoyaltyTier } from '../loyalty/entities/loyalty-tier.entity';
import { Customer } from '../customers/entities/customer.entity';

@Injectable()
export class ClubAnalyticsService {
  constructor(
    @InjectRepository(CategoryRepurchaseSetting)
    private categories: Repository<CategoryRepurchaseSetting>,
    @InjectRepository(Occasion) private occasions: Repository<Occasion>,
    @InjectRepository(Campaign) private campaigns: Repository<Campaign>,
    @InjectRepository(LoyaltySettings)
    private settings: Repository<LoyaltySettings>,
    @InjectRepository(LoyaltyTier) private tiers: Repository<LoyaltyTier>,
    @InjectRepository(Customer) private customers: Repository<Customer>,
  ) {}
  listCategoriesWithRepurchase(userId: string) {
    return this.categories.find({
      where: { userId },
      order: { categoryName: 'ASC' },
    });
  }
  async upsertCategoryRepurchase(
    userId: string,
    categoryName: string,
    repurchaseDays: number,
  ) {
    const row = await this.categories.findOne({
      where: { userId, categoryName },
    });
    return this.categories.save(
      row
        ? Object.assign(row, { repurchaseDays })
        : this.categories.create({ userId, categoryName, repurchaseDays }),
    );
  }
  async deleteCategoryRepurchase(userId: string, categoryName: string) {
    await this.categories.delete({ userId, categoryName });
    return { success: true };
  }
  async getAnalyticsSettings(userId: string) {
    return (
      (await this.settings.findOne({ where: { userId } })) || {
        rankingPeriodDays: null,
        churnDays: 90,
      }
    );
  }
  async updateAnalyticsSettings(userId: string, body: any) {
    const row = await this.settings.findOne({ where: { userId } });
    return this.settings.save(
      row
        ? Object.assign(row, body)
        : this.settings.create({ userId, ...body }),
    );
  }
  private native(userId: string) {
    return this.customers.find({ where: { userId } });
  }
  async retention(userId: string, _options?: any) {
    const rows = await this.native(userId);
    return {
      customers: rows.length,
      members: rows.filter((x) => x.isMember).length,
    };
  }
  async topCustomers(userId: string, o: any) {
    const rows = await this.native(userId);
    const key =
      o.metric === 'points'
        ? 'totalPoints'
        : o.metric === 'orders'
          ? 'orderCount'
          : 'totalSpent';
    return {
      items: rows
        .sort((a: any, b: any) => Number(b[key] || 0) - Number(a[key] || 0))
        .slice(0, o.limit || 10),
    };
  }
  async tierBreakdown(userId: string) {
    const rows = await this.native(userId);
    const map = new Map<string, number>();
    rows.forEach((x) =>
      map.set(
        x.loyaltyTier || 'بدون سطح',
        (map.get(x.loyaltyTier || 'بدون سطح') || 0) + 1,
      ),
    );
    return { items: [...map].map(([tier, count]) => ({ tier, count })) };
  }
  async memberToBuyerConversion(userId: string, _options?: any) {
    const rows = await this.native(userId);
    const members = rows.filter((x) => x.isMember);
    const buyers = members.filter((x) => Number(x.orderCount) > 0);
    return {
      members: members.length,
      buyers: buyers.length,
      conversionRate: members.length ? buyers.length / members.length : 0,
    };
  }
  async birthdayMembers(userId: string, days: number) {
    return (await this.native(userId))
      .filter((x) => x.isMember && x.dateOfBirth)
      .slice(0, days * 10);
  }
  async churnRisk(userId: string, o: any) {
    const cutoff = Date.now() - Number(o.churnDays || 90) * 86400000;
    return {
      items: (await this.native(userId))
        .filter(
          (x) =>
            (!o.membersOnly || x.isMember) &&
            x.lastOrderAt &&
            new Date(x.lastOrderAt).getTime() < cutoff,
        )
        .slice(0, o.limit || 50),
    };
  }
  async vipTrend(userId: string) {
    return {
      total: (await this.native(userId)).filter((x) => x.isMember).length,
    };
  }
  async clvReport(userId: string, o: any) {
    return {
      items: (await this.native(userId))
        .sort((a, b) => Number(b.totalSpent) - Number(a.totalSpent))
        .slice(0, o.limit || 50),
    };
  }
  listOccasions(userId: string, month?: number) {
    return this.occasions.find({
      where: { userId, ...(month ? { month } : {}) },
      order: { month: 'ASC', day: 'ASC' },
    });
  }
  createOccasion(userId: string, body: any) {
    return this.occasions.save(this.occasions.create({ userId, ...body }));
  }
  async updateOccasion(userId: string, id: string, body: any) {
    const row = await this.occasions.findOne({ where: { userId, id } });
    if (!row) throw new NotFoundException();
    return this.occasions.save(Object.assign(row, body));
  }
  async deleteOccasion(userId: string, id: string) {
    await this.occasions.delete({ userId, id });
    return { success: true };
  }
  private serializeCampaign(row: Campaign) {
    const status =
      (
        {
          active: 'فعال',
          draft: 'زمان‌بندی',
          ended: 'تمام‌شده',
          paused: 'متوقف',
        } as Record<string, string>
      )[row.status] || 'زمان‌بندی';
    const type =
      (
        {
          festival: 'تخفیف',
          birthday: 'تولد',
          promotion: 'خوش‌آمدگویی',
          custom: 'چالش',
        } as Record<string, string>
      )[row.type] || 'چالش';
    const stats = row.stats || {};
    const metadata = row.metadata || {};
    return {
      ...row,
      name: row.title,
      subtitle: row.description || '',
      href: `/campaigns/${row.id}`,
      type,
      status,
      startAt: row.startAt?.toISOString?.() || String(row.startAt),
      endAt: row.endAt?.toISOString?.() || String(row.endAt),
      participantsTotal: Number(stats.participantsTotal || 0),
      participantsToday: Number(stats.participantsToday || 0),
      conversionRate: Number(stats.conversionRate || 0),
      totalPurchases: Number(stats.grantCount || 0),
      totalDiscountAmount: Number(stats.totalDiscountAmount || 0),
      description: row.description || '',
      benefits: Array.isArray(metadata.benefits) ? metadata.benefits : [],
      howToEarnSteps: Array.isArray(metadata.howToEarnSteps)
        ? metadata.howToEarnSteps
        : [],
      conditions: Array.isArray(metadata.conditions) ? metadata.conditions : [],
      products: Array.isArray(metadata.products) ? metadata.products : [],
      categories: Array.isArray(metadata.categories) ? metadata.categories : [],
      rawType: row.type,
      rawStatus: row.status,
      occasionId: row.occasionId,
    };
  }
  async listCampaigns(userId: string) {
    return (
      await this.campaigns.find({
        where: { userId },
        order: { createdAt: 'DESC' },
      })
    ).map((row) => this.serializeCampaign(row));
  }
  async getCampaign(userId: string, id: string) {
    const row = await this.campaigns.findOne({ where: { userId, id } });
    if (!row) throw new NotFoundException();
    return row;
  }
  async createCampaign(userId: string, body: any) {
    const row = this.campaigns.create({
      userId,
      ...body,
    } as Partial<Campaign>);
    return this.serializeCampaign(await this.campaigns.save(row));
  }
  async updateCampaign(userId: string, id: string, body: any) {
    const row = await this.getCampaign(userId, id);
    return this.serializeCampaign(
      await this.campaigns.save(Object.assign(row, body)),
    );
  }
  async deleteCampaign(userId: string, id: string) {
    await this.campaigns.delete({ userId, id });
    return { success: true };
  }
  async campaignsOverview(userId: string) {
    const campaigns = await this.listCampaigns(userId);
    return { campaigns, total: campaigns.length };
  }
  async campaignEffectiveness(userId: string, id: string) {
    return {
      campaign: this.serializeCampaign(await this.getCampaign(userId, id)),
      supported: false,
      reason: 'بدون منبع اجرای Native قابل محاسبه نیست',
    };
  }
  async salesSummary(..._args: any[]) {
    return {
      supported: false,
      reason: 'فروش Native ثبت نمی‌شود؛ پیش‌فاکتور معادل سفارش نیست',
    };
  }
  salesByProduct(...args: any[]) {
    return this.salesSummary(...args);
  }
  salesByCategory(...args: any[]) {
    return this.salesSummary(...args);
  }
  categoryPurchaseHeatmap(...args: any[]) {
    return this.salesSummary(...args);
  }
  clubRevenue(...args: any[]) {
    return this.salesSummary(...args);
  }
  loyaltyBundle(...args: any[]) {
    return this.salesSummary(...args);
  }
  crossSell(..._args: any[]) {
    return {
      supported: false,
      reason: 'بدون داده سفارش Native قابل محاسبه نیست',
    };
  }
  visitsPurchasesTrends(..._args: any[]) {
    return {
      supported: false,
      reason: 'بدون داده session Native قابل محاسبه نیست',
    };
  }
  onlineReport(...args: any[]) {
    return this.visitsPurchasesTrends(...args);
  }
  abandonedCartsReport(..._args: any[]) {
    return {
      supported: false,
      reason: 'بدون داده سبد خرید Native قابل محاسبه نیست',
    };
  }
}
