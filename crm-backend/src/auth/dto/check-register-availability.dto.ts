import { IsEmail, IsOptional, IsString, Matches } from 'class-validator';

export class CheckRegisterAvailabilityDto {
  @IsString({ message: 'شماره موبایل الزامی است' })
  @Matches(/^09[0-9]{9}$/, {
    message: 'شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود',
  })
  mobile: string;

  @IsOptional()
  @IsEmail({}, { message: 'ایمیل معتبر نیست' })
  email?: string;
}
