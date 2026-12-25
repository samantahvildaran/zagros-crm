import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from 'crypto';
import { Repository } from 'typeorm';
import {
  MessengerPlatform,
  MessengerSetting,
} from './entities/messenger-setting.entity';
import { MessengerProviderRegistry } from './providers/messenger-provider.registry';

const PLATFORMS: MessengerPlatform[] = ['telegram', 'bale', 'rubika'];

type UpdateMessengerSettingInput = {
  enabled?: boolean;
  botUsername?: string | null;
  botToken?: string;
  clearToken?: boolean;
};

@Injectable()
export class MessengerSettingsService {
  constructor(
    @InjectRepository(MessengerSetting)
    private readonly settingsRepository: Repository<MessengerSetting>,
    private readonly configService: ConfigService,
    private readonly providers: MessengerProviderRegistry,
  ) {}

  private normalizePlatform(value: string): MessengerPlatform {
    const platform = String(value || '')
      .trim()
      .toLowerCase() as MessengerPlatform;

    if (!PLATFORMS.includes(platform)) {
      throw new BadRequestException('پیام‌رسان نامعتبر است');
    }

    return platform;
  }

  private cryptoKey() {
    const secret =
      this.configService.get<string>('MESSENGER_SETTINGS_SECRET')?.trim() ||
      this.configService.get<string>('JWT_SECRET')?.trim();

    if (!secret || secret.length < 16) {
      throw new BadRequestException(
        'کلید رمزنگاری تنظیمات پیام‌رسان در سرور پیکربندی نشده است',
      );
    }

    return createHash('sha256').update(secret).digest();
  }

  private encrypt(value: string) {
    const iv = randomBytes(12);
    const cipher = createCipheriv('aes-256-gcm', this.cryptoKey(), iv);

    const encrypted = Buffer.concat([
      cipher.update(value, 'utf8'),
      cipher.final(),
    ]);

    const tag = cipher.getAuthTag();

    return [
      iv.toString('base64url'),
      tag.toString('base64url'),
      encrypted.toString('base64url'),
    ].join('.');
  }

  private decrypt(value: string) {
    const [ivRaw, tagRaw, encryptedRaw] = value.split('.');

    if (!ivRaw || !tagRaw || !encryptedRaw) {
      throw new BadRequestException('توکن ذخیره‌شده قابل پردازش نیست');
    }

    const decipher = createDecipheriv(
      'aes-256-gcm',
      this.cryptoKey(),
      Buffer.from(ivRaw, 'base64url'),
    );

    decipher.setAuthTag(Buffer.from(tagRaw, 'base64url'));

    return Buffer.concat([
      decipher.update(Buffer.from(encryptedRaw, 'base64url')),
      decipher.final(),
    ]).toString('utf8');
  }

  private newWebhookKey() {
    return randomBytes(24).toString('base64url');
  }

  private async ensureWebhookKey(setting: MessengerSetting) {
    if (setting.webhookKey) {
      return setting;
    }

    setting.webhookKey = this.newWebhookKey();

    return this.settingsRepository.save(setting);
  }

  private webhookBaseUrl() {
    const base = this.configService
      .get<string>('MESSENGER_WEBHOOK_BASE_URL')
      ?.trim()
      .replace(/\/+$/, '');

    return base || null;
  }

  private webhookUrl(setting: MessengerSetting) {
    const base = this.webhookBaseUrl();

    if (!base || !setting.webhookKey) {
      return null;
    }

    return `${base}/messenger-webhooks/${setting.platform}/${setting.webhookKey}`;
  }

  private serialize(setting: MessengerSetting) {
    return {
      platform: setting.platform,
      enabled: setting.enabled,
      botUsername: setting.botUsername || '',
      tokenConfigured: Boolean(setting.botTokenEncrypted),
      tokenHint: setting.tokenLast4 || null,
      webhookUrl: this.webhookUrl(setting),
      lastTestOk: setting.lastTestOk,
      lastTestAt: setting.lastTestAt,
      lastError: setting.lastError,
      updatedAt: setting.updatedAt,
    };
  }

  private empty(platform: MessengerPlatform) {
    return {
      platform,
      enabled: false,
      botUsername: '',
      tokenConfigured: false,
      tokenHint: null,
      webhookUrl: null,
      lastTestOk: null,
      lastTestAt: null,
      lastError: null,
      updatedAt: null,
    };
  }

  async listForUser(userId: string) {
    const rows = await this.settingsRepository.find({
      where: { userId },
    });

    for (let index = 0; index < rows.length; index += 1) {
      if (!rows[index].webhookKey) {
        rows[index] = await this.ensureWebhookKey(rows[index]);
      }
    }

    const map = new Map(rows.map((row) => [row.platform, row]));

    return PLATFORMS.map((platform) => {
      const row = map.get(platform);

      return row ? this.serialize(row) : this.empty(platform);
    });
  }

