import { Transform } from 'class-transformer';
import { IsNumber, Min } from 'class-validator';

export class UpdateCustomerCreditLimitDto {
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      return Number(value.replace(/[\s,٬]/g, ''));
    }

    return Number(value);
  })
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'سقف اعتبار باید عدد معتبر باشد' },
  )
  @Min(0, { message: 'سقف اعتبار نمی‌تواند منفی باشد' })
  creditLimit: number;
}
