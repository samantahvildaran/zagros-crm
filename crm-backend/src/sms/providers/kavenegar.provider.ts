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
export class KavenegarProvider implements SmsProviderAdapter {
  readonly type = SmsProviderType.KAVENEGAR;
  async sendSimple(config: SmsProviderConfig, input: SmsSimpleInput) {
    return this.call(config, 'sms/send', {
      receptor: input.mobile,
      sender: config.senderLine,
      message: input.message,
    });
  }
  async sendPattern(config: SmsProviderConfig, input: SmsPatternInput) {
    const keys = input.variableOrder?.length
      ? input.variableOrder
      : Object.keys(input.variables);
    const params: Record<string, string> = {
      receptor: input.mobile,
      template: input.patternCode,
    };
    const tokenNames = ['token', 'token2', 'token3', 'token10', 'token20'];
    keys.slice(0, tokenNames.length).forEach((key, i) => {
      params[tokenNames[i]] = input.variables[key] ?? '';
    });
    return this.call(config, 'verify/lookup', params);
  }
  async testConnection(config: SmsProviderConfig) {
    try {
      await axios.post(
        `${this.baseUrl(config)}/${config.apiKey}/account/info.json`,
        null,
        { timeout: 40000 },
      );
      return { success: true, message: 'اتصال به کاوه‌نگار برقرار است' };
    } catch (e) {
      return { success: false, message: this.message(e) };
    }
  }
  private async call(
    config: SmsProviderConfig,
    action: string,
    params: Record<string, string>,
  ): Promise<SmsProviderResult> {
    try {
      const response = await axios.post(
        `${this.baseUrl(config)}/${config.apiKey}/${action}.json`,
        new URLSearchParams(params).toString(),
        {
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          timeout: 40000,
        },
      );
      const entry = response.data?.entries?.[0];
      return {
        success: response.data?.return?.status === 200,
        provider: this.type,
        messageId: entry?.messageid ? String(entry.messageid) : null,
        raw: response.data,
        error:
          response.data?.return?.status === 200
            ? null
            : String(response.data?.return?.message || 'ارسال ناموفق بود'),
      };
    } catch (e) {
      return {
        success: false,
        provider: this.type,
        messageId: null,
        raw: axios.isAxiosError(e) ? e.response?.data : null,
        error: this.message(e),
      };
    }
  }
  private baseUrl(config: SmsProviderConfig) {
    return config.baseUrl?.replace(/\/$/, '') || 'https://api.kavenegar.com/v1';
  }
  private message(error: unknown) {
    const e = error as AxiosError<any>;
    return String(
      e.response?.data?.return?.message ||
        e.message ||
        'خطا در ارتباط با کاوه‌نگار',
    );
  }
}