  async update(
    userId: string,
    rawPlatform: string,
    body: UpdateMessengerSettingInput,
  ) {
    const platform = this.normalizePlatform(rawPlatform);

    let row = await this.settingsRepository.findOne({
      where: { userId, platform },
    });

    if (!row) {
      row = this.settingsRepository.create({
        userId,
        platform,
        enabled: false,
        botUsername: null,
        botTokenEncrypted: null,
        tokenLast4: null,
        webhookKey: this.newWebhookKey(),
        lastTestOk: null,
        lastTestAt: null,
        lastError: null,
      });
    } else if (!row.webhookKey) {
      row.webhookKey = this.newWebhookKey();
    }

    if (body.botUsername !== undefined) {
      row.botUsername =
        String(body.botUsername || '')
          .trim()
          .replace(/^@+/, '') || null;
    }

    if (body.clearToken === true) {
      row.botTokenEncrypted = null;
      row.tokenLast4 = null;
      row.enabled = false;
      row.lastTestOk = null;
      row.lastTestAt = null;
      row.lastError = null;
    }

    const token = String(body.botToken || '').trim();

    if (token) {
      row.botTokenEncrypted = this.encrypt(token);
      row.tokenLast4 = token.slice(-4);
      row.lastTestOk = null;
      row.lastTestAt = null;
      row.lastError = null;
    }

    if (body.enabled !== undefined) {
      const shouldEnable = Boolean(body.enabled);

      if (shouldEnable && !row.botTokenEncrypted) {
        throw new BadRequestException(
          'برای فعال‌کردن پیام‌رسان ابتدا Bot Token را وارد کنید',
        );
      }

      row.enabled = shouldEnable;
    }

    const saved = await this.settingsRepository.save(row);

    return this.serialize(saved);
  }

  private async getConfigured(userId: string, rawPlatform: string) {
    const platform = this.normalizePlatform(rawPlatform);

    let row = await this.settingsRepository.findOne({
      where: { userId, platform },
    });

    if (!row || !row.botTokenEncrypted) {
      throw new NotFoundException(
        'Bot Token برای این پیام‌رسان تنظیم نشده است',
      );
    }

    row = await this.ensureWebhookKey(row);

    const encryptedToken = row.botTokenEncrypted;

    if (!encryptedToken) {
      throw new NotFoundException(
        'Bot Token برای این پیام‌رسان تنظیم نشده است',
      );
    }

    return {
      platform,
      row,
      token: this.decrypt(encryptedToken),
    };
  }

  async getActiveRuntimeSetting(userId: string, rawPlatform: string) {
    const configured = await this.getConfigured(userId, rawPlatform);

    if (!configured.row.enabled) {
      throw new BadRequestException('این پیام‌رسان در تنظیمات غیرفعال است');
    }

    return {
      setting: configured.row,
      token: configured.token,
    };
  }

  async getRuntimeByWebhookKey(rawPlatform: string, webhookKey: string) {
    let platform: MessengerPlatform;

    try {
      platform = this.normalizePlatform(rawPlatform);
    } catch {
      return null;
    }

    const key = String(webhookKey || '').trim();

    if (!key) return null;

    const row = await this.settingsRepository.findOne({
      where: {
        platform,
        webhookKey: key,
        enabled: true,
      },
    });

    const encryptedToken = row?.botTokenEncrypted;

    if (!row || !encryptedToken) {
      return null;
    }

    return {
      setting: row,
      token: this.decrypt(encryptedToken),
    };
  }

  async ensureWebhookRegistered(setting: MessengerSetting, botToken: string) {
    const freshSetting = await this.ensureWebhookKey(setting);

    const url = this.webhookUrl(freshSetting);

    if (!url) {
      throw new BadRequestException(
        'MESSENGER_WEBHOOK_BASE_URL در Backend تنظیم نشده است',
      );
    }

    if (!/^https:\/\//i.test(url)) {
      throw new BadRequestException('آدرس Webhook باید عمومی و با HTTPS باشد');
    }

    const provider = this.providers.get(freshSetting.platform);

    await provider.registerWebhook(botToken, url);

    return url;
  }

  async buildDeepLink(
    setting: MessengerSetting,
    botToken: string,
    startToken: string,
  ) {
    const provider = this.providers.get(setting.platform);

    const identity = await provider.getMe(botToken);

    const username = String(identity.username || '')
      .trim()
      .replace(/^@+/, '');

    if (username && username !== setting.botUsername) {
      setting.botUsername = username;
      await this.settingsRepository.save(setting);
    }

    return provider.buildDeepLink(identity, startToken);
  }

  async testConnection(userId: string, rawPlatform: string) {
    const { platform, row, token } = await this.getConfigured(
      userId,
      rawPlatform,
    );

    const provider = this.providers.get(platform);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10_000);

    try {
      const identity = await Promise.race([
        provider.getMe(token),
        new Promise<never>((_, reject) => {
          controller.signal.addEventListener(
            'abort',
            () => {
              const error = new Error('زمان پاسخ Bot API به پایان رسید');
              error.name = 'AbortError';
              reject(error);
            },
            { once: true },
          );
        }),
      ]);

      const username = String(identity.username || '')
        .trim()
        .replace(/^@+/, '');

      if (username) {
        row.botUsername = username;
      }

      if (row.enabled) {
        await this.ensureWebhookRegistered(row, token);
      }

      row.lastTestOk = true;
      row.lastTestAt = new Date();
      row.lastError = null;

      const saved = await this.settingsRepository.save(row);

      return {
        data: this.serialize(saved),
        bot: {
          username: username || saved.botUsername || undefined,
          name: identity.name,
        },
      };
    } catch (error: any) {
      const message =
        error?.name === 'AbortError'
          ? 'زمان پاسخ Bot API به پایان رسید'
          : String(error?.message || 'ارتباط با Bot API برقرار نشد');

      row.lastTestOk = false;
      row.lastTestAt = new Date();
      row.lastError = message.slice(0, 1000);

      await this.settingsRepository.save(row);

      throw new BadRequestException(message);
    } finally {
      clearTimeout(timeout);
    }
  }
}
