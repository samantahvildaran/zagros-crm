import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class UpdatePointRateDto {
  /**
   * امتیاز
   */
  @Type(() => Number)
  @IsInt({ message: 'مقدار امتیاز باید عدد صحیح باشد' })
  @Min(1, { message: 'مقدار امتیاز باید حداقل ۱ باشد' })
  pointsUnit: number;

  /**
   * قیمت ریال
   */
  @Type(() => Number)
  @IsNumber({}, { message: 'قیمت باید عدد باشد' })
  @Min(1, { message: 'قیمت باید بزرگ‌تر از صفر باشد' })
  amountPerUnit: number;

  @IsString()
  @IsOptional()
  currency?: string;
}

export class PreviewPointRateDto {
  @Type(() => Number)
  @IsInt({ message: 'مقدار امتیاز باید عدد صحیح باشد' })
  @Min(1, { message: 'مقدار امتیاز باید حداقل ۱ باشد' })
  pointsUnit: number;

  @Type(() => Number)
  @IsNumber({}, { message: 'قیمت باید عدد باشد' })
  @Min(1, { message: 'قیمت باید بزرگ‌تر از صفر باشد' })
  amountPerUnit: number;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  @IsOptional()
  samplePoints?: number;
}

export class TogglePointRateDto {
  @Type(() => Boolean)
  @IsBoolean()
  isActive: boolean;
}
