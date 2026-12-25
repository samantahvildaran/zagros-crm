import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  ConflictException,
  OnModuleInit,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { PlansService } from '../plans/plans.service';
import { SmsService } from '../sms/sms.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { User } from '../users/entities/user.entity';
import {
  BillingCycle,
  PaymentStatus,
  UserStatus,
} from '../users/entities/user.entity';
import { getPlanDurationDays } from '../common/utils/plan-duration.util';

@Injectable()
export class AuthService implements OnModuleInit {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private plansService: PlansService,
    private smsService: SmsService,
  ) {}

  private async ensureDefaultAdmin() {
    const username = process.env.ADMIN_USERNAME || 'admin';
    if (await this.usersService.findByUsername(username)) return;
    const plan = (await this.plansService.findAllForAdmin())[0];
    if (!plan) return;
    await this.usersService.create({
      username,
      password: process.env.ADMIN_PASSWORD || 'admin',
      mobile: process.env.ADMIN_MOBILE || '09999999999',
      firstName: 'مدیر',
      familyName: 'سیستم',
      planId: plan.id,
      plan,
      mobileValidated: true,
      paymentStatus: PaymentStatus.PAID,
      status: UserStatus.ACTIVE,
      planPrice: 0,
      planStartDate: new Date(),
    });
  }

  async onModuleInit() {
    const username = process.env.ADMIN_USERNAME || 'admin';
    if (await this.usersService.findByUsername(username)) return;
    const plan = (await this.plansService.findAllForAdmin())[0];
    if (!plan) return;
    await this.usersService.create({
      username,
      password: process.env.ADMIN_PASSWORD || 'admin',
      mobile: process.env.ADMIN_MOBILE || '09999999999',
      firstName: 'مدیر',
      familyName: 'سیستم',
      planId: plan.id,
      plan,
      mobileValidated: true,
      paymentStatus: PaymentStatus.PAID,
      status: UserStatus.ACTIVE,
      planPrice: 0,
      planStartDate: new Date(),
    });
  }

  private splitFullName(fullName: string): {
    firstName: string;
    familyName: string;
  } {
    const cleaned = fullName.trim().replace(/\s+/g, ' ');
    const parts = cleaned.split(' ').filter(Boolean);
    const firstName = parts[0] || '';
    const familyName = parts.slice(1).join(' ');
    return { firstName, familyName };
  }

  async checkRegisterAvailability(mobile: string, email?: string) {
    const mobileUser = await this.usersService.findByMobile(mobile);
    if (mobileUser) {
      throw new ConflictException('این شماره موبایل قبلاً ثبت شده است');
    }

    if (email) {
      const exists = await this.usersService.findByEmail(email);
      if (exists) {
        throw new ConflictException('این ایمیل قبلاً ثبت شده است');
      }
    }

    return { available: true };
  }

  async register(registerDto: RegisterDto) {
    // fullName -> firstName/familyName
    if (registerDto.fullName?.trim()) {
      const { firstName, familyName } = this.splitFullName(
        registerDto.fullName,
      );
      registerDto.firstName = firstName;
      registerDto.familyName = familyName;
    }

    const firstName = registerDto.firstName?.trim() || '';
    const familyName = registerDto.familyName?.trim() || '';

    if (!firstName || !familyName) {
      throw new BadRequestException(
        'لطفاً نام و نام خانوادگی را با فاصله وارد کنید',
      );
    }
    if (firstName.length < 2) {
      throw new BadRequestException('نام باید حداقل ۲ کاراکتر باشد');
    }
    if (familyName.length < 2) {
      throw new BadRequestException('نام خانوادگی باید حداقل ۲ کاراکتر باشد');
    }

    // الزام تایید OTP قبل از ثبت نام
    const otpVerified = await this.smsService.verifyOtp(
      registerDto.mobile,
      registerDto.otp,
      'register',
    );

    if (!otpVerified) {
      throw new BadRequestException('کد تایید اشتباه یا منقضی شده است');
    }

    const plan = await this.plansService.findBySlug(registerDto.planSlug);

    const planPrice =
      registerDto.billingCycle === BillingCycle.YEARLY
        ? plan.yearlyPrice
        : plan.monthlyPrice;

    const planStartDate = new Date();
    const planEndDate = new Date();
    planEndDate.setDate(
      planEndDate.getDate() +
        getPlanDurationDays(plan.durationDays, registerDto.billingCycle),
    );

    let referredByUserId: string | null = null;
    if (registerDto.referralCode?.trim()) {
      const referrer = await this.usersService
        .findById(registerDto.referralCode.trim())
        .catch(() => null);
      if (!referrer || referrer.status !== UserStatus.ACTIVE)
        throw new BadRequestException('کد معرف نامعتبر است');
      referredByUserId = referrer.id;
    }

    const userData = {
      ...registerDto,
      referredByUserId,
      plan,
      planId: plan.id,
      planPrice,
      planStartDate,
      planEndDate,
      paymentStatus:
        planPrice === 0 ? PaymentStatus.PAID : PaymentStatus.PENDING,
      mobileValidated: true,
      // پلن پایه فقط یک‌بار — از ثبت‌نام مصرف می‌شود
      hasUsedDemoPlan: plan.slug === 'demo-10-days' || planPrice === 0,
    };

    const exists = await this.usersService.checkExists(
      registerDto.mobile,
      registerDto.email,
    );

    if (exists) {
      throw new ConflictException('شماره موبایل یا ایمیل قبلاً ثبت شده است');
    }

    const user = await this.usersService.create(userData);

    this.smsService.sendWelcome(user.mobile, user.firstName).catch((err) => {
      console.error('Welcome SMS failed:', err.message);
    });

    const tokens = await this.generateTokens(user);

    return {
      message: 'ثبت نام با موفقیت انجام شد',
      user: this.sanitizeUser(user),
      ...tokens,
    };
  }

  async login(loginDto: LoginDto) {
    const { username, mobile, password, rememberMe } = loginDto;

    let user: User | null = null;

    if (username) {
      user = await this.usersService.findByUsername(username);
    } else if (mobile) {
      user = await this.usersService.findByMobile(mobile);
    }

    if (!user && username === (process.env.ADMIN_USERNAME || 'admin')) {
      await this.ensureDefaultAdmin();
      user = await this.usersService.findByUsername(username);
    }

    if (!user) {
      throw new UnauthorizedException(
        'نام کاربری/موبایل یا رمز عبور اشتباه است',
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException(
        'نام کاربری/موبایل یا رمز عبور اشتباه است',
      );
    }

    await this.usersService.updateLastLogin(user.id);

    const tokens = await this.generateTokens(user, !!rememberMe);

    return {
      message: 'ورود با موفقیت انجام شد',
      user: this.sanitizeUser(user),
      ...tokens,
    };
  }

  async logout(userId: string) {
    await this.usersService.removeRefreshToken(userId);

    return {
      message: 'با موفقیت خارج شدید',
    };
  }

  async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string,
  ) {
    const user = await this.usersService.findById(userId);

    const isPasswordValid = await bcrypt.compare(
      currentPassword,
      user.password,
    );

    if (!isPasswordValid) {
      throw new BadRequestException('رمز عبور فعلی اشتباه است');
    }

    await this.usersService.update(userId, { password: newPassword });

    return {
      message: 'رمز عبور با موفقیت تغییر یافت',
    };
  }

  async sendOtp(mobile: string, purpose: string = 'register') {
    const result = await this.smsService.sendOtp(mobile, purpose);

    return {
      message: result.success
        ? 'کد تایید با موفقیت ارسال شد'
        : 'خطا در ارسال پیامک',
      expiresIn: 180,
      otp: process.env.NODE_ENV === 'development' ? result.code : undefined,
    };
  }

  async verifyOtp(mobile: string, otp: string, purpose: string = 'register') {
    const isValid = await this.smsService.verifyOtp(
      mobile,
      otp,
      purpose,
      false,
    );

    if (!isValid) {
      throw new BadRequestException('کد تایید اشتباه یا منقضی شده است');
    }

    return {
      message: 'کد تایید معتبر است',
      verified: true,
    };
  }

  async forgotPassword(mobile: string) {
    const user = await this.usersService.findByMobile(mobile);

    if (!user) {
      throw new BadRequestException('کاربری با این شماره یافت نشد');
    }

    return this.sendOtp(mobile, 'forgot-password');
  }

  async resetPassword(mobile: string, otp: string, newPassword: string) {
    const isValid = await this.smsService.verifyOtp(
      mobile,
      otp,
      'forgot-password',
    );

    if (!isValid) {
      throw new BadRequestException('کد تایید اشتباه یا منقضی شده است');
    }

    const user = await this.usersService.findByMobile(mobile);

    if (!user) {
      throw new BadRequestException('کاربر یافت نشد');
    }

    await this.usersService.update(user.id, {
      password: newPassword,
      mobileValidated: true,
    });

    return {
      message: 'رمز عبور با موفقیت تغییر یافت',
    };
  }

  async getProfile(authHeader: string) {
    try {
      const token = authHeader?.replace('Bearer ', '');

      if (!token) {
        throw new UnauthorizedException('توکن نامعتبر است');
      }

      const decoded = this.jwtService.verify(token, {
        secret: process.env.JWT_SECRET,
      });

      const user = await this.usersService.findById(decoded.sub);

      const permissionMenus =
        user.username === (process.env.ADMIN_USERNAME || 'admin')
          ? null
          : Array.isArray(user.allowedMenus)
            ? user.allowedMenus
            : null;
      return {
        success: true,
        data: { permissionMenus },
        user: {
          ...this.sanitizeUser(user),
          allowedMenus: permissionMenus,
          referralLink: `${process.env.USER_APP_URL || 'http://localhost:3002'}/auth/register?ref=${encodeURIComponent(String(user.id))}`,
        },
      };
    } catch (error) {
      throw new UnauthorizedException('لطفا دوباره وارد شوید');
    }
  }

  private async generateTokens(user: any, rememberMe: boolean = false) {
    const payload = {
      sub: user.id,
      username: user.username,
      mobile: user.mobile,
      plan: user.plan?.slug,
    };

    const accessTokenExpiresIn = rememberMe ? '30d' : '7d';

    const accessToken = this.jwtService.sign(payload, {
      expiresIn: accessTokenExpiresIn,
      secret: process.env.JWT_SECRET,
    });

    const refreshToken = this.jwtService.sign(payload, {
      expiresIn: '30d',
      secret: process.env.JWT_REFRESH_SECRET,
    });

    await this.usersService.updateRefreshToken(user.id, refreshToken);

    return {
      accessToken,
      refreshToken,
    };
  }

  private sanitizeUser(user: any) {
    const { password, refreshToken, otpCode, otpExpiresAt, ...sanitizedUser } =
      user;

    return sanitizedUser;
  }
}
