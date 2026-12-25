import { IsString, IsOptional, Matches, Length } from 'class-validator';

export class CreateBankCardDto {
  @IsString()
  bankKey: string;

  @IsString()
  bank: string;

  @IsString()
  @Matches(/^\d{16}$/, { message: 'شماره کارت باید ۱۶ رقم باشد' })
  cardNumber: string;

  @IsOptional()
  @IsString()
  accountNumber?: string;

  @IsOptional()
  @IsString()
  sheba?: string;

  @IsString()
  @Matches(/^09\d{9}$/, { message: 'شماره موبایل معتبر نیست' })
  mobile: string;

  @IsString()
  @Length(10, 10, { message: 'کد ملی باید ۱۰ رقم باشد' })
  nationalId: string;
}
