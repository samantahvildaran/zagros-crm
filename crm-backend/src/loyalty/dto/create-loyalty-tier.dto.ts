import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { LoyaltyTierRewardType } from '../entities/loyalty-tier-reward.entity';

export class TierRewardInputDto {
  @IsEnum(LoyaltyTierRewardType, { message: 'نوع پاداش معتبر نیست' })
  type: LoyaltyTierRewardType;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'مقدار پاداش باید عدد باشد' })
  @Min(0, { message: 'مقدار پاداش نمی‌تواند منفی باشد' })
  value?: number;
}

export class CreateLoyaltyTierDto {
  @IsString({ message: 'نام سطح الزامی است' })
  @IsNotEmpty({ message: 'نام سطح الزامی است' })
  name: string;

  @Type(() => Number)
  @IsInt({ message: 'مقدار امتیاز شروع باید عدد صحیح باشد' })
  @Min(0, { message: 'مقدار امتیاز شروع نمی‌تواند منفی باشد' })
  fromPoints: number;

  @Type(() => Number)
  @IsInt({ message: 'مقدار امتیاز پایان باید عدد صحیح باشد' })
  @Min(0, { message: 'مقدار امتیاز پایان نمی‌تواند منفی باشد' })
  toPoints: number;

  @IsArray({ message: 'پاداش‌ها باید به‌صورت آرایه باشد' })
  @ValidateNested({ each: true })
  @Type(() => TierRewardInputDto)
  rewards: TierRewardInputDto[];

  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  priority?: number;
}
