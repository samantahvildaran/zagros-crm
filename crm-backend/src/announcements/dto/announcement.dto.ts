import {
  ArrayMaxSize,
  IsArray,
  IsIn,
  IsString,
  IsUUID,
  MaxLength,
  MinLength,
  ValidateIf,
} from 'class-validator';
export class PublishAnnouncementDto {
  @IsString() @MinLength(1) @MaxLength(200) title: string;
  @IsString() @MinLength(1) @MaxLength(20000) body: string;
  @IsIn(['all', 'selected']) audienceType: 'all' | 'selected';
  @ValidateIf((dto: PublishAnnouncementDto) => dto.audienceType === 'selected')
  @IsArray()
  @ArrayMaxSize(500)
  @IsUUID('4', { each: true })
  audienceUserIds: string[];
}
