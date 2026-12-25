import { Injectable } from '@nestjs/common';
import axios, { AxiosError } from 'axios';
import {
  SmsPatternInput,
  SmsProviderAdapter,
  SmsProviderConfig,
  SmsProviderResult,
  SmsProviderType,
  SmsSimpleInput,
} from './sms-provider.types';

@Injectable()
export class MeliPayamakProvider implements SmsProviderAdapter {
  readonly type = SmsProviderType.IRAN_PAYAMAK;

  async sendSimple(
    config: SmsProviderConfig,
    input: SmsSimpleInput,
  ): Promise<SmsProviderResult> {
    const body = new URLSearchParams({
      username: config.username,
      password: config.apiKey,
      to: input.mobile,
      from: config.senderLine,
      text: input.message,
      isFlash: 'false',
    });

    try {
      const response = await axios.post(
        `${this.baseUrl(config)}/SendSMS`,
        body.toString(),
        this.formRequestConfig(),
      );

      return this.toResult(response.data);
    } catch (error) {
      return this.errorResult(error);
    }
  }

  async sendPattern(
    config: SmsProviderConfig,
    input: SmsPatternInput,
  ): Promise<SmsProviderResult> {
    const orderedValues = (
      input.variableOrder?.length
        ? input.variableOrder
        : Object.keys(input.variables)
    ).map((key) => input.variables[key] ?? '');

    const body = new URLSearchParams({
      username: config.username,
      password: config.apiKey,
      text: orderedValues.join(';'),
      to: input.mobile,
      bodyId: input.patternCode,
    });

    try {
      const response = await axios.post(
        `${this.baseUrl(config)}/BaseServiceNumber`,
        body.toString(),
        this.formRequestConfig(),
      );

      return this.toResult(response.data);
    } catch (error) {
      return this.errorResult(error);
    }
  }

  async testConnection(config: SmsProviderConfig) {
    const body = new URLSearchParams({
      UserName: config.username,
      PassWord: config.apiKey,
    });

    try {
      const response = await axios.post(
        'https://api.payamak-panel.com/post/Actions.asmx/GetCredit',
        body.toString(),
        {
          ...this.formRequestConfig(),
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Accept: 'text/plain, application/xml, */*',
          },
        },
      );

      const raw = this.extractScalar(response.data);
      const credit = Number(raw);
      const success = Number.isFinite(credit) && credit > 0;

      return {
        success,
        message: success
          ? 'اتصال به ملی پیامک برقرار است'
          : 'اعتبار حساب یا اطلاعات اتصال ملی پیامک معتبر نیست',
        details: success ? { credit } : undefined,
      };
    } catch (error) {
      return {
        success: false,
        message: this.errorMessage(error),
      };
    }
  }

  private baseUrl(config: SmsProviderConfig): string {
    return (
      config.baseUrl?.replace(/\/$/, '') ||
      'https://rest.payamak-panel.com/api/SendSMS'
    );
  }

  private formRequestConfig() {
    return {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Accept: 'application/json, text/plain, */*',
      },
      timeout: 40000,
    };
  }

  private toResult(data: unknown): SmsProviderResult {
    const scalar = this.extractScalar(data);
    const numeric = Number(scalar);
    const knownErrors = new Set([
      -10, -7, -6, -5, -4, -3, -2, -1, 0, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 14,
      15, 16, 17, 18, 35, 108, 109, 110, 111,
    ]);
    const success =
      Number.isFinite(numeric) && numeric > 0 && !knownErrors.has(numeric);

    return {
      success,
      provider: this.type,
      messageId: success ? String(scalar) : null,
      raw: data,
      error: success ? null : this.meliErrorMessage(numeric, scalar),
    };
  }

  private extractScalar(data: unknown): string {
    if (typeof data === 'string' || typeof data === 'number') {
      const raw = String(data).trim();
      const xmlMatch = raw.match(/>(-?\d+(?:\.\d+)?)</);
      return xmlMatch?.[1] || raw.replace(/^"|"$/g, '');
    }

    if (data && typeof data === 'object') {
      const obj = data as Record<string, unknown>;
      const candidate =
        obj.Value ??
        obj.value ??
        obj.ReturnValue ??
        obj.returnValue ??
        obj.data;
      if (candidate !== undefined && candidate !== null) {
        return String(candidate).trim();
      }
    }

    return '';
  }

  private meliErrorMessage(code: number, raw: string): string {
    const messages: Record<number, string> = {
      [-10]: 'در متغیرهای پترن لینک وجود دارد',
      [-7]: 'خطای شماره فرستنده در ملی پیامک',
      [-6]: 'خطای داخلی ملی پیامک',
      [-5]: 'متغیرهای ارسالی با پترن همخوانی ندارند',
      [-4]: 'کد پترن صحیح نیست یا تأیید نشده است',
      [-3]: 'خط ارسال در سیستم تعریف نشده است',
      [-2]: 'تعداد گیرنده برای این سرویس مجاز نیست',
      [-1]: 'دسترسی وب سرویس پترن غیرفعال است',
      0: 'نام کاربری یا API Key ملی پیامک صحیح نیست',
      2: 'اعتبار پیامکی کافی نیست',
      3: 'محدودیت ارسال روزانه',
      4: 'محدودیت حجم ارسال',
      5: 'شماره فرستنده معتبر نیست',
      6: 'سامانه ملی پیامک در حال بروزرسانی است',
      7: 'متن حاوی کلمه فیلترشده است',
      9: 'ارسال از این خط از طریق وب سرویس مجاز نیست',
      10: 'کاربر ملی پیامک فعال نیست',
      11: 'ارسال انجام نشد',
      12: 'مدارک کاربر کامل نیست',
      16: 'شماره گیرنده یافت نشد',
      17: 'متن پیامک خالی است',
      18: 'شماره گیرنده نامعتبر است',
      35: 'شماره گیرنده در لیست سیاه مخابرات است',
      108: 'IP به دلیل تلاش ناموفق مسدود شده است',
      109: 'IP مجاز برای API تنظیم نشده است',
      110: 'استفاده از API Key الزامی است',
    };

    return messages[code] || `پاسخ ناموفق ملی پیامک: ${raw || 'نامشخص'}`;
  }

  private errorResult(error: unknown): SmsProviderResult {
    return {
      success: false,
      provider: this.type,
      messageId: null,
      raw: axios.isAxiosError(error)
        ? ((error as AxiosError<any>).response?.data ?? null)
        : null,
      error: this.errorMessage(error),
    };
  }

  private errorMessage(error: unknown): string {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<any>;
      return String(
        axiosError.response?.data?.message ||
          axiosError.response?.data?.error ||
          axiosError.message ||
          'خطا در ارتباط با ملی پیامک',
      );
    }

    return error instanceof Error
      ? error.message
      : 'خطای نامشخص در ارتباط با ملی پیامک';
  }
}
