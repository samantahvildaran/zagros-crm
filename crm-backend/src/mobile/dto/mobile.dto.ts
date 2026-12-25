import { Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsInt,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
  ValidateIf,
  Length,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { CallDirection, CallStatus } from '../entities/mobile-call-log.entity';

export class MobileLoginDto {
  @ValidateIf((o) => !o.mobile)
  @IsString()
  username?: string;
  @ValidateIf((o) => !o.username)
  @IsString()
  mobile?: string;
  @IsString() password: string;
}

export class QuickCustomerDto {
  @IsString() @Length(1, 100) firstName: string;
  @IsOptional() @IsString() @Length(0, 100) lastName?: string;
  @IsString() @MaxLength(20) phoneNumber: string;
  @IsOptional() @IsString() @MaxLength(150) businessName?: string;
  @IsOptional() @Type(() => Number) @IsInt() @Min(0) @Max(100) purchasePercent?: number;
  @IsOptional() @IsString() @MaxLength(2000) comment?: string;
}

export class CreateCallLogDto {
  @IsOptional() @IsUUID() customerId?: string;
  @IsString() @MaxLength(20) phoneNumber: string;
  @IsEnum(CallDirection) direction: CallDirection;
  @IsEnum(CallStatus) status: CallStatus;
  @IsDateString() startedAt: string;
  @IsOptional() @IsDateString() endedAt?: string;
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(86400)
  durationSeconds?: number;
  @IsOptional() @IsString() @MaxLength(120) deviceCallId?: string;
  @IsOptional() @Type(() => Number) @IsInt() @Min(0) @Max(9) simSlot?: number;
  @IsOptional() @IsString() @MaxLength(120) phoneAccountId?: string;
  @IsOptional() @IsString() @MaxLength(2000) note?: string;
  @IsOptional() @IsObject() metadata?: Record<string, unknown>;
}
