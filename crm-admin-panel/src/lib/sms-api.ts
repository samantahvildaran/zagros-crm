export type AdminSmsProvider =
  | "faraz_sms"
  | "iran_payamak"
  | "kavenegar"
  | "sms_ir";
export type AdminSmsConnectionStatus = "not_tested" | "connected" | "failed";

export type AdminSmsEventKey =
  | "otp"
  | "welcome"
  | "invoice_created"
  | "campaign_discount"
  | "catalog_new_models"
  | "broadcast";

export type AdminSmsTemplate = {
  enabled: boolean;
  patternCode: string;
  messageTemplate: string;
  variableOrder: string[];
};

export type AdminSmsTemplates = Record<AdminSmsEventKey, AdminSmsTemplate>;

export type AdminSmsSettings = {
  id: string | null;
  configured: boolean;
  enabled: boolean;
  provider: AdminSmsProvider;
  baseUrl: string | null;
  username: string | null;
  senderLine: string | null;
  hasApiKey: boolean;
  templates: AdminSmsTemplates;
  salesManagerMobile: string | null;
  dailyReportTime: string;
  timezone: string;
  lastConnectionStatus: AdminSmsConnectionStatus;
  lastConnectedAt: string | null;
  lastError: string | null;
  createdAt: string | null;
  updatedAt: string | null;
};

export type SaveAdminSmsSettingsInput = {
  enabled: boolean;
  provider: AdminSmsProvider;
  baseUrl?: string;
  username?: string;
  senderLine?: string;
  apiKey?: string;
  templates: AdminSmsTemplates;
  salesManagerMobile?: string;
  dailyReportTime?: string;
  timezone?: string;
};

export type AdminSmsTestResult = {
  success: boolean;
  message: string;
  details?: Record<string, unknown>;
  provider: AdminSmsProvider;
  connection: AdminSmsSettings | null;
};

export type AdminSmsEventTestResult = {
  success: boolean;
  provider: AdminSmsProvider;
  messageId: string | null;
  error: string | null;
};

async function parseResponse<T>(response: Response): Promise<T> {
  const text = await response.text();
  let payload: unknown = null;

  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = text;
    }
  }

  if (!response.ok) {
    if (
      payload &&
      typeof payload === "object" &&
      "message" in payload &&
      typeof (payload as { message?: unknown }).message === "string"
    ) {
      throw new Error((payload as { message: string }).message);
    }

    throw new Error(
      typeof payload === "string" && payload.trim()
        ? payload
        : "خطا در ارتباط با سرور",
    );
  }

  return payload as T;
}

export const adminSmsApi = {
  async get(): Promise<AdminSmsSettings> {
    const response = await fetch("/api/admin-sms", {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    return parseResponse<AdminSmsSettings>(response);
  },

  async save(input: SaveAdminSmsSettingsInput): Promise<AdminSmsSettings> {
    const response = await fetch("/api/admin-sms", {
      method: "PUT",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(input),
    });

    return parseResponse<AdminSmsSettings>(response);
  },

  async test(): Promise<AdminSmsTestResult> {
    const response = await fetch("/api/admin-sms/test", {
      method: "POST",
      headers: { Accept: "application/json" },
    });

    return parseResponse<AdminSmsTestResult>(response);
  },

  async testEvent(
    event: AdminSmsEventKey,
    mobile: string,
  ): Promise<AdminSmsEventTestResult> {
    const response = await fetch('/api/admin-sms/test-message', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ event, mobile }),
    });
    return parseResponse<AdminSmsEventTestResult>(response);
  },
};
