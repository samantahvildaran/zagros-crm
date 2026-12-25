import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import {
  VoipChannelTechnology,
  VoipConnectionType,
} from '../entities/voip-connection.entity';

export class CreateVoipConnectionDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @IsEnum(VoipConnectionType)
  type: VoipConnectionType;

  @IsOptional()
  @IsBoolean()
  enabled?: boolean;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  host: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(65535)
  port?: number | null;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  username: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  secret: string;

  @IsOptional()
  @IsInt()
  @Min(1000)
  @Max(30000)
  timeoutMs?: number;

  @IsOptional()
  @IsEnum(VoipChannelTechnology)
  channelTechnology?: VoipChannelTechnology;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  dialContext?: string;

  @IsOptional()
  @IsBoolean()
  incomingEnabled?: boolean;

  @IsOptional()
  @IsBoolean()
  outgoingEnabled?: boolean;

  @IsOptional()
  @IsBoolean()
  popupEnabled?: boolean;

  @IsOptional()
  @IsBoolean()
  callHistoryEnabled?: boolean;

  @IsOptional()
  @IsBoolean()
  autoLookupCustomer?: boolean;

  @IsOptional()
  @IsBoolean()
  allowCreateUnknownCustomer?: boolean;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(100)
  @IsString({ each: true })
  extensions?: string[];
}

export class UpdateVoipConnectionDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name?: string;

  @IsOptional()
  @IsEnum(VoipConnectionType)
  type?: VoipConnectionType;

  @IsOptional()
  @IsBoolean()
  enabled?: boolean;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  host?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(65535)
  port?: number | null;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  username?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  secret?: string;

  @IsOptional()
  @IsInt()
  @Min(1000)
  @Max(30000)
  timeoutMs?: number;

  @IsOptional()
  @IsEnum(VoipChannelTechnology)
  channelTechnology?: VoipChannelTechnology;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  dialContext?: string;

  @IsOptional()
  @IsBoolean()
  incomingEnabled?: boolean;

  @IsOptional()
  @IsBoolean()
  outgoingEnabled?: boolean;

  @IsOptional()
  @IsBoolean()
  popupEnabled?: boolean;

  @IsOptional()
  @IsBoolean()
  callHistoryEnabled?: boolean;

  @IsOptional()
  @IsBoolean()
  autoLookupCustomer?: boolean;

  @IsOptional()
  @IsBoolean()
  allowCreateUnknownCustomer?: boolean;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(100)
  @IsString({ each: true })
  extensions?: string[];
}

export class AdminUpsertVoipConnectionDto extends UpdateVoipConnectionDto {}

export class TestVoipConnectionDto {
  @IsEnum(VoipConnectionType)
  type: VoipConnectionType;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  host: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(65535)
  port?: number | null;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  username: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  secret: string;

  @IsOptional()
  @IsInt()
  @Min(1000)
  @Max(30000)
  timeoutMs?: number;
}

export class PlaceVoipCallDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  @Matches(/^[0-9]{1,20}$/, {
    message: 'داخلی فقط می‌تواند شامل عدد باشد',
  })
  extension: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(32)
  @Matches(/^[0-9+*#]{2,32}$/, {
    message: 'شماره مقصد معتبر نیست',
  })
  destination: string;
}
