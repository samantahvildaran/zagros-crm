export enum SmsProviderType {
  FARAZ_SMS = 'faraz_sms',
  IRAN_PAYAMAK = 'iran_payamak',
  KAVENEGAR = 'kavenegar',
  SMS_IR = 'sms_ir',
}

export type SmsEventKey =
  | 'otp'
  | 'welcome'
  | 'invoice_created'
  | 'campaign_discount'
  | 'catalog_new_models'
  | 'broadcast';

export type SmsTemplateSetting = {
  enabled: boolean;
  patternCode: string;
  messageTemplate: string;
  variableOrder: string[];
};

export type SmsTemplatesConfig = Record<SmsEventKey, SmsTemplateSetting>;

export const DEFAULT_SMS_TEMPLATES: SmsTemplatesConfig = {
  otp: {
    enabled: true,
    patternCode: '',
    messageTemplate: 'کد تایید شما: {{code}}',
    variableOrder: ['code'],
  },
  welcome: {
    enabled: false,
    patternCode: '',
    messageTemplate: 'سلام {{name}}، به مجموعه ما خوش آمدید.',
    variableOrder: ['name'],
  },
  invoice_created: {
    enabled: false,
    patternCode: '',
    messageTemplate:
      '{{name}} عزیز، فاکتور شماره {{invoiceNumber}} ثبت شد. مشاهده فاکتور: {{invoiceLink}}',
    variableOrder: ['name', 'invoiceNumber', 'invoiceLink', 'amount'],
  },
  campaign_discount: {
    enabled: false,
    patternCode: '',
    messageTemplate:
      '{{name}} عزیز، {{campaignTitle}} با تخفیف {{discount}} فعال شد. {{campaignLink}}',
    variableOrder: ['name', 'campaignTitle', 'discount', 'campaignLink'],
  },
  catalog_new_models: {
    enabled: false,
    patternCode: '',
    messageTemplate:
      '{{name}} عزیز، کاتالوگ و مدل‌های جدید آماده است: {{catalogLink}}',
    variableOrder: ['name', 'catalogTitle', 'catalogLink'],
  },
  broadcast: {
    enabled: true,
    patternCode: '',
    messageTemplate: '{{message}}',
    variableOrder: ['message'],
  },
};

export type SmsProviderConfig = {
  provider: SmsProviderType;
  baseUrl: string;
  apiKey: string;
  username: string;
  senderLine: string;
};

export type SmsProviderResult = {
  success: boolean;
  provider: SmsProviderType;
  messageId: string | null;
  raw: unknown;
  error: string | null;
};

export type SmsSimpleInput = {
  mobile: string;
  message: string;
};

export type SmsPatternInput = {
  mobile: string;
  patternCode: string;
  variables: Record<string, string>;
  variableOrder?: string[];
};

export interface SmsProviderAdapter {
  readonly type: SmsProviderType;
  sendSimple(
    config: SmsProviderConfig,
    input: SmsSimpleInput,
  ): Promise<SmsProviderResult>;
  sendPattern(
    config: SmsProviderConfig,
    input: SmsPatternInput,
  ): Promise<SmsProviderResult>;
  testConnection(config: SmsProviderConfig): Promise<{
    success: boolean;
    message: string;
    details?: Record<string, unknown>;
  }>;
}
