import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class SendMessageDto {
  @IsString({ message: 'متن پیام الزامی است' })
  @IsNotEmpty({ message: 'متن پیام الزامی است' })
  @MaxLength(4000, { message: 'متن پیام حداکثر ۴۰۰۰ کاراکتر است' })
  content: string;

  @IsOptional()
  @IsString()
  @MaxLength(128, { message: 'کلید تکرار حداکثر ۱۲۸ کاراکتر است' })
  idempotencyKey?: string;
}
