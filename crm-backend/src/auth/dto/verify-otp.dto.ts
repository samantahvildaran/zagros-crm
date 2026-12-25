import {
  IsString,
  Matches,
  MinLength,
  MaxLength,
  IsOptional,
} from 'class-validator';

export class VerifyOtpDto {
  @IsString()
  @Matches(/^09[0-9]{9}$/, { message: 'شماره موبایل معتبر نیست' })
  mobile: string;

  @IsString()
  @MinLength(4)
  @MaxLength(4)
  otp: string;

  @IsOptional()
  @IsString()
  purpose?: string;
}
