// src/lib/api-client.ts

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

interface RequestOptions {
  method?: string;
  body?: any;
  headers?: Record<string, string>;
}

export async function apiClient<T = any>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<T> {
  const { method = "GET", body, headers = {} } = options;

  let token = "";
  if (typeof window !== "undefined") {
    token = localStorage.getItem("auth_token") || "";
  }

  const config: RequestInit = {
    method,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(token && !endpoint.startsWith("/admin/auth/login")
        ? { Authorization: `Bearer ${token}` }
        : {}),
      ...headers,
    },
    credentials: "include",
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const url = `${API_BASE}${endpoint}`;

  const response = await fetch(url, config);

  if (!response.ok) {
    const error = await response
      .json()
      .catch(() => ({ message: "Network error" }));
    throw new Error(error.message || error.error || `HTTP ${response.status}`);
  }

  return response.json();
}

// ========== Auth ==========
export const authApi = {
  checkMobile: (mobile: string) =>
    apiClient("/login/check-mobile", { method: "POST", body: { mobile } }),
  sendOtp: (mobile: string) =>
    apiClient("/login/send-otp", { method: "POST", body: { mobile } }),
  verify: (data: {
    username: string;
    password: string;
    rememberMe?: boolean;
  }) => apiClient("/admin/auth/login", { method: "POST", body: data }),
  forgotPassword: (mobile: string) =>
    apiClient("/login/forgot-password", { method: "POST", body: { mobile } }),
  resetPassword: (data: { mobile: string; otp: string; newPassword: string }) =>
    apiClient("/login/reset-password", { method: "POST", body: data }),
  logout: () => apiClient("/admin/auth/logout", { method: "POST" }),
};

// ========== Customers ==========
export const customersApi = {
  getAll: (params?: Record<string, string>) => {
    const query = params ? "?" + new URLSearchParams(params).toString() : "";
    return apiClient(`/customers${query}`);
  },
  getById: (id: string) => apiClient(`/customers/${id}`),
  create: (data: any) =>
    apiClient("/customers", { method: "POST", body: data }),
  update: (id: string, data: any) =>
    apiClient(`/customers/${id}`, { method: "PUT", body: data }),
  delete: (id: string) => apiClient(`/customers/${id}`, { method: "DELETE" }),
};

// ========== Packages ==========
export const packagesApi = {
  getAll: (params?: Record<string, string>) => {
    const query = params ? "?" + new URLSearchParams(params).toString() : "";
    return apiClient(`/packages${query}`);
  },
  getById: (id: string) => apiClient(`/packages/${id}`),
  create: (data: any) => apiClient("/packages", { method: "POST", body: data }),
  update: (id: string, data: any) =>
    apiClient(`/packages/${id}`, { method: "PUT", body: data }),
  delete: (id: string) => apiClient(`/packages/${id}`, { method: "DELETE" }),
};

// ========== Features ==========
export const featuresApi = {
  getAll: (params?: Record<string, string>) => {
    const query = params ? "?" + new URLSearchParams(params).toString() : "";
    return apiClient(`/features${query}`);
  },
  create: (data: any) => apiClient("/features", { method: "POST", body: data }),
  update: (id: string, data: any) =>
    apiClient(`/features/${id}`, { method: "PUT", body: data }),
  delete: (id: string) => apiClient(`/features/${id}`, { method: "DELETE" }),
};

// ========== Campaigns ==========
export const campaignsApi = {
  getAll: (params?: Record<string, string>) => {
    const query = params ? "?" + new URLSearchParams(params).toString() : "";
    return apiClient(`/campaigns${query}`);
  },
};

// ========== Actions ==========
export const actionsApi = {
  campaign: (data: any) =>
    apiClient("/actions/campaign", { method: "POST", body: data }),
  exportExcel: (data: any) =>
    apiClient("/actions/export-excel", { method: "POST", body: data }),
  sendSms: (data: any) =>
    apiClient("/actions/sms", { method: "POST", body: data }),
};

// ========== Profile ==========
export const profileApi = {
  getProfile: () => apiClient("/admin/auth/profile"),
  updateProfile: (data: { name?: string; email?: string; avatar?: string }) =>
    apiClient("/users/profile", { method: "PATCH", body: data }),
  changePassword: (data: { currentPassword: string; newPassword: string }) =>
    apiClient("/auth/change-password", { method: "POST", body: data }),
};

// لیست دپارتمان‌های پشتیبانی (مشترک بین فرم و فیلتر)
export const SUPPORT_DEPARTMENTS = [
  "فنی",
  "مالی",
  "فروش",
  "قبل از خرید",
  "پیگیری سفارش",
  "عمومی",
] as const;

// ارسال درخواست با فایل (FormData) همراه توکن احراز هویت
async function apiUpload<T = any>(
  endpoint: string,
  formData: FormData,
): Promise<T> {
  let token = "";
  if (typeof window !== "undefined") {
    token = localStorage.getItem("auth_token") || "";
  }
  const response = await fetch(`${API_BASE}${endpoint}`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: "include",
    body: formData,
  });
  if (!response.ok) {
    const error = await response
      .json()
      .catch(() => ({ message: "Network error" }));
    const fieldError =
      error?.errors?.body?.[0] ||
      (error?.errors && typeof error.errors === "object"
        ? Object.values(error.errors).flat()?.[0]
        : null);
    throw new Error(
      (typeof fieldError === "string" && fieldError) ||
        error.message ||
        error.error ||
        `HTTP ${response.status}`,
    );
  }
  return response.json();
}

