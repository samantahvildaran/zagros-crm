import { PartialType } from '@nestjs/mapped-types';
import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsInt,
  IsISO8601,
  IsOptional,
  IsIn,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateSalesFollowUpDto {
  @IsUUID()
  customerId: string;

  @IsOptional()
  @IsUUID()
  leadId?: string | null;

  @IsInt()
  @Min(1)
  productId: number;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  salesStageDefinitionId?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  followUpMethodDefinitionId?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  referralSourceDefinitionId?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  purchasePowerDefinitionId?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  activityStatusDefinitionId?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  priceDecisionDefinitionId?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  priorityDefinitionId?: string | null;

  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @ArrayMaxSize(20)
  @IsString({ each: true })
  @MaxLength(64, { each: true })
  customerNeedDefinitionIds?: string[];

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  successProbability?: number;

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  note?: string | null;

  @IsOptional()
  @IsISO8601()
  nextFollowUpAt?: string | null;
}

export class UpdateSalesFollowUpDto extends PartialType(
  CreateSalesFollowUpDto,
) {}

export const FOLLOW_UP_RESULT_TYPES = [
  'catalog_sent',
  'activity_status_registered',
  'in_person_meeting',
] as const;

export type FollowUpResultType = (typeof FOLLOW_UP_RESULT_TYPES)[number];

export class RegisterSalesFollowUpResultDto {
  @IsString()
  resultType: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  note?: string | null;

  @IsOptional()
  @IsUUID()
  customerHistoryDefinitionId?: string | null;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  estimatedCredit?: number | null;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  purchaseIntent?: number | null;
}
