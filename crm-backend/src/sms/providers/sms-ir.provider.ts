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
export class SmsIrProvider implements SmsProviderAdapter {
  readonly type = SmsProviderType.SMS_IR;
  async sendSimple(config: SmsProviderConfig, input: SmsSimpleInput) {
    return this.post(config, '/v1/send/bulk', {
      lineNumber: Number(config.senderLine),
      messageText: input.message,
      mobiles: [input.mobile],
    });
  }
  async sendPattern(config: SmsProviderConfig, input: SmsPatternInput) {
    return this.post(config, '/v1/send/verify', {
      mobile: input.mobile,
      templateId: Number(input.patternCode),
      parameters: Object.entries(input.variables).map(([name, value]) => ({
        name,
        value,
      })),
    });
  }
  async testConnection(config: SmsProviderConfig) {
    try {
      await axios.get(`${this.baseUrl(config)}/v1/credit`, {
        headers: this.headers(config),
        timeout: 40000,
      });
      return { success: true, message: 'اتصال به SMS.ir برقرار است' };
    } catch (e) {
      return { success: false, message: this.message(e) };
    }
  }
  private async post(
    config: SmsProviderConfig,
    path: string,
    body: unknown,
  ): Promise<SmsProviderResult> {
    try {
      const response = await axios.post(
        `${this.baseUrl(config)}${path}`,
        body,
        { headers: this.headers(config), timeout: 40000 },
      );
      const data = response.data?.data;
      const id =
        data?.messageId ?? data?.packId ?? data?.messageIds?.[0] ?? null;
      const success =
        response.data?.status === 1 ||
        response.data?.status === true ||
        Boolean(data);
      return {
        success,
        provider: this.type,
        messageId: id == null ? null : String(id),
        raw: response.data,
        error: success
          ? null
          : String(response.data?.message || 'ارسال ناموفق بود'),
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
    return config.baseUrl?.replace(/\/$/, '') || 'https://api.sms.ir';
  }
  private headers(config: SmsProviderConfig) {
    return {
      'X-API-KEY': config.apiKey,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };
  }
  private message(error: unknown) {
    const e = error as AxiosError<any>;
    return String(
      e.response?.data?.message || e.message || 'خطا در ارتباط با SMS.ir',
    );
  }
}
