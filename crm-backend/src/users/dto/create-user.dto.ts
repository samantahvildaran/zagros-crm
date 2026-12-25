import {
  IsString,
  MinLength,
  MaxLength,
  IsOptional,
  Matches,
  IsEnum,
  IsEmail,
  IsArray,
} from 'class-validator';
import { PersonType, BillingCycle } from '../entities/user.entity';

export class CreateUserDto {
  // ========== مرحله ۱: اطلاعات شخصی ==========
  // این دو فیلد به‌مرور جای خود را به fullName (نام و نام خانوادگی یکجا) می‌دهند؛
  // فعلاً برای سازگاری با کدهای موجود اختیاری نگه داشته شده‌اند.
  @IsOptional()
  @IsString({ message: 'نام معتبر نیست' })
  @MinLength(2, { message: 'نام باید حداقل ۲ کاراکتر باشد' })
  @MaxLength(50, { message: 'نام باید حداکثر ۵۰ کاراکتر باشد' })
  firstName?: string;

  @IsOptional()
  @IsString({ message: 'نام خانوادگی معتبر نیست' })
  @MinLength(2, { message: 'نام خانوادگی باید حداقل ۲ کاراکتر باشد' })
  @MaxLength(50, { message: 'نام خانوادگی باید حداکثر ۵۰ کاراکتر باشد' })
  familyName?: string;

  @IsOptional()
  @IsEnum(PersonType)
  personType?: PersonType;

  // ========== مرحله ۲: اطلاعات حساب ==========
  // username دیگر اجباری نیست
  @IsOptional()
  @IsString()
  @MinLength(3, { message: 'نام کاربری باید حداقل ۳ کاراکتر باشد' })
  @MaxLength(30, { message: 'نام کاربری باید حداکثر ۳۰ کاراکتر باشد' })
  username?: string;

  @IsString({ message: 'رمز عبور الزامی است' })
  @MinLength(6, { message: 'رمز عبور باید حداقل ۶ کاراکتر باشد' })
  password: string;

  @IsString({ message: 'شماره موبایل الزامی است' })
  @Matches(/^09[0-9]{9}$/, {
    message: 'شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود',
  })
  mobile: string;

  @IsOptional()
  @IsEmail({}, { message: 'ایمیل معتبر نیست' })
  email?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'سمت باید حداکثر ۱۰۰ کاراکتر باشد' })
  jobTitle?: string;

  // ========== فیلدهای حقوقی (اختیاری) ==========
  @IsOptional()
  @IsString()
  @Matches(/^\d{11}$/, { message: 'شناسه ملی باید ۱۱ رقم باشد' })
  companyNationalId?: string;

  @IsOptional()
  @IsString()
  registrationNumber?: string;

  @IsOptional()
  @IsString()
  companyPhone?: string;

  @IsOptional()
  @IsString()
  @Matches(/^\d{10}$/, { message: 'کد پستی باید ۱۰ رقم باشد' })
  postalCode?: string;

  @IsOptional()
  @IsString()
  companyName?: string;

  // ========== پلن ==========
  @IsString({ message: 'انتخاب پلن الزامی است' })
  planSlug: string;

  @IsOptional()
  @IsArray({ message: 'سطح دسترسی باید به صورت فهرست ارسال شود' })
  @IsString({ each: true, message: 'مسیر سطح دسترسی معتبر نیست' })
  allowedMenus?: string[];

  @IsEnum(BillingCycle, { message: 'دوره پرداخت معتبر نیست' })
  billingCycle: BillingCycle;

  // ========== فیلدهای تکمیلی پروفایل (اختیاری) ==========
  @IsOptional()
  @IsString()
  @Matches(/^\d{10}$/, { message: 'کد ملی باید ۱۰ رقم باشد' })
  nationalCode?: string;

  @IsOptional()
  @IsString()
  birthDay?: string;

  @IsOptional()
  @IsString()
  birthMonth?: string;

  @IsOptional()
  @IsString()
  birthYear?: string;

  @IsOptional()
  @IsString()
  businessName?: string;

  @IsOptional()
  @IsString()
  businessType?: string;

  @IsOptional()
  @IsString()
  businessActivity?: string;

  @IsOptional()
  @IsString()
  province?: string;

  @IsOptional()
  @IsString()
  city?: string;

  @IsOptional()
  @IsString()
  homeAddress?: string;

  @IsOptional()
  @IsString()
  invoiceContact?: string;

  @IsOptional()
  @IsString()
  companyProvince?: string;

  @IsOptional()
  @IsString()
  companyCity?: string;

  @IsOptional()
  @IsString()
  companyAddress?: string;
}
