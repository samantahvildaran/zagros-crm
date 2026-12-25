import { IsString, Matches, IsOptional, MaxLength } from 'class-validator';

export class SendOtpDto {
  @IsString()
  @Matches(/^09[0-9]{9}$/, { message: 'شماره موبایل معتبر نیست' })
  mobile: string;

  @IsOptional()
  @IsString()
  @MaxLength(20) // ← پورپوز میتونه طولانی باشه
  purpose?: string;
}
