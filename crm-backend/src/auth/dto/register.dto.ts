import {
  IsOptional,
  IsString,
  MinLength,
  MaxLength,
  Matches,
} from 'class-validator';
import { CreateUserDto } from '../../users/dto/create-user.dto';

export class RegisterDto extends CreateUserDto {
  @IsOptional()
  @IsString()
  @MaxLength(64)
  referralCode?: string;
  // UI جدید: نام و نام خانوادگی در یک فیلد. firstName/familyName در
  // AuthService.register() از روی fullName ساخته می‌شوند (CreateUserDto این
  // دو فیلد را به‌صورت اختیاری تعریف کرده است).
  @IsOptional()
  @IsString({ message: 'نام و نام خانوادگی معتبر نیست' })
  @MinLength(3, { message: 'نام و نام خانوادگی باید حداقل ۳ کاراکتر باشد' })
  @MaxLength(100, {
    message: 'نام و نام خانوادگی باید حداکثر ۱۰۰ کاراکتر باشد',
  })
  fullName?: string;

  // OTP اجباری برای ثبت‌نام
  @IsString({ message: 'کد تایید الزامی است' })
  @Matches(/^\d{4}$/, { message: 'کد تایید باید ۴ رقمی باشد' })
  otp: string;
}
