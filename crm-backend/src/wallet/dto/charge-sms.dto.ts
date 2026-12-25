import { IsNumber, IsString, IsOptional, Min } from 'class-validator';

export class ChargeSmsDto {
  @IsNumber({}, { message: 'مبلغ باید عدد باشد' })
  @Min(1, { message: 'مبلغ باید بزرگ‌تر از صفر باشد' })
  amount: number;

  @IsString()
  @IsOptional()
  description?: string;
}
