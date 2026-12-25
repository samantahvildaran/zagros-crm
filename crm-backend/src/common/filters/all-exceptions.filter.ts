import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger('ExceptionFilter');

  private validationMessage(message: unknown) {
    const value = typeof message === 'string' ? message.trim() : '';
    if (!value || /[\u0600-\u06ff]/.test(value)) return value;
    const key = value.match(/^[A-Za-z][A-Za-z0-9_]*/)?.[0] || '';
    const labels: Record<string, string> = {
      title: 'عنوان',
      description: 'توضیحات',
      startAt: 'زمان شروع',
      endAt: 'زمان پایان',
      assignedUserId: 'مسئول',
      activityTypeDefinitionId: 'نوع فعالیت',
      activityStatusDefinitionId: 'وضعیت فعالیت',
      customerId: 'مشتری',
      leadId: 'سرنخ',
      campaignId: 'کمپین',
      recipientIds: 'گیرندگان',
      scheduledAt: 'زمان ارسال',
    };
    const label = labels[key] || 'مقدار واردشده';
    if (/must be a UUID/i.test(value)) return `${label} معتبر نیست.`;
    if (/must be an ISO 8601 date string/i.test(value))
      return `${label} باید تاریخ و زمان معتبر باشد.`;
    if (/should not be empty|must be longer than or equal to 1/i.test(value))
      return `${label} الزامی است.`;
    if (/must be a string/i.test(value))
      return `${label} باید به‌صورت متن وارد شود.`;
    if (/must be one of the following values/i.test(value))
      return `${label} خارج از گزینه‌های مجاز است.`;
    if (/must be shorter than or equal to/i.test(value))
      return `${label} بیش از حد طولانی است.`;
    return 'یکی از مقادیر فرم معتبر نیست؛ لطفاً فیلدهای مشخص‌شده را بررسی کنید.';
  }

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const body = exception.getResponse();

      if (typeof body === 'string') {
        response.status(status).json({ message: body, statusCode: status });
        return;
      }
      const payload = body as Record<string, unknown>;
      const messages = Array.isArray(payload.message)
        ? payload.message.map((item) => this.validationMessage(item))
        : payload.message;
      response.status(status).json({ ...payload, message: messages });
      return;
    }

    this.logger.error(
      exception instanceof Error ? exception.stack : String(exception),
    );

    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: 'خطایی در سرور رخ داد. لطفاً دوباره تلاش کنید.',
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
    });
  }
}
