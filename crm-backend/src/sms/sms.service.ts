import {
  BadRequestException,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThan, Repository } from 'typeorm';
import { UpdateSmsSettingsDto } from './dto/sms-settings.dto';
import { SmsConnectionStatus, SmsSetting } from './entities/sms-setting.entity';
import { OtpCode } from './entities/otp.entity';
import { IranPayamakProvider } from './providers/faraz-sms.provider';
import { KavenegarProvider } from './providers/kavenegar.provider';
import { SmsIrProvider } from './providers/sms-ir.provider';
import {
  DEFAULT_SMS_TEMPLATES,
  SmsEventKey,
  SmsProviderAdapter,
  SmsProviderConfig,
  SmsProviderResult,
  SmsProviderType,
  SmsTemplatesConfig,
} from './providers/sms-provider.types';
import { SmsCryptoService } from './services/sms-crypto.service';

type SmsRuntimeSettings = {
  enabled: boolean;
  provider: SmsProviderType;
  providerConfig: SmsProviderConfig;
  templates: SmsTemplatesConfig;
  salesManagerMobile: string | null;
  dailyReportTime: string;
  timezone: string;
};

export type SmsSendResult = SmsProviderResult & {
  skipped?: boolean;
  skipReason?: string;
};

@Injectable()
export class SmsService {
  private readonly logger = new Logger(SmsService.name);

  constructor(
    private readonly configService: ConfigService,
    private readonly crypto: SmsCryptoService,
    private readonly iranPayamakProvider: IranPayamakProvider,
    private readonly kavenegarProvider: KavenegarProvider,
    private readonly smsIrProvider: SmsIrProvider,

    @InjectRepository(OtpCode)
    private readonly otpRepository: Repository<OtpCode>,

    @InjectRepository(SmsSetting)
    private readonly settingsRepository: Repository<SmsSetting>,
  ) {}

  // ---------------------------------------------------------------------------
  // Public application-facing API
  // ---------------------------------------------------------------------------

  /**
   * Generic simple SMS entry-point for every module in the application.
   * Business modules must use this service and must not call provider APIs directly.
   */
  async send(input: {
    mobile: string;
    message: string;
  }): Promise<SmsSendResult> {
    const runtime = await this.getRuntimeSettings();

    if (!runtime.enabled) {
      return this.skippedResult(runtime.provider, 'sms_system_disabled');
    }

    const mobile = this.normalizeAndValidateMobile(input.mobile);
    const message = String(input.message || '').trim();

    if (!message) {
      throw new BadRequestException('متن پیامک خالی است');
    }

    return this.getProvider(runtime.provider).sendSimple(
      runtime.providerConfig,
      { mobile, message },
    );
  }

  /**
   * Generic provider-pattern entry-point for future modules.
   */
  async sendTemplate(input: {
    mobile: string;
    patternCode: string;
    variables: Record<string, unknown>;
    variableOrder?: string[];
  }): Promise<SmsSendResult> {
    const runtime = await this.getRuntimeSettings();

    if (!runtime.enabled) {
      return this.skippedResult(runtime.provider, 'sms_system_disabled');
    }

    const mobile = this.normalizeAndValidateMobile(input.mobile);
    const patternCode = String(input.patternCode || '').trim();

    if (!patternCode) {
      throw new BadRequestException('کد پترن پیامک الزامی است');
    }

    return this.getProvider(runtime.provider).sendPattern(
      runtime.providerConfig,
      {
        mobile,
        patternCode,
        variables: this.toStringVariables(input.variables),
        variableOrder: input.variableOrder,
      },
    );
  }

  /**
   * Central event-based API used by CRM features such as quote, birthday, etc.
   */
  async sendEvent(
    event: SmsEventKey,
    input: {
      mobile: string;
      variables?: Record<string, unknown>;
      message?: string;
    },
  ): Promise<SmsSendResult> {
    const runtime = await this.getRuntimeSettings();

    if (!runtime.enabled) {
      return this.skippedResult(runtime.provider, 'sms_system_disabled');
    }

    const template = runtime.templates[event];

    if (!template?.enabled) {
      return this.skippedResult(runtime.provider, `event_disabled:${event}`);
    }

    const mobile = this.normalizeAndValidateMobile(input.mobile);
    const variables = this.toStringVariables(input.variables || {});

    if (template.patternCode.trim()) {
      return this.getProvider(runtime.provider).sendPattern(
        runtime.providerConfig,
        {
          mobile,
          patternCode: template.patternCode.trim(),
          variables,
          variableOrder: template.variableOrder,
        },
      );
    }

    const message =
      String(input.message || '').trim() ||
      this.renderTemplate(template.messageTemplate, variables).trim();

    if (!message) {
      throw new BadRequestException(
        `برای رویداد ${event} نه پترن و نه متن پیام تنظیم نشده است`,
      );
    }

    return this.getProvider(runtime.provider).sendSimple(
      runtime.providerConfig,
      { mobile, message },
    );
  }

