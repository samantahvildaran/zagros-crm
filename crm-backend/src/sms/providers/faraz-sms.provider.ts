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
export class IranPayamakProvider implements SmsProviderAdapter {
  readonly type = SmsProviderType.IRAN_PAYAMAK;

  async sendSimple(
    config: SmsProviderConfig,
    input: SmsSimpleInput,
  ): Promise<SmsProviderResult> {
    try {
      const response = await axios.post(
        `${this.baseUrl(config)}/sms/simple`,
        {
          text: input.message,
          line_number: config.senderLine,
          recipients: [input.mobile],
          number_format: 'english',
          schedule: null,
        },
        this.requestConfig(config),
      );

      return this.successResult(response.data);
    } catch (error) {
      return this.errorResult(error);
    }
  }

  async sendPattern(
    config: SmsProviderConfig,
    input: SmsPatternInput,
  ): Promise<SmsProviderResult> {
    try {
      const response = await axios.post(
        `${this.baseUrl(config)}/sms/pattern`,
        {
          code: input.patternCode,
          attributes: input.variables,
          recipient: input.mobile,
          line_number: config.senderLine,
          number_format: 'english',
        },
        this.requestConfig(config),
      );

      return this.successResult(response.data);
    } catch (error) {
      return this.errorResult(error);
    }
  }

  async testConnection(config: SmsProviderConfig) {
    try {
      const response = await axios.get(
        `${this.baseUrl(config)}/account/balance`,
        this.requestConfig(config),
      );

      const success = response.data?.status === 'success';

      return {
        success,
        message: success
          ? 'اتصال به ایران پیامک / فراز SMS برقرار است'
          : this.responseMessage(
              response.data,
              'پاسخ نامعتبر از ایران پیامک / فراز SMS',
            ),
        details: success
          ? {
              balanceAmount: response.data?.data?.balanceAmount,
              balanceCount: response.data?.data?.balanceCount,
            }
          : undefined,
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
      config.baseUrl?.replace(/\/$/, '') || 'https://api.iranpayamak.com/ws/v1'
    );
  }

  private requestConfig(config: SmsProviderConfig) {
    return {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'Api-Key': config.apiKey,
      },
      timeout: 40000,
    };
  }

  private successResult(data: any): SmsProviderResult {
    const success = data?.status === 'success';
    const rawMessageId =
      data?.data?.id ?? data?.data?.send_request_id ?? data?.data ?? null;

    return {
      success,
      provider: this.type,
      messageId:
        rawMessageId === null || typeof rawMessageId === 'object'
          ? null
          : String(rawMessageId),
      raw: data,
      error: success
        ? null
        : this.responseMessage(data, 'ارسال پیامک ناموفق بود'),
    };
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
        this.responseMessage(axiosError.response?.data, '') ||
          axiosError.response?.data?.error ||
          axiosError.message ||
          'خطا در ارتباط با ایران پیامک / فراز SMS',
      );
    }

    return error instanceof Error
      ? error.message
      : 'خطای نامشخص در ارتباط با ایران پیامک / فراز SMS';
  }

  private responseMessage(data: any, fallback: string): string {
    const message = data?.messages ?? data?.message;
    if (Array.isArray(message)) return message.map(String).join('، ');
    return message === null || message === undefined
      ? fallback
      : String(message);
  }
}
