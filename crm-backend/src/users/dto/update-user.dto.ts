import { PartialType, OmitType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
  MinLength,
} from 'class-validator';
import { UserStatus } from '../entities/user.entity';

export class UpdateUserDto extends PartialType(
  OmitType(CreateUserDto, ['password', 'planSlug', 'billingCycle'] as const),
) {
  @IsOptional()
  @IsEnum(UserStatus, { message: 'وضعیت کاربر معتبر نیست' })
  status?: UserStatus;

  // انتساب پکیج صرفاً برای ثبت و نمایش مدیریتی است؛ کنترل دسترسی بر اساس آن
  // عمداً در پنل کاربر فعال نشده است.
  @IsOptional()
  @IsInt()
  @IsPositive()
  planId?: number;

  @IsOptional()
  @IsString()
  @MinLength(6, { message: 'رمز عبور باید حداقل ۶ کاراکتر باشد' })
  password?: string;
}
