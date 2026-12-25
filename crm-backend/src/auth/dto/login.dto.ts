import { IsString, IsOptional, ValidateIf, IsBoolean } from 'class-validator';

export class LoginDto {
  @ValidateIf((o) => !o.mobile)
  @IsString({ message: 'نام کاربری یا شماره موبایل الزامی است' })
  username?: string;

  @ValidateIf((o) => !o.username)
  @IsString({ message: 'نام کاربری یا شماره موبایل الزامی است' })
  mobile?: string;

  @IsString({ message: 'رمز عبور الزامی است' })
  password: string;

  @IsOptional()
  @IsBoolean()
  rememberMe?: boolean;
}
