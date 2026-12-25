import { IsNumber, IsString, IsOptional, Min } from 'class-validator';

export class ChargeWalletDto {
  @IsNumber({}, { message: 'مبلغ باید عدد باشد' })
  @Min(1000, { message: 'حداقل مبلغ ۱٬۰۰۰ ریال است' })
  amount: number;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  bank?: string;
}
