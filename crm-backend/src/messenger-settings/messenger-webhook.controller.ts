import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Param,
  Post,
} from '@nestjs/common';
import { InvoiceShareService } from './invoice-share.service';

@Controller('messenger-webhooks')
export class MessengerWebhookController {
  constructor(private readonly invoiceShareService: InvoiceShareService) {}

  @Post(':platform/:webhookKey')
  @HttpCode(HttpStatus.OK)
  async receive(
    @Param('platform') platform: string,
    @Param('webhookKey') webhookKey: string,
    @Body() body: any,
  ) {
    try {
      await this.invoiceShareService.handleWebhook(platform, webhookKey, body);
    } catch {
      // Always acknowledge the platform webhook.
      // A failed delivery remains retryable by opening the same share link again.
    }

    return { ok: true };
  }
}
