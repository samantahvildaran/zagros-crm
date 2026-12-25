import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class PurchaseAiCreditDto {
  @Type(() => Number)
  @IsInt({ message: 'مبلغ باید عدد صحیح ریال باشد' })
  @Min(10000, { message: 'حداقل مبلغ شارژ ۱۰٬۰۰۰ ریال است' })
  @Max(50_000_000, { message: 'سقف مبلغ شارژ ۵۰٬۰۰۰٬۰۰۰ ریال است' })
  amount: number;

  @IsOptional()
  @IsString()
  description?: string;
}
