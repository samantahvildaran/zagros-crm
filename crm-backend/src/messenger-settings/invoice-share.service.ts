import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { createHash, randomBytes, randomUUID } from 'crypto';
import { mkdir, readFile, rm, writeFile } from 'fs/promises';
import { dirname, join, resolve } from 'path';
import { IsNull, LessThan, Repository } from 'typeorm';
import { SalesQuote } from '../admin/catalog.entities';
import { InvoiceShareToken } from './entities/invoice-share-token.entity';
import type { MessengerPlatform } from './entities/messenger-setting.entity';
import { MessengerSettingsService } from './messenger-settings.service';
import { MessengerProviderRegistry } from './providers/messenger-provider.registry';

type UploadedInvoiceFile = {
  buffer: Buffer;
  mimetype: string;
  size: number;
  originalname?: string;
};

type InvoiceShareFiles = {
  jpg?: UploadedInvoiceFile[];
  pdf?: UploadedInvoiceFile[];
};

@Injectable()
export class InvoiceShareService {
  constructor(
    @InjectRepository(InvoiceShareToken)
    private readonly shares: Repository<InvoiceShareToken>,
    @InjectRepository(SalesQuote)
    private readonly quotes: Repository<SalesQuote>,
    private readonly settingsService: MessengerSettingsService,
    private readonly providers: MessengerProviderRegistry,
    private readonly configService: ConfigService,
  ) {}

  private tokenHash(token: string) {
    return createHash('sha256').update(token).digest('hex');
  }

  private ttlMinutes() {
    const raw = Number(
      this.configService.get('INVOICE_SHARE_TTL_MINUTES') || 60,
    );

    if (!Number.isFinite(raw)) return 60;

    return Math.min(1440, Math.max(5, Math.trunc(raw)));
  }

  private storageRoot() {
    const configured = this.configService
      .get<string>('INVOICE_SHARE_STORAGE_DIR')
      ?.trim();

    return configured
      ? resolve(configured)
      : resolve(process.cwd(), 'storage', 'invoice-shares');
  }

  private validateFile(
    file: UploadedInvoiceFile | undefined,
    expectedMime: string,
    label: string,
  ) {
    if (!file?.buffer?.length) {
      throw new BadRequestException(`${label} پیش‌فاکتور ارسال نشده است`);
    }

    if (file.mimetype !== expectedMime) {
      throw new BadRequestException(`فرمت ${label} پیش‌فاکتور معتبر نیست`);
    }

    const maxBytes = 15 * 1024 * 1024;

    if (file.size > maxBytes || file.buffer.length > maxBytes) {
      throw new BadRequestException(
        `حجم ${label} پیش‌فاکتور بیش از حد مجاز است`,
      );
    }
  }

  private async deleteShareFiles(
    share: Pick<InvoiceShareToken, 'jpgPath' | 'pdfPath'>,
  ) {
    const paths = [share.jpgPath, share.pdfPath].filter(Boolean);

    for (const filePath of paths) {
      try {
        await rm(filePath, { force: true });
      } catch {
        // File may already be gone.
      }
    }

    if (paths[0]) {
      try {
        await rm(dirname(paths[0]), {
          recursive: true,
          force: true,
        });
      } catch {
        // Directory cleanup is best effort.
      }
    }
  }

  private async cleanupExpired() {
    const expired = await this.shares.find({
      where: {
        expiresAt: LessThan(new Date()),
        usedAt: IsNull(),
      },
      take: 50,
    });

    for (const share of expired) {
      await this.deleteShareFiles(share);
      await this.shares.remove(share);
    }
  }

  private async invalidatePrevious(
    ownerId: string,
    quoteId: number,
    platform: MessengerPlatform,
  ) {
    const rows = await this.shares.find({
      where: {
        ownerId,
        quoteId,
        platform,
        usedAt: IsNull(),
      },
    });

    for (const row of rows) {
      await this.deleteShareFiles(row);
      await this.shares.remove(row);
    }
  }

  async createShare(
    ownerId: string,
    rawQuoteId: unknown,
    rawPlatform: string,
    files: InvoiceShareFiles,
  ) {
    await this.cleanupExpired();

    const quoteId = Number(rawQuoteId);

    if (!Number.isInteger(quoteId) || quoteId <= 0) {
      throw new BadRequestException('شناسه پیش‌فاکتور نامعتبر است');
    }

    const jpg = files?.jpg?.[0];
    const pdf = files?.pdf?.[0];

    this.validateFile(jpg, 'image/jpeg', 'JPG');
    this.validateFile(pdf, 'application/pdf', 'PDF');

    const runtime = await this.settingsService.getActiveRuntimeSetting(
      ownerId,
      rawPlatform,
    );

    const platform = runtime.setting.platform;

    const quote = await this.quotes.findOne({
      where: {
        id: quoteId,
        ownerId,
      },
    });

    if (!quote) {
      throw new NotFoundException('پیش‌فاکتور برای این حساب پیدا نشد');
    }

    await this.settingsService.ensureWebhookRegistered(
      runtime.setting,
      runtime.token,
    );

    await this.invalidatePrevious(ownerId, quoteId, platform);

    const rawToken = randomBytes(24).toString('base64url');

    const deepLink = await this.settingsService.buildDeepLink(
      runtime.setting,
      runtime.token,
      rawToken,
    );

    const folderName = randomUUID();
    const dir = join(this.storageRoot(), folderName);

    const jpgPath = join(dir, 'invoice.jpg');
    const pdfPath = join(dir, 'invoice.pdf');

    await mkdir(dir, { recursive: true });

    try {
      await Promise.all([
        writeFile(jpgPath, jpg!.buffer),
        writeFile(pdfPath, pdf!.buffer),
      ]);

      const expiresAt = new Date(Date.now() + this.ttlMinutes() * 60_000);

      const share = this.shares.create({
        ownerId,
        quoteId,
        platform,
        tokenHash: this.tokenHash(rawToken),
        jpgPath,
        pdfPath,
        expiresAt,
        processingAt: null,
        usedAt: null,
        chatId: null,
        lastError: null,
      });

      await this.shares.save(share);

      return {
        platform,
        deepLink,
        expiresAt: expiresAt.toISOString(),
        manualStartCommand: platform === 'rubika' ? `/start ${rawToken}` : null,
      };
    } catch (error) {
      await rm(dir, {
        recursive: true,
        force: true,
      }).catch(() => undefined);

      throw error;
    }
  }

