import { Injectable } from '@nestjs/common';
import {
  BotIdentity,
  IncomingBotStart,
  MessengerProvider,
} from './messenger-provider.types';
import {
  parseStartCommand,
  readJsonResponse,
  remoteError,
} from './provider-http.util';

@Injectable()
export class TelegramProvider implements MessengerProvider {
  readonly platform = 'telegram' as const;

  private api(botToken: string, method: string) {
    return `https://api.telegram.org/bot${botToken}/${method}`;
  }

  async getMe(botToken: string): Promise<BotIdentity> {
    const response = await fetch(this.api(botToken, 'getMe'));
    const data: any = await readJsonResponse(response);

    if (!response.ok || data?.ok !== true || !data?.result) {
      throw new Error(
        remoteError(data, 'دریافت اطلاعات ربات تلگرام ناموفق بود'),
      );
    }

    return {
      username:
        String(data.result.username || '')
          .trim()
          .replace(/^@+/, '') || undefined,
      name:
        String(data.result.first_name || data.result.name || '').trim() ||
        undefined,
    };
  }

  async registerWebhook(botToken: string, webhookUrl: string) {
    const response = await fetch(this.api(botToken, 'setWebhook'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ url: webhookUrl }),
    });

    const data: any = await readJsonResponse(response);

    if (!response.ok || data?.ok !== true) {
      throw new Error(remoteError(data, 'ثبت Webhook تلگرام ناموفق بود'));
    }
  }

  buildDeepLink(identity: BotIdentity, startToken: string) {
    if (!identity.username) {
      throw new Error('نام کاربری ربات تلگرام مشخص نیست');
    }

    return `https://t.me/${encodeURIComponent(
      identity.username,
    )}?start=${encodeURIComponent(startToken)}`;
  }

  parseIncomingStart(body: any): IncomingBotStart {
    const message = body?.message;

    return {
      chatId:
        message?.chat?.id !== undefined && message?.chat?.id !== null
          ? String(message.chat.id)
          : null,
      startToken: parseStartCommand(message?.text),
    };
  }

  async sendText(botToken: string, chatId: string, text: string) {
    const response = await fetch(this.api(botToken, 'sendMessage'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text,
      }),
    });

    const data: any = await readJsonResponse(response);

    if (!response.ok || data?.ok !== true) {
      throw new Error(remoteError(data, 'ارسال پیام تلگرام ناموفق بود'));
    }
  }

  private async sendMultipart(
    botToken: string,
    method: 'sendPhoto' | 'sendDocument',
    field: 'photo' | 'document',
    chatId: string,
    file: Buffer,
    fileName: string,
    mimeType: string,
    caption: string,
  ) {
    const form = new FormData();

    form.append('chat_id', chatId);
    form.append('caption', caption);
    form.append(
      field,
      new Blob([Uint8Array.from(file)], { type: mimeType }),
      fileName,
    );

    const response = await fetch(this.api(botToken, method), {
      method: 'POST',
      body: form,
    });

    const data: any = await readJsonResponse(response);

    if (!response.ok || data?.ok !== true) {
      throw new Error(
        remoteError(
          data,
          `ارسال ${field === 'photo' ? 'تصویر' : 'PDF'} در تلگرام ناموفق بود`,
        ),
      );
    }
  }

  async sendInvoiceFiles(
    botToken: string,
    chatId: string,
    quoteId: number,
    jpg: Buffer,
    pdf: Buffer,
  ) {
    await this.sendMultipart(
      botToken,
      'sendPhoto',
      'photo',
      chatId,
      jpg,
      `invoice-${quoteId}.jpg`,
      'image/jpeg',
      `تصویر پیش‌فاکتور #${quoteId}`,
    );

    await this.sendMultipart(
      botToken,
      'sendDocument',
      'document',
      chatId,
      pdf,
      `invoice-${quoteId}.pdf`,
      'application/pdf',
      `نسخه PDF پیش‌فاکتور #${quoteId}`,
    );
  }
}
