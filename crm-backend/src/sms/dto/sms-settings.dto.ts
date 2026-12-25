import {
  IsBoolean,
  IsEnum,
  IsIn,
  IsObject,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import { SmsEventKey, SmsProviderType } from '../providers/sms-provider.types';

export class UpdateSmsSettingsDto {
  @IsOptional()
  @IsBoolean()
  enabled?: boolean;

  @IsOptional()
  @IsEnum(SmsProviderType)
  provider?: SmsProviderType;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  baseUrl?: string;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  username?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  senderLine?: string;

  /**
   * Faraz: Api-Key
   * MeliPayamak: API Key used in the password field of the REST service.
   * This value is write-only and never returned by GET settings.
   */
  @IsOptional()
  @IsString()
  @MaxLength(500)
  apiKey?: string;

  @IsOptional()
  @IsObject()
  templates?: Record<string, unknown>;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  salesManagerMobile?: string;

  @IsOptional()
  @IsString()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/, {
    message: 'dailyReportTime باید با فرمت HH:mm باشد',
  })
  dailyReportTime?: string;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  timezone?: string;
}

export class TestSmsEventDto {
  @IsIn([
    'welcome',
    'invoice_created',
    'campaign_discount',
    'catalog_new_models',
  ])
  event!: Extract<
    SmsEventKey,
    'welcome' | 'invoice_created' | 'campaign_discount' | 'catalog_new_models'
  >;

  @IsString()
  @Matches(/^(?:\+98|0098|98|0)?9\d{9}$/, {
    message: 'شماره موبایل تست معتبر نیست',
  })
  mobile!: string;
}
