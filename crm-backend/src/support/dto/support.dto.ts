import {
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateTicketDto {
  @IsString() @IsNotEmpty() @MaxLength(200) title: string;
  @IsString() @IsNotEmpty() @MaxLength(10000) body: string;
  @IsOptional() @IsString() @MaxLength(150) customer_name?: string;
  @IsOptional() @IsEmail() @MaxLength(254) customer_email?: string;
  @IsOptional() @IsString() @MaxLength(80) tag?: string;
  @IsOptional() @IsString() @MaxLength(80) department?: string;
  @IsOptional() @IsIn(['کم', 'متوسط', 'زیاد', 'فوری']) priority?: string;
}

export class ReplyTicketDto {
  @IsString() @IsNotEmpty() @MaxLength(10000) body: string;
  @IsOptional() @IsString() @MaxLength(150) sender_name?: string;
}
