import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Plan } from './entities/plan.entity';

@Injectable()
export class PlansService {
  constructor(
    @InjectRepository(Plan)
    private plansRepository: Repository<Plan>,
  ) {}

  async findAll(): Promise<Plan[]> {
    return this.plansRepository.find({
      where: { status: 'active' as any },
      order: { sortOrder: 'ASC' },
    });
  }

  async findBySlug(slug: string): Promise<Plan> {
    const plan = await this.plansRepository.findOne({ where: { slug } });
    if (!plan) {
      throw new NotFoundException('پلن مورد نظر یافت نشد');
    }
    return plan;
  }

  async findById(id: number): Promise<Plan> {
    const plan = await this.plansRepository.findOne({ where: { id } });
    if (!plan) {
      throw new NotFoundException('پلن مورد نظر یافت نشد');
    }
    return plan;
  }

  // ----- عملیات مخصوص پنل ادمین -----

  async findAllForAdmin(): Promise<Plan[]> {
    return this.plansRepository.find({ order: { sortOrder: 'ASC' } });
  }

  async create(data: Partial<Plan>): Promise<Plan> {
    const plan = this.plansRepository.create(data);
    return this.plansRepository.save(plan);
  }

  async updatePlan(id: number, data: Partial<Plan>): Promise<Plan> {
    const plan = await this.findById(id);
    Object.keys(data).forEach((key) => {
      if (data[key] !== undefined) plan[key] = data[key];
    });
    return this.plansRepository.save(plan);
  }

  async removePlan(id: number): Promise<void> {
    const plan = await this.findById(id);
    await this.plansRepository.remove(plan);
  }

  async seedPlans(): Promise<void> {
    const plans = [
      {
        name: 'پلن پایه',
        slug: 'demo-10-days',
        monthlyPrice: 0,
        yearlyPrice: 0, // صفر باشه ولی توی فرانت نشون نمیدیم
        discountPrice: 0,
        durationDays: 10,
        description:
          'پکیج رایگان برای آزمایش سیستم باشگاه مشتریان به مدت ۱۰ روز',
        features: [
          'امکان تعریف مشتریان',
          'امتیازدهی پایه',
          'گزارش‌های ساده',
          'پشتیبانی آنلاین',
          '۱ کسب‌وکار',
        ],
        color: '#10b981',
        icon: 'sparkles',
        sortOrder: 1,
        maxBusinesses: 1,
        // پلن پایه: دسترسی منو-محور محدود
        // (مثلاً ساخت امتیاز باز است ولی قرعه‌کشی و نرخ امتیاز بسته)
        allowedMenus: [
          '/customers',
          '/scoring',
          '/rewards/new',
          '/rewards/prizes',
          '/sales/reports',
        ],
      },
      {
        name: 'پنل استاندارد',
        slug: 'panel-standard',
        monthlyPrice: 2_000_000,
        yearlyPrice: 24_000_000, // ۱۲ × ماهانه
        discountPrice: 0,
        durationDays: 30,
        description: 'پکیج استاندارد باشگاه مشتریان با امکانات کامل',
        features: [
          'همه امکانات طرح رایگان',
          'گزارش‌های پیشرفته',
          'باشگاه مشتریان کامل',
          'پیامک انبوه',
          '۵ کسب‌وکار',
        ],
        color: '#6366F1',
        icon: 'star',
        sortOrder: 2,
        maxBusinesses: 5,
      },
      {
        name: 'پلن حرفه‌ای',
        slug: 'plan-professional',
        monthlyPrice: 6_000_000,
        yearlyPrice: 72_000_000, // ۱۲ × ماهانه
        discountPrice: 0,
        durationDays: 30,
        description: 'پکیج حرفه‌ای با تمام امکانات ویژه و اختصاصی',
        features: [
          'همه امکانات پنل استاندارد',
          'API اختصاصی',
          'شخصی‌سازی کامل',
          'پشتیبانی VIP',
          'نامحدود کسب‌وکار',
        ],
        color: '#4c00ff',
        icon: 'sparkles',
        sortOrder: 3,
        maxBusinesses: 999,
      },
    ];

    for (const planData of plans) {
      const existingPlan = await this.plansRepository.findOne({
        where: { slug: planData.slug },
      });

      if (!existingPlan) {
        const plan = this.plansRepository.create(planData);
        await this.plansRepository.save(plan);
      } else {
        // فقط فیلدهای ساختاری — قیمت‌ها از پنل ادمین مدیریت می‌شوند
        Object.assign(existingPlan, {
          name: planData.name,
          durationDays: planData.durationDays,
          description: planData.description,
          features: planData.features,
          color: planData.color,
          icon: planData.icon,
          sortOrder: planData.sortOrder,
          maxBusinesses: planData.maxBusinesses,
          ...(planData.allowedMenus
            ? { allowedMenus: planData.allowedMenus }
            : {}),
        });
        await this.plansRepository.save(existingPlan);
      }
    }

    // اصلاح seedهای خراب / نیمه‌اصلاح‌شده قبلی
    await this.plansRepository
      .createQueryBuilder()
      .update()
      .set({
        monthlyPrice: 6_000_000,
        yearlyPrice: 72_000_000,
        discountPrice: 0,
      })
      .where('slug = :slug', { slug: 'plan-professional' })
      .andWhere('"yearlyPrice" IN (:...bad)', {
        bad: [15_000_000, 66_000_000],
      })
      .execute();

    await this.plansRepository
      .createQueryBuilder()
      .update()
      .set({
        monthlyPrice: 2_000_000,
        yearlyPrice: 24_000_000,
        discountPrice: 0,
      })
      .where('slug = :slug', { slug: 'panel-standard' })
      .andWhere('"yearlyPrice" = :bad', { bad: 22_000_000 })
      .execute();

    console.log('✅ Plans seeded successfully!');
  }
}
