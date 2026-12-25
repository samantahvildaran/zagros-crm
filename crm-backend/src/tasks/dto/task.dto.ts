import {
  IsBoolean,
  IsDateString,
  IsIn,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  MinLength,
  ValidateIf,
} from 'class-validator';

const optionalNonEmpty = () =>
  ValidateIf(
    (_object, value: unknown) =>
      value !== '' && value !== null && value !== undefined,
  );
export class CreateTaskDto {
  @IsString() @MinLength(1) @MaxLength(250) title: string;
  @IsOptional() @IsString() @MaxLength(5000) description?: string;
  @IsDateString() startAt: string;
  @IsOptional() @IsDateString() endAt?: string;
  @IsOptional() @IsBoolean() allDay?: boolean;
  @IsOptional() @IsIn(['low', 'medium', 'high', 'urgent']) priority?: string;
  @optionalNonEmpty()
  @IsOptional()
  @IsUUID('4', { message: 'شناسه مسئول معتبر نیست' })
  assignedUserId?: string;
  @optionalNonEmpty()
  @IsOptional()
  @IsUUID('4', { message: 'وضعیت فعالیت معتبر نیست' })
  activityStatusDefinitionId?: string;
  @optionalNonEmpty()
  @IsOptional()
  @IsUUID('4', { message: 'مشتری انتخاب‌شده معتبر نیست' })
  customerId?: string;
  @optionalNonEmpty()
  @IsOptional()
  @IsUUID('4', { message: 'سرنخ انتخاب‌شده معتبر نیست' })
  leadId?: string;
  @optionalNonEmpty()
  @IsOptional()
  @IsUUID('4', { message: 'کمپین انتخاب‌شده معتبر نیست' })
  campaignId?: string;
}
export class UpdateTaskDto {
  @IsOptional() @IsString() @MinLength(1) @MaxLength(250) title?: string;
  @IsOptional() @IsString() @MaxLength(5000) description?: string;
  @IsOptional() @IsDateString() startAt?: string;
  @IsOptional() @IsDateString() endAt?: string;
  @IsOptional() @IsBoolean() allDay?: boolean;
  @IsOptional() @IsIn(['low', 'medium', 'high', 'urgent']) priority?: string;
  @optionalNonEmpty()
  @IsOptional()
  @IsUUID('4', { message: 'شناسه مسئول معتبر نیست' })
  assignedUserId?: string;
  @optionalNonEmpty()
  @IsOptional()
  @IsUUID('4', { message: 'وضعیت فعالیت معتبر نیست' })
  activityStatusDefinitionId?: string;
  @optionalNonEmpty()
  @IsOptional()
  @IsUUID('4', { message: 'مشتری انتخاب‌شده معتبر نیست' })
  customerId?: string;
  @optionalNonEmpty()
  @IsOptional()
  @IsUUID('4', { message: 'سرنخ انتخاب‌شده معتبر نیست' })
  leadId?: string;
  @optionalNonEmpty()
  @IsOptional()
  @IsUUID('4', { message: 'کمپین انتخاب‌شده معتبر نیست' })
  campaignId?: string;
}
export class ReassignTaskDto {
  @IsUUID() assignedUserId: string;
}

export class AdminCreateTaskDto extends CreateTaskDto {
  @IsOptional()
  @IsUUID('4', { message: 'شناسه ایجادکننده معتبر نیست' })
  createdByUserId?: string;
}

export type TaskListQuery = {
  page?: string;
  limit?: string;
  scope?: string;
  userId?: string;
  assigneeId?: string;
  completion?: string;
  status?: string;
  search?: string;
  from?: string;
  to?: string;
  customerId?: string;
  leadId?: string;
};