  // ---------------------------------------------------------------------------
  // Backward-compatible methods already used by Auth/Messaging
  // ---------------------------------------------------------------------------

  async sendOtp(
    mobile: string,
    purpose: string = 'register',
  ): Promise<{ success: boolean; code: string }> {
    const code = this.generateOtpCode();
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 3);

    const normalizedMobile = this.normalizeAndValidateMobile(mobile);

    await this.otpRepository.delete({
      mobile: normalizedMobile,
      purpose,
    });

    await this.deleteExpiredCodes();

    await this.otpRepository.save({
      mobile: normalizedMobile,
      code,
      purpose,
      expiresAt,
      used: false,
    });

    const result = await this.sendEvent('otp', {
      mobile: normalizedMobile,
      variables: { code },
    });

    if (result.skipped) {
      if (this.isDevelopment()) {
        this.logger.warn(
          `DEV ONLY: OTP SMS skipped for ${normalizedMobile}. reason=${result.skipReason}`,
        );
        return { success: true, code };
      }

      throw new ServiceUnavailableException(
        'سرویس پیامک OTP غیرفعال یا پیکربندی نشده است',
      );
    }

    if (!result.success && !this.isDevelopment()) {
      throw new ServiceUnavailableException(
        result.error || 'ارسال پیامک OTP ناموفق بود',
      );
    }

