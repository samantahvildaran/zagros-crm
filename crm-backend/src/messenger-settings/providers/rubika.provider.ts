import { Injectable } from '@nestjs/common';
import {
  BotIdentity,
  IncomingBotStart,
  MessengerProvider,
} from './messenger-provider.types';
import { readJsonResponse, remoteError } from './provider-http.util';

@Injectable()
export class RubikaProvider implements MessengerProvider {
  readonly platform = 'rubika' as const;

  private api(botToken: string, method: string) {
    return `https://botapi.rubika.ir/v3/${botToken}/${method}`;
  }

  private extractBot(data: any) {
    return data?.bot || data?.data?.bot || data?.result?.bot || null;
  }

  async getMe(botToken: string): Promise<BotIdentity> {
    const response = await fetch(this.api(botToken, 'getMe'), {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
    });

    const data: any = await readJsonResponse(response);
    const bot = this.extractBot(data);

    if (!response.ok || !bot) {
      throw new Error(
        remoteError(data, 'دریافت اطلاعات ربات روبیکا ناموفق بود'),
      );
    }

    return {
      username:
        String(bot.username || '')
          .trim()
          .replace(/^@+/, '') || undefined,
      name: String(bot.bot_title || bot.name || '').trim() || undefined,
      shareUrl: String(bot.share_url || '').trim() || undefined,
    };
  }

  async registerWebhook(botToken: string, webhookUrl: string) {
    const response = await fetch(this.api(botToken, 'updateBotEndpoints'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        url: webhookUrl,
        type: 'ReceiveUpdate',
      }),
    });

    const data: any = await readJsonResponse(response);

    if (!response.ok || data?.error || data?.status === 'ERROR') {
      throw new Error(remoteError(data, 'ثبت Webhook روبیکا ناموفق بود'));
    }
  }

  buildDeepLink(identity: BotIdentity, startToken: string) {
    if (!identity.shareUrl) {
      throw new Error('لینک اشتراک‌گذاری ربات روبیکا از getMe دریافت نشد');
    }

    try {
      const url = new URL(identity.shareUrl);
      url.searchParams.set('st', startToken);
      return url.toString();
    } catch {
      const separator = identity.shareUrl.includes('?') ? '&' : '?';

      return `${identity.shareUrl}${separator}st=${encodeURIComponent(
        startToken,
      )}`;
    }
  }

  parseIncomingStart(body: any): IncomingBotStart {
    // Official webhook payloads are wrapped as { update: ... } or
    // { inline_message: ... }. The direct-object fallbacks make the parser
    // tolerant of gateways/proxies that unwrap the payload.
    const update =
      body?.update ??
      (body?.chat_id && (body?.new_message || body?.updated_message)
        ? body
        : null);

    const inlineMessage =
      body?.inline_message ??
      (body?.chat_id && body?.aux_data && !body?.new_message ? body : null);

    const message = update?.new_message ?? update?.updated_message ?? null;

    const chatId =
      update?.chat_id ?? inlineMessage?.chat_id ?? message?.chat_id ?? null;

    const auxStartToken =
      message?.aux_data?.start_id ?? inlineMessage?.aux_data?.start_id ?? null;

    // Rubika does not guarantee that merely opening share_url?st=... creates
    // an update. Normally the user must interact with the bot. As a reliable
    // fallback we also accept the explicit command that CRM sends beside the
    // link: /start <secure-token>.
    const messageText = String(
      message?.text ?? inlineMessage?.text ?? '',
    ).trim();

    const commandMatch = messageText.match(
      /^\/start\s+([A-Za-z0-9_-]{8,64})$/i,
    );

    const startToken =
      auxStartToken !== null &&
      auxStartToken !== undefined &&
      String(auxStartToken).trim()
        ? String(auxStartToken).trim()
        : commandMatch?.[1] || null;

    return {
      chatId: chatId !== null && chatId !== undefined ? String(chatId) : null,
      startToken,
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

    if (!response.ok || data?.error || data?.status === 'ERROR') {
      throw new Error(remoteError(data, 'ارسال پیام روبیکا ناموفق بود'));
    }
  }

  private async uploadFile(
    botToken: string,
    type: 'Image' | 'File',
    file: Buffer,
    fileName: string,
    mimeType: string,
  ) {
    const requestResponse = await fetch(this.api(botToken, 'requestSendFile'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ type }),
    });

    const requestData: any = await readJsonResponse(requestResponse);

    const uploadUrl =
      requestData?.upload_url ||
      requestData?.data?.upload_url ||
      requestData?.result?.upload_url;

    if (!requestResponse.ok || !uploadUrl) {
      throw new Error(
        remoteError(requestData, 'دریافت آدرس آپلود فایل از روبیکا ناموفق بود'),
      );
    }

    const form = new FormData();

    form.append(
      'file',
      new Blob([Uint8Array.from(file)], { type: mimeType }),
      fileName,
    );

    const uploadResponse = await fetch(String(uploadUrl), {
      method: 'POST',
      body: form,
    });

    const uploadData: any = await readJsonResponse(uploadResponse);

    const fileId =
      uploadData?.file_id ||
      uploadData?.data?.file_id ||
      uploadData?.result?.file_id;

    if (!uploadResponse.ok || !fileId) {
      throw new Error(
        remoteError(uploadData, 'آپلود فایل در روبیکا ناموفق بود'),
      );
    }

    return String(fileId);
  }

  private async sendFile(
    botToken: string,
    chatId: string,
    fileId: string,
    text: string,
  ) {
    const response = await fetch(this.api(botToken, 'sendFile'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        file_id: fileId,
        text,
      }),
    });

    const data: any = await readJsonResponse(response);

    if (!response.ok || data?.error || data?.status === 'ERROR') {
      throw new Error(remoteError(data, 'ارسال فایل روبیکا ناموفق بود'));
    }
  }

  async sendInvoiceFiles(
    botToken: string,
    chatId: string,
    quoteId: number,
    jpg: Buffer,
    pdf: Buffer,
  ) {
    const jpgFileId = await this.uploadFile(
      botToken,
      'Image',
      jpg,
      `invoice-${quoteId}.jpg`,
      'image/jpeg',
    );

    await this.sendFile(
      botToken,
      chatId,
      jpgFileId,
      `تصویر پیش‌فاکتور #${quoteId}`,
    );

    const pdfFileId = await this.uploadFile(
      botToken,
      'File',
      pdf,
      `invoice-${quoteId}.pdf`,
      'application/pdf',
    );

    await this.sendFile(
      botToken,
      chatId,
      pdfFileId,
      `نسخه PDF پیش‌فاکتور #${quoteId}`,
    );
  }
}
