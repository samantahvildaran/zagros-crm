import {
  IsDateString,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class SaveLetterDto {
  @IsString() @IsNotEmpty() @MaxLength(300) subject: string;
  @IsOptional() @IsString() @MaxLength(50000) body?: string;
  @IsOptional() recipientIds?: string | string[];
  @IsOptional() @IsIn(['draft', 'sent', 'scheduled']) status?:
    'draft' | 'sent' | 'scheduled';
  @IsOptional() @IsDateString() scheduledAt?: string;
}

export class UpdateLetterDto {
  @IsOptional() @IsString() @IsNotEmpty() @MaxLength(300) subject?: string;
  @IsOptional() @IsString() @MaxLength(50000) body?: string;
  @IsOptional() recipientIds?: string | string[];
  @IsOptional() @IsIn(['draft', 'sent', 'scheduled']) status?:
    'draft' | 'sent' | 'scheduled';
  @IsOptional() @IsDateString() scheduledAt?: string;
}

export class ReferLetterDto {
  @IsOptional() toUserIds?: string | string[];
  @IsOptional() @IsString() @MaxLength(2000) note?: string;
}
