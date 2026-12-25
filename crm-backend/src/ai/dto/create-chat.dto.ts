import { IsString, IsOptional, MaxLength } from 'class-validator';

export class CreateChatDto {
  @IsString()
  @IsOptional()
  @MaxLength(255, { message: 'عنوان باید حداکثر ۲۵۵ کاراکتر باشد' })
  title?: string;

  @IsString()
  @IsOptional()
  model?: string;
}
