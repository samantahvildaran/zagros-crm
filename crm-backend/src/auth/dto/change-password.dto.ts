import { IsString, MinLength } from 'class-validator';

export class ChangePasswordDto {
  @IsString({ message: 'رمز عبور فعلی الزامی است' })
  currentPassword: string;

  @IsString({ message: 'رمز عبور جدید الزامی است' })
  @MinLength(6, { message: 'رمز عبور جدید باید حداقل ۶ کاراکتر باشد' })
  newPassword: string;
}
