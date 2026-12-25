import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, IsUUID, Min } from 'class-validator';

export class AdminWalletOperationDto {
  @IsUUID('4', { message: 'شناسه کاربر معتبر نیست' })
  userId: string;

  @Type(() => Number)
  @IsInt({ message: 'مبلغ باید عدد صحیح ریال باشد' })
  @Min(1, { message: 'مبلغ باید بیشتر از صفر باشد' })
  amount: number;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  bank?: string;
}
