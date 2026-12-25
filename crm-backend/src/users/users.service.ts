import {
  Injectable,
  ConflictException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import {
  BillingCycle,
  DashboardLayoutItem,
  DashboardWidgetSpan,
  PaymentStatus,
  User,
  UserStatus,
} from './entities/user.entity';
import { Plan } from '../plans/entities/plan.entity';
import { SalesTeam } from './entities/sales-team.entity';

type CreateUserInput = Partial<User> & {
  planSlug?: string;
};

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(SalesTeam)
    private salesTeamsRepository: Repository<SalesTeam>,
  ) {}

  async create(data: CreateUserInput): Promise<User> {
    /*
     * /users همان API کاربران پنل فروش است.
     * اگر Admin با CreateUserDto مقدار planSlug بفرستد،
     * همان‌جا به planId واقعی تبدیل می‌شود؛ API/Entity جدا برای
     * SalesEmployee نداریم.
     */
    const { planSlug, ...input } = data;
    const payload: Partial<User> = { ...input };

    if (planSlug) {
      const plan = await this.usersRepository.manager
        .getRepository(Plan)
        .findOne({
          where: { slug: String(planSlug).trim() },
        });

      if (!plan) {
        throw new BadRequestException('سطح دسترسی پنل فروش معتبر نیست');
      }

      payload.plan = plan;
      payload.planId = plan.id;
      payload.billingCycle = payload.billingCycle || BillingCycle.MONTHLY;
      payload.paymentStatus = payload.paymentStatus || PaymentStatus.PAID;
      payload.status = payload.status || UserStatus.ACTIVE;
      payload.mobileValidated = payload.mobileValidated ?? true;
      payload.planPrice = Number(payload.planPrice ?? 0);
      payload.planStartDate = payload.planStartDate || new Date();

      if (payload.planEndDate === undefined) {
        payload.planEndDate = null as any;
      }
    }

    if (payload.username) {
      const existingUsername = await this.usersRepository.findOne({
        where: { username: payload.username },
      });
      if (existingUsername)
        throw new ConflictException('این نام کاربری قبلاً ثبت شده است');
    }

    const existingMobile = await this.usersRepository.findOne({
      where: { mobile: payload.mobile },
    });
    if (existingMobile)
      throw new ConflictException('این شماره موبایل قبلاً ثبت شده است');

    if (payload.email) {
      const existingEmail = await this.usersRepository.findOne({
        where: { email: payload.email },
      });
      if (existingEmail)
        throw new ConflictException('این ایمیل قبلاً ثبت شده است');
    }

    if (payload.password) {
      payload.password = await bcrypt.hash(payload.password, 10);
    }

    const user = this.usersRepository.create(payload);
    return this.usersRepository.save(user);
  }

  async findByUsername(username: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { username } });
  }

  async findByMobile(mobile: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { mobile } });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email } });
  }

  // برای endpoint /auth/check
  async checkExists(mobile?: string, email?: string): Promise<boolean> {
    if (mobile) {
      const m = await this.findByMobile(mobile);
      if (m) return true;
    }
    if (email) {
      const e = await this.findByEmail(email);
      if (e) return true;
    }
    return false;
  }

  async findById(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) throw new NotFoundException('کاربر یافت نشد');
    return user;
  }

  async findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  async updateOwnJobTitle(userId: string, value: unknown): Promise<User> {
    const jobTitle = String(value ?? '')
      .replace(/\s+/g, ' ')
      .trim();

    if (jobTitle.length > 100) {
      throw new BadRequestException(
        'سمت کاربر حداکثر می‌تواند ۱۰۰ کاراکتر باشد',
      );
    }

    await this.findById(userId);

    await this.usersRepository.update(userId, {
      jobTitle: jobTitle || null,
    });

    return this.findById(userId);
  }

  async getDashboardLayout(
    userId: string,
  ): Promise<DashboardLayoutItem[] | null> {
    const user = await this.findById(userId);
    return Array.isArray(user.dashboardLayout) ? user.dashboardLayout : null;
  }

  async updateDashboardLayout(
    userId: string,
    value: unknown,
  ): Promise<DashboardLayoutItem[] | null> {
    await this.findById(userId);

    if (value === null) {
      await this.usersRepository.update(userId, {
        dashboardLayout: null,
      });

      return null;
    }

    if (!Array.isArray(value)) {
      throw new BadRequestException('چیدمان داشبورد باید آرایه باشد');
    }

    if (value.length > 50) {
      throw new BadRequestException(
        'تعداد ویجت‌های داشبورد بیش از حد مجاز است',
      );
    }

    const seen = new Set<string>();
    const layout: DashboardLayoutItem[] = [];

    for (const raw of value) {
      if (!raw || typeof raw !== 'object') {
        throw new BadRequestException('ساختار چیدمان داشبورد نامعتبر است');
      }

      const item = raw as Record<string, unknown>;
      const id = String(item.id ?? '').trim();
      const span = Number(item.span);

      if (!id || id.length > 80 || !/^[a-z0-9][a-z0-9-]*$/i.test(id)) {
        throw new BadRequestException('شناسه ویجت داشبورد نامعتبر است');
      }

      if (!Number.isInteger(span) || span < 1 || span > 12) {
        throw new BadRequestException(
          'عرض ویجت داشبورد باید عددی بین ۱ تا ۱۲ باشد',
        );
      }

      if (seen.has(id)) {
        throw new BadRequestException(
          'ویجت تکراری در چیدمان داشبورد وجود دارد',
        );
      }

      seen.add(id);

      layout.push({
        id,
        span: span as DashboardWidgetSpan,
      });
    }

    await this.usersRepository.update(userId, {
      dashboardLayout: layout,
    });

    return layout;
  }

  async update(id: string, data: Partial<User>): Promise<User> {
    const currentUser = await this.findById(id);
    await this.assertNoDuplicates(id, data);

    const payload: Record<string, unknown> = {};

    if (Object.prototype.hasOwnProperty.call(data, 'teamId')) {
      const rawTeamId = data.teamId as unknown;
      const nextTeamId =
        rawTeamId === null || rawTeamId === undefined || rawTeamId === ''
          ? null
          : Number(rawTeamId);

      if (
        nextTeamId !== null &&
        (!Number.isInteger(nextTeamId) || nextTeamId <= 0)
      ) {
        throw new BadRequestException('تیم فروش معتبر نیست');
      }

      const managedTeam = await this.salesTeamsRepository.findOne({
        where: { managerId: id },
      });

      if (managedTeam && managedTeam.id !== nextTeamId) {
        throw new BadRequestException(
          'این کاربر مدیر فروش یک تیم است؛ ابتدا مدیر آن تیم را تغییر دهید',
        );
      }

      if (nextTeamId !== null) {
        const team = await this.salesTeamsRepository.findOne({
          where: { id: nextTeamId },
        });

        if (!team) {
          throw new BadRequestException('تیم فروش یافت نشد');
        }
      }

      payload.teamId = nextTeamId;
    }

    for (const [key, value] of Object.entries(data)) {
      if (value === undefined) continue;
      // relationها را در update ست نکن؛ شناسه تیم جداگانه بالا اعتبارسنجی می‌شود.
      if (
        key === 'plan' ||
        key === 'customers' ||
        key === 'team' ||
        key === 'teamId'
      ) {
        continue;
      }
      payload[key] = value;
    }

    if (typeof payload.password === 'string') {
      payload.password = await bcrypt.hash(payload.password, 10);
    }

    if (payload.planId !== undefined) {
      payload.planId = Number(payload.planId);
    }

    try {
      if (Object.keys(payload).length > 0) {
        await this.usersRepository.update(id, payload);
      }
      return this.findById(id);
    } catch (err: any) {
      if (err?.code === '23505') {
        throw new ConflictException(
          'این اطلاعات قبلاً برای کاربر دیگری ثبت شده است',
        );
      }
      throw err;
    }
  }

  private async assertNoDuplicates(
    userId: string,
    data: Partial<User>,
  ): Promise<void> {
    const uniqueFields: { field: keyof User; message: string }[] = [
      { field: 'mobile', message: 'این شماره موبایل قبلاً ثبت شده است' },
      { field: 'email', message: 'این ایمیل قبلاً ثبت شده است' },
      { field: 'username', message: 'این نام کاربری قبلاً ثبت شده است' },
      {
        field: 'companyNationalId',
        message: 'این شناسه ملی قبلاً ثبت شده است',
      },
      {
        field: 'registrationNumber',
        message: 'این شماره ثبت قبلاً استفاده شده است',
      },
      {
        field: 'companyPhone',
        message: 'این تلفن شرکت قبلاً ثبت شده است',
      },
      { field: 'postalCode', message: 'این کد پستی قبلاً ثبت شده است' },
    ];

    for (const { field, message } of uniqueFields) {
      const value = data[field];
      if (!value) continue;

      const existing = await this.usersRepository.findOne({
        where: { [field]: value, id: Not(userId) },
      });

      if (existing) {
        throw new ConflictException(message);
      }
    }
  }

  async remove(id: string): Promise<void> {
    const user = await this.findById(id);

    const managedTeam = await this.salesTeamsRepository.findOne({
      where: { managerId: id },
    });

    if (managedTeam) {
      throw new BadRequestException(
        'این کاربر مدیر فروش یک تیم است؛ ابتدا مدیر تیم را تغییر دهید',
      );
    }

    await this.usersRepository.remove(user);
  }

  async updateRefreshToken(
    userId: string,
    refreshToken: string,
  ): Promise<void> {
    await this.usersRepository.update(userId, {
      refreshToken: refreshToken,
    });
  }

  async removeRefreshToken(userId: string): Promise<void> {
    await this.usersRepository.update(userId, {
      refreshToken: undefined,
    });
  }

  async updateLastLogin(userId: string): Promise<void> {
    await this.usersRepository.update(userId, { lastLoginAt: new Date() });
  }
}
