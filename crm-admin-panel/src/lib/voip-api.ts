export type AdminVoipConnectionType = "local_asterisk" | "pishgaman_virtual";

export type AdminVoipChannelTechnology = "PJSIP" | "SIP";

export type AdminVoipConnection = {
  id: string;
  userId: string | null;
  adminManaged: boolean;
  name: string;
  type: AdminVoipConnectionType;
  enabled: boolean;
  host: string;
  port: number | null;
  username: string;
  hasSecret: boolean;
  timeoutMs: number;
  channelTechnology: AdminVoipChannelTechnology;
  dialContext: string;
  incomingEnabled: boolean;
  outgoingEnabled: boolean;
  popupEnabled: boolean;
  callHistoryEnabled: boolean;
  autoLookupCustomer: boolean;
  allowCreateUnknownCustomer: boolean;
  extensions: string[];
  lastConnectionStatus: "not_tested" | "connected" | "failed";
  lastConnectedAt: string | null;
  lastError: string | null;
  createdAt: string;
  updatedAt: string;
};

export type AdminVoipPayload = {
  name: string;
  type: AdminVoipConnectionType;
  enabled: boolean;
  host: string;
  port: number;
  username: string;
  secret?: string;
  timeoutMs: number;
  channelTechnology: AdminVoipChannelTechnology;
  dialContext: string;
  incomingEnabled: boolean;
  outgoingEnabled: boolean;
  popupEnabled: boolean;
  callHistoryEnabled: boolean;
  autoLookupCustomer: boolean;
  allowCreateUnknownCustomer: boolean;
  extensions: string[];
};

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
    cache: "no-store",
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      payload?.message || payload?.error || "ارتباط با سرویس VOIP ناموفق بود",
    );
  }

  return payload as T;
}

export const adminVoipApi = {
  get() {
    return request<AdminVoipConnection | null>("/api/admin-voip");
  },

  save(payload: AdminVoipPayload) {
    return request<AdminVoipConnection>("/api/admin-voip", {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  },

  remove() {
    return request<{ success: true; message: string }>("/api/admin-voip", {
      method: "DELETE",
    });
  },

  test() {
    return request<{
      success: true;
      message: string;
      latencyMs: number;
      connection?: AdminVoipConnection;
    }>("/api/admin-voip/test", {
      method: "POST",
    });
  },
};