// ========== Support ==========
export const supportApi = {
  getAll: (params?: Record<string, string>) => {
    const query = params ? "?" + new URLSearchParams(params).toString() : "";
    return apiClient(`/support-tickets${query}`);
  },
  getById: (id: string) => apiClient(`/support-tickets/${id}`),
  create: (data: any) =>
    apiClient("/support-tickets", { method: "POST", body: data }),
  update: (id: string | number, data: any) =>
    apiClient(`/support-tickets/${id}`, { method: "PUT", body: data }),
  getReplies: (id: number) => apiClient(`/support-tickets/${id}/replies`),
  sendReply: (
    id: number,
    body: string,
    senderName: string,
    attachments?: File[],
  ) => {
    const formData = new FormData();
    formData.append("body", body);
    formData.append("sender_type", "admin");
    formData.append("sender_name", senderName);
    if (attachments) {
      attachments.forEach((file) => formData.append("attachments[]", file));
    }
    return apiUpload(`/support-tickets/${id}/replies`, formData);
  },
};

// ========== Analytics ==========
export const analyticsApi = {
  getLatest: () => apiClient("/analytics/latest"),
  getByDate: (date: string) => apiClient(`/analytics/${date}`),
};

// ========== Rewards ==========
export const rewardsApi = {
  getAll: () => apiClient("/rewards"),
  create: (data: any) => apiClient("/rewards", { method: "POST", body: data }),
  update: (id: string, data: any) =>
    apiClient(`/rewards/${id}`, { method: "PUT", body: data }),
  delete: (id: string) => apiClient(`/rewards/${id}`, { method: "DELETE" }),
};

// ========== Club Members ==========
export const clubMembersApi = {
  getAll: (params?: Record<string, string>) => {
    const query = params ? "?" + new URLSearchParams(params).toString() : "";
    return apiClient(`/club-members${query}`);
  },
  getById: (id: string) => apiClient(`/club-members/${id}`),
};

// ========== Notifications ==========
export const notificationsApi = {
  getAll: (params?: Record<string, string>) => {
    const query = params ? "?" + new URLSearchParams(params).toString() : "";
    return apiClient(`/notifications${query}`);
  },
  markAsRead: (id: string | number) =>
    apiClient(`/notifications/${id}/read`, { method: "POST" }),
  markAllAsRead: () => apiClient("/notifications/read-all", { method: "POST" }),
};

// ========== Inbox ==========
export const inboxApi = {
  getAll: (params?: Record<string, string>) => {
    const query = params ? "?" + new URLSearchParams(params).toString() : "";
    return apiClient(`/inbox-messages${query}`);
  },
  getById: (id: string) => apiClient(`/inbox-messages/${id}`),
  markAsRead: (id: string | number) =>
    apiClient(`/inbox-messages/${id}/read`, { method: "POST" }),
  send: (data: { message: string; recipient?: string }) =>
    apiClient("/inbox-messages", { method: "POST", body: data }),
};

// ========== Activity ==========
export const activityApi = {
  getAll: (params?: Record<string, string>) => {
    const query = params ? "?" + new URLSearchParams(params).toString() : "";
    return apiClient(`/activity${query}`);
  },
};
// ========== Permissions ==========
export const permissionsApi = {
  getAll: () => apiClient("/permissions"),
  create: (data: { name: string; menus: string[] }) =>
    apiClient("/permissions", { method: "POST", body: data }),
  update: (id: string | number, data: { name?: string; menus?: string[] }) =>
    apiClient(`/permissions/${id}`, { method: "PUT", body: data }),
  delete: (id: string | number) =>
    apiClient(`/permissions/${id}`, { method: "DELETE" }),
};

// ========== Admin Broadcast ==========
export type BroadcastAudience = "all" | "users" | "employees" | "selected";

export type BroadcastRecipient = {
  id: string;
  kind: "user" | "employee";
  name: string;
  username?: string;
  mobile?: string;
  email?: string;
  businessName?: string;
};

export type BroadcastSummary = {
  users: number;
  employees: number;
  total: number;
};

export const broadcastApi = {
  summary: () =>
    apiClient<{ success: true; data: BroadcastSummary }>(
      "/admin/broadcast/summary",
    ),

  recipients: (type: "user" | "employee", q = "", page = 1, limit = 20) => {
    const params = new URLSearchParams({
      type,
      q,
      page: String(page),
      limit: String(limit),
    });

    return apiClient<{
      success: true;
      data: {
        items: BroadcastRecipient[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
      };
    }>(`/admin/broadcast/recipients?${params.toString()}`);
  },

  send: (data: {
    title: string;
    body: string;
    audience: BroadcastAudience;
    userIds?: string[];
    employeeIds?: string[];
  }) =>
    apiClient<{
      success: true;
      data: {
        broadcastId: string;
        audience: BroadcastAudience;
        userRecipients: number;
        employeeRecipients: number;
        totalRecipients: number;
      };
    }>("/admin/broadcast", {
      method: "POST",
      body: data,
    }),
};

// ========== Admin Notifications ==========
export type AdminNotification = {
  id: string;
  recipientType: "admin";
  userId: string;
  type: string;
  title: string;
  body: string;
  targetUrl: string | null;
  readAt: string | null;
  metadata: Record<string, unknown>;
  createdAt: string;
};

export const adminNotificationsApi = {
  list: () =>
    apiClient<{ items: AdminNotification[]; unread: number }>(
      "/admin/notifications",
    ),
  markAsRead: (id: string) =>
    apiClient(`/admin/notifications/${id}/read`, { method: "POST" }),
  markAllAsRead: () =>
    apiClient("/admin/notifications/read-all", { method: "POST" }),
  remove: (id: string) =>
    apiClient(`/admin/notifications/${id}`, { method: "DELETE" }),
};
