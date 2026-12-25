import type { MessengerPlatform } from '../entities/messenger-setting.entity';

export type BotIdentity = {
  username?: string;
  name?: string;
  shareUrl?: string;
};

export type IncomingBotStart = {
  chatId: string | null;
  startToken: string | null;
};

export interface MessengerProvider {
  readonly platform: MessengerPlatform;

  getMe(botToken: string): Promise<BotIdentity>;
  registerWebhook(botToken: string, webhookUrl: string): Promise<void>;
  buildDeepLink(identity: BotIdentity, startToken: string): string;
  parseIncomingStart(body: any): IncomingBotStart;
  sendText(botToken: string, chatId: string, text: string): Promise<void>;
  sendInvoiceFiles(
    botToken: string,
    chatId: string,
    quoteId: number,
    jpg: Buffer,
    pdf: Buffer,
  ): Promise<void>;
}