  private processingIsFresh(value: Date | null) {
    if (!value) return false;

    return Date.now() - value.getTime() < 2 * 60_000;
  }

  async handleWebhook(rawPlatform: string, webhookKey: string, body: any) {
    const runtime = await this.settingsService.getRuntimeByWebhookKey(
      rawPlatform,
      webhookKey,
    );

    if (!runtime) {
      return;
    }

    const provider = this.providers.get(runtime.setting.platform);

    const incoming = provider.parseIncomingStart(body);

    if (!incoming.chatId) {
      return;
    }

    if (!incoming.startToken) {
      const message =
        runtime.setting.platform === 'rubika'
          ? 'برای دریافت پیش‌فاکتور، از لینک اختصاصی فروشنده وارد ربات شوید و روی «شروع» بزنید. اگر فایل ارسال نشد، دستور /start که همراه لینک برای شما ارسال شده است را داخل ربات بفرستید.'
          : 'برای دریافت پیش‌فاکتور، از لینک اختصاصی ارسال‌شده توسط فروشنده وارد ربات شوید.';

      await provider
        .sendText(runtime.token, incoming.chatId, message)
        .catch(() => undefined);

      return;
    }

    const startToken = String(incoming.startToken).trim();

    if (!/^[A-Za-z0-9_-]{8,64}$/.test(startToken)) {
      await provider
        .sendText(runtime.token, incoming.chatId, 'لینک پیش‌فاکتور معتبر نیست.')
        .catch(() => undefined);

      return;
    }

    const share = await this.shares.findOne({
      where: {
        ownerId: runtime.setting.userId,
        platform: runtime.setting.platform,
        tokenHash: this.tokenHash(startToken),
      },
    });

    if (!share) {
      await provider
        .sendText(
          runtime.token,
          incoming.chatId,
          'لینک پیش‌فاکتور معتبر نیست یا منقضی شده است.',
        )
        .catch(() => undefined);

      return;
    }

    if (share.usedAt) {
      return;
    }

    if (share.expiresAt.getTime() <= Date.now()) {
      await this.deleteShareFiles(share);
      await this.shares.remove(share);

      await provider
        .sendText(
          runtime.token,
          incoming.chatId,
          'مهلت استفاده از لینک پیش‌فاکتور به پایان رسیده است. لطفاً لینک جدید دریافت کنید.',
        )
        .catch(() => undefined);

      return;
    }

    if (this.processingIsFresh(share.processingAt)) {
      return;
    }

    const quote = await this.quotes.findOne({
      where: {
        id: share.quoteId,
        ownerId: share.ownerId,
      },
    });

    if (!quote) {
      await provider
        .sendText(
          runtime.token,
          incoming.chatId,
          'این پیش‌فاکتور دیگر در دسترس نیست.',
        )
        .catch(() => undefined);

      return;
    }

    share.processingAt = new Date();
    share.chatId = incoming.chatId;
    share.lastError = null;

    await this.shares.save(share);

    try {
      const [jpg, pdf] = await Promise.all([
        readFile(share.jpgPath),
        readFile(share.pdfPath),
      ]);

      await provider.sendText(
        runtime.token,
        incoming.chatId,
        `پیش‌فاکتور #${share.quoteId} آماده است. فایل تصویر و PDF در ادامه ارسال می‌شود.`,
      );

      await provider.sendInvoiceFiles(
        runtime.token,
        incoming.chatId,
        share.quoteId,
        jpg,
        pdf,
      );

      share.usedAt = new Date();
      share.processingAt = null;
      share.chatId = incoming.chatId;
      share.lastError = null;

      await this.shares.save(share);
      await this.deleteShareFiles(share);
    } catch (error: any) {
      share.processingAt = null;
      share.lastError = String(
        error?.message || 'ارسال فایل پیش‌فاکتور ناموفق بود',
      ).slice(0, 2000);

      await this.shares.save(share);

      await provider
        .sendText(
          runtime.token,
          incoming.chatId,
          'ارسال فایل پیش‌فاکتور با خطا روبه‌رو شد. لطفاً دوباره همین لینک را باز کنید.',
        )
        .catch(() => undefined);

      throw error;
    }
  }
}
