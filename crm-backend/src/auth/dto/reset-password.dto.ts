import { IsString, Matches, MinLength, MaxLength } from 'class-validator';

export class ResetPasswordDto {
  @IsString()
  @Matches(/^09[0-9]{9}$/, { message: 'شماره موبایل معتبر نیست' })
  mobile: string;

  @IsString()
  @MinLength(4)
  @MaxLength(4)
  otp: string;

  @IsString()
  @MinLength(6)
  newPassword: string;
}