    return {
      success: result.success || this.isDevelopment(),
      code,
    };
  }

  async verifyOtp(
    mobile: string,
    code: string,
    purpose: string = 'register',
    markUsed: boolean = true,
  ): Promise<boolean> {
    const normalizedMobile = this.normalizeAndValidateMobile(mobile);

    await this.deleteExpiredCodes();

    const otp = await this.otpRepository.findOne({
      where: {
        mobile: normalizedMobile,
        code,
        purpose,
        used: false,
      },
      order: {
        createdAt: 'DESC',
      },
    });

    if (!otp) return false;

    if (new Date() > otp.expiresAt) {
      await this.otpRepository.delete({ id: otp.id });
      return false;
    }

    if (markUsed) {
      await this.otpRepository.delete({ id: otp.id });
    }

    return true;
  }

  async sendWelcome(mobile: string, username: string): Promise<boolean> {
    const result = await this.sendEvent('welcome', {
      mobile,
      variables: { name: username },
    });

    // Disabled welcome SMS is an intentional no-op, not a business failure.
    return result.skipped ? true : result.success;
  }

  async sendInvoiceCreated(
    mobile: string,
    variables: {
      name: string;
      invoiceNumber: string | number;
      invoiceLink: string;
      amount?: string | number;
    },
  ): Promise<boolean> {
    const result = await this.sendEvent('invoice_created', {
      mobile,
      variables,
    });
    return result.skipped ? true : result.success;
  }

  async sendCampaignDiscount(
    mobile: string,
    variables: {
      name: string;
      campaignTitle: string;
      discount: string;
      campaignLink?: string;
    },
  ): Promise<boolean> {
    const result = await this.sendEvent('campaign_discount', {
      mobile,
      variables,
    });
    return result.skipped ? true : result.success;
  }

  async sendCatalogNewModels(
    mobile: string,
    variables: {
      name: string;
      catalogTitle?: string;
      catalogLink: string;
    },
  ): Promise<boolean> {
    const result = await this.sendEvent('catalog_new_models', {
      mobile,
      variables,
    });
    return result.skipped ? true : result.success;
  }

  async sendBroadcast(mobile: string, message: string): Promise<boolean> {
    const result = await this.sendEvent('broadcast', {
      mobile,
      message,
      variables: { message },
    });

    return result.success;
  }

  // ---------------------------------------------------------------------------
  // Admin settings API
  // ---------------------------------------------------------------------------

  async getAdminSettings() {
    const row = await this.findSettingsRow();

    if (row) {
      return this.toAdminPublicSettings(row);
    }

    return {
      id: null,
      configured: false,
      enabled: false,
      provider: SmsProviderType.IRAN_PAYAMAK,
      baseUrl: null,
      username: null,
      senderLine: null,
      hasApiKey: false,
      templates: this.cloneTemplates(DEFAULT_SMS_TEMPLATES),
      salesManagerMobile: null,
      dailyReportTime: '20:00',
      timezone: 'Asia/Tehran',
      lastConnectionStatus: SmsConnectionStatus.NOT_TESTED,
      lastConnectedAt: null,
      lastError: null,
      createdAt: null,
      updatedAt: null,
    };
  }

  async upsertAdminSettings(dto: UpdateSmsSettingsDto) {
    const existing = await this.findSettingsRow();

    const row: SmsSetting =
      existing ??
      this.settingsRepository.create({
        singletonKey: 'default',
        enabled: false,
        provider: SmsProviderType.IRAN_PAYAMAK,
        baseUrl: null,
        username: null,
        senderLine: null,
        encryptedApiKey: null,
        templates: this.cloneTemplates(DEFAULT_SMS_TEMPLATES),
        salesManagerMobile: null,
        dailyReportTime: '20:00',
        timezone: 'Asia/Tehran',
        lastConnectionStatus: SmsConnectionStatus.NOT_TESTED,
        lastConnectedAt: null,
        lastError: null,
      });

    const connectionChanged =
      dto.provider !== undefined ||
      dto.baseUrl !== undefined ||
      dto.username !== undefined ||
      dto.senderLine !== undefined ||
      (dto.apiKey !== undefined && dto.apiKey.trim().length > 0);

    if (dto.enabled !== undefined) row.enabled = dto.enabled;
    if (dto.provider !== undefined) row.provider = dto.provider;
    if (dto.baseUrl !== undefined) row.baseUrl = dto.baseUrl.trim() || null;
    if (dto.username !== undefined) row.username = dto.username.trim() || null;
    if (dto.senderLine !== undefined) {
      row.senderLine = dto.senderLine.trim() || null;
    }
    if (dto.apiKey !== undefined && dto.apiKey.trim()) {
      row.encryptedApiKey = this.crypto.encrypt(dto.apiKey.trim());
    }
    if (dto.templates !== undefined) {
      row.templates = this.normalizeTemplates(dto.templates, row.templates);
    }
    if (dto.salesManagerMobile !== undefined) {
      row.salesManagerMobile = dto.salesManagerMobile.trim()
        ? this.normalizeAndValidateMobile(dto.salesManagerMobile)
        : null;
    }
    if (dto.dailyReportTime !== undefined) {
      row.dailyReportTime = dto.dailyReportTime;
    }
    if (dto.timezone !== undefined) {
      row.timezone = dto.timezone.trim() || 'Asia/Tehran';
    }

    if (row.enabled) {
      if (!row.encryptedApiKey) {
        throw new BadRequestException('API Key سامانه پیام کوتاه الزامی است');
      }

      if (!row.senderLine) {
        throw new BadRequestException('شماره خط ارسال پیامک الزامی است');
      }

      const requiredEvents: SmsEventKey[] = [
        'welcome',
        'invoice_created',
        'campaign_discount',
        'catalog_new_models',
      ];
      const missingPattern = requiredEvents.find(
        (event) =>
          row.templates[event]?.enabled &&
          !row.templates[event]?.patternCode?.trim(),
      );
      if (missingPattern) {
        throw new BadRequestException(
          `کد پترن پیامک فعال ${missingPattern} الزامی است`,
        );
      }
    }

    if (connectionChanged) {
      row.lastConnectionStatus = SmsConnectionStatus.NOT_TESTED;
      row.lastConnectedAt = null;
      row.lastError = null;
    }

    const saved = await this.settingsRepository.save(row);
    return this.toAdminPublicSettings(saved);
  }

  async testAdminConnection() {
    const runtime = await this.getRuntimeSettings();

    if (!runtime.providerConfig.apiKey) {
      throw new BadRequestException('API Key پیامک تنظیم نشده است');
    }

    const result = await this.getProvider(runtime.provider).testConnection(
      runtime.providerConfig,
    );

    const row = await this.findSettingsRow();
    if (row) {
      row.lastConnectionStatus = result.success
        ? SmsConnectionStatus.CONNECTED
        : SmsConnectionStatus.FAILED;
      row.lastConnectedAt = result.success ? new Date() : null;
      row.lastError = result.success ? null : result.message.slice(0, 2000);
      await this.settingsRepository.save(row);
    }

    return {
      ...result,
      provider: runtime.provider,
      connection: row ? this.toAdminPublicSettings(row) : null,
    };
  }

  async testAdminEvent(
    event: Extract<
      SmsEventKey,
      'welcome' | 'invoice_created' | 'campaign_discount' | 'catalog_new_models'
    >,
    mobile: string,
  ): Promise<SmsSendResult> {
    const runtime = await this.getRuntimeSettings();
    if (!runtime.providerConfig.apiKey || !runtime.providerConfig.senderLine) {
      throw new BadRequestException(
        'ابتدا API Key و شماره خط را در تنظیمات پیامک ذخیره کنید',
      );
    }

    const template = runtime.templates[event];
    const variables: Record<string, string> = {
      name: 'کاربر تست',
      invoiceNumber: 'TEST-1001',
      invoiceLink: 'https://example.com/invoice/TEST-1001',
      amount: '۱٬۰۰۰٬۰۰۰ ریال',
      campaignTitle: 'کمپین تست',
      discount: '۱۰٪',
      campaignLink: 'https://example.com/campaign/test',
      catalogTitle: 'کاتالوگ تست',
      catalogLink: 'https://example.com/catalog/test',
    };
    const normalizedMobile = this.normalizeAndValidateMobile(mobile);

    if (template.patternCode.trim()) {
      return this.getProvider(runtime.provider).sendPattern(
        runtime.providerConfig,
        {
          mobile: normalizedMobile,
          patternCode: template.patternCode.trim(),
          variables,
          variableOrder: template.variableOrder,
        },
      );
    }

    const message = this.renderTemplate(
      template.messageTemplate,
      variables,
    ).trim();
    if (!message) throw new BadRequestException('متن پیامک تست خالی است');

    return this.getProvider(runtime.provider).sendSimple(
      runtime.providerConfig,
      { mobile: normalizedMobile, message },
    );
  }

  // ---------------------------------------------------------------------------
  // Runtime settings
  // ---------------------------------------------------------------------------

  private async getRuntimeSettings(): Promise<SmsRuntimeSettings> {
    const row = await this.findSettingsRow();

    if (!row) {
      return {
        enabled: false,
        provider: SmsProviderType.IRAN_PAYAMAK,
        providerConfig: {
          provider: SmsProviderType.IRAN_PAYAMAK,
          baseUrl: this.defaultBaseUrl(SmsProviderType.IRAN_PAYAMAK),
          apiKey: '',
          username: '',
          senderLine: '',
        },
        templates: this.cloneTemplates(DEFAULT_SMS_TEMPLATES),
        salesManagerMobile: null,
        dailyReportTime: '20:00',
        timezone: 'Asia/Tehran',
      };
    }

    const apiKey = row.encryptedApiKey
      ? this.crypto.decrypt(row.encryptedApiKey)
      : '';

    return {
      enabled: row.enabled,
      provider: row.provider,
      providerConfig: {
        provider: row.provider,
        baseUrl: row.baseUrl?.trim() || this.defaultBaseUrl(row.provider),
        apiKey,
        username: row.username?.trim() || '',
        senderLine: row.senderLine?.trim() || '',
      },
      templates: this.normalizeTemplates(row.templates, DEFAULT_SMS_TEMPLATES),
      salesManagerMobile: row.salesManagerMobile,
      dailyReportTime: row.dailyReportTime || '20:00',
      timezone: row.timezone || 'Asia/Tehran',
    };
  }

  private async findSettingsRow(): Promise<SmsSetting | null> {
    return this.settingsRepository.findOne({
      where: { singletonKey: 'default' },
    });
  }

  private getProvider(type: SmsProviderType): SmsProviderAdapter {
    if (
      type === SmsProviderType.IRAN_PAYAMAK ||
      type === SmsProviderType.FARAZ_SMS
    )
      return this.iranPayamakProvider;
    if (type === SmsProviderType.KAVENEGAR) return this.kavenegarProvider;
    if (type === SmsProviderType.SMS_IR) return this.smsIrProvider;
    return this.iranPayamakProvider;
  }

  private defaultBaseUrl(provider: SmsProviderType): string {
    if (
      provider === SmsProviderType.IRAN_PAYAMAK ||
      provider === SmsProviderType.FARAZ_SMS
    )
      return 'https://api.iranpayamak.com/ws/v1';
    if (provider === SmsProviderType.KAVENEGAR)
      return 'https://api.kavenegar.com/v1';
    if (provider === SmsProviderType.SMS_IR) return 'https://api.sms.ir';
    return 'https://api.iranpayamak.com/ws/v1';
  }

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------

  private async deleteExpiredCodes(): Promise<void> {
    await this.otpRepository.delete({
      expiresAt: LessThan(new Date()),
    });
  }

  private generateOtpCode(): string {
    return Math.floor(1000 + Math.random() * 9000).toString();
  }

  private normalizeAndValidateMobile(mobile: string): string {
    let normalized = String(mobile || '').trim();
    normalized = normalized.replace(/[^\d+]/g, '');

    if (normalized.startsWith('+98')) {
      normalized = `0${normalized.substring(3)}`;
    } else if (normalized.startsWith('0098')) {
      normalized = `0${normalized.substring(4)}`;
    } else if (normalized.startsWith('98')) {
      normalized = `0${normalized.substring(2)}`;
    } else if (normalized.startsWith('9') && normalized.length === 10) {
      normalized = `0${normalized}`;
    }

    if (!/^09\d{9}$/.test(normalized)) {
      throw new BadRequestException('شماره موبایل معتبر نیست');
    }

    return normalized;
  }

  private toStringVariables(
    values: Record<string, unknown>,
  ): Record<string, string> {
    return Object.fromEntries(
      Object.entries(values).map(([key, value]) => [
        key,
        value === null || value === undefined ? '' : String(value),
      ]),
    );
  }

  private renderTemplate(
    template: string,
    variables: Record<string, string>,
  ): string {
    return String(template || '').replace(
      /{{\s*([a-zA-Z0-9_]+)\s*}}/g,
      (_match, key: string) => variables[key] ?? '',
    );
  }

  private normalizeTemplates(
    raw: Record<string, unknown> | SmsTemplatesConfig | null | undefined,
    base: SmsTemplatesConfig,
  ): SmsTemplatesConfig {
    const result = this.cloneTemplates(base);

    if (!raw || typeof raw !== 'object') return result;

    for (const event of Object.keys(result) as SmsEventKey[]) {
      const candidate = (raw as Record<string, unknown>)[event];
      if (!candidate || typeof candidate !== 'object') continue;

      const current = candidate as Record<string, unknown>;
      const previous = result[event];

      result[event] = {
        enabled:
          typeof current.enabled === 'boolean'
            ? current.enabled
            : previous.enabled,
        patternCode:
          typeof current.patternCode === 'string'
            ? current.patternCode.trim()
            : previous.patternCode,
        messageTemplate:
          typeof current.messageTemplate === 'string'
            ? current.messageTemplate
            : previous.messageTemplate,
        variableOrder: Array.isArray(current.variableOrder)
          ? Array.from(
              new Set(
                current.variableOrder
                  .map((item) => String(item || '').trim())
                  .filter(Boolean),
              ),
            )
          : previous.variableOrder,
      };
    }

    return result;
  }

  private cloneTemplates(source: SmsTemplatesConfig): SmsTemplatesConfig {
    return Object.fromEntries(
      Object.entries(source).map(([key, value]) => [
        key,
        {
          ...value,
          variableOrder: [...value.variableOrder],
        },
      ]),
    ) as SmsTemplatesConfig;
  }

  private skippedResult(
    provider: SmsProviderType,
    reason: string,
  ): SmsSendResult {
    return {
      success: false,
      provider,
      messageId: null,
      raw: null,
      error: null,
      skipped: true,
      skipReason: reason,
    };
  }

  private toAdminPublicSettings(row: SmsSetting) {
    return {
      id: row.id,
      configured: true,
      enabled: row.enabled,
      provider: row.provider,
      baseUrl: row.baseUrl,
      username: row.username,
      senderLine: row.senderLine,
      hasApiKey: Boolean(row.encryptedApiKey),
      templates: this.normalizeTemplates(row.templates, DEFAULT_SMS_TEMPLATES),
      salesManagerMobile: row.salesManagerMobile,
      dailyReportTime: row.dailyReportTime,
      timezone: row.timezone,
      lastConnectionStatus: row.lastConnectionStatus,
      lastConnectedAt: row.lastConnectedAt,
      lastError: row.lastError,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    };
  }

  private isDevelopment(): boolean {
    return (
      (this.configService.get<string>('NODE_ENV') || process.env.NODE_ENV) ===
      'development'
    );
  }
}
