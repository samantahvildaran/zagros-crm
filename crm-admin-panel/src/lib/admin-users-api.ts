export type AdminPanelUser = {
  id: string;
  firstName: string;
  familyName: string;
  fullName: string;
  username: string | null;
  mobile: string;
  email: string | null;
  jobTitle: string | null;
  allowedMenus: string[] | null;
  teamId: number | null;
  teamName: string | null;
  teamActive: boolean | null;
  teams: Array<{
    id: number;
    name: string;
    active: boolean;
    managerId: string | null;
  }>;
  teamIds: number[];
  teamNames: string[];
  managedTeamIds: number[];
  managedTeamNames: string[];
  isTeamManager: boolean;
  status: string;
  walletBalance: number;
  smsBalance: number;
  aiCreditBalance: number;
  plan: {
    id: number;
    name: string;
    slug: string;
  } | null;
  lastLoginAt: string | null;
  createdAt: string | null;
};

export type AdminWalletChargeResult = {
  balance: number;
  transaction: {
    id?: string;
    amount?: number;
    balanceAfter?: number;
    description?: string | null;
    createdAt?: string;
  } | null;
};

export type AdminUserPlan = {
  id: number;
  name: string;
  slug: string;
};

type ApiResponse<T> = {
  success: boolean;
  data: T;
  message?: string;
};

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(path, {
    ...init,
    credentials: "include",
    cache: "no-store",
    headers: {
      Accept: "application/json",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...(init.headers || {}),
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.message ||
        data?.error ||
        `درخواست با خطای ${response.status} مواجه شد`,
    );
  }

  return data as T;
}

function normalizePlans(value: unknown): AdminUserPlan[] {
  const root = value as any;

  const rows = Array.isArray(root)
    ? root
    : Array.isArray(root?.data)
      ? root.data
      : Array.isArray(root?.items)
        ? root.items
        : Array.isArray(root?.data?.items)
          ? root.data.items
          : [];

  return rows
    .filter(
      (item: any) =>
        item &&
        Number.isFinite(Number(item.id)) &&
        typeof item.name === "string" &&
        typeof item.slug === "string",
    )
    .map((item: any) => ({
      id: Number(item.id),
      name: String(item.name),
      slug: String(item.slug),
    }));
}

export const adminUsersApi = {
  async list() {
    const result =
      await request<ApiResponse<AdminPanelUser[]>>("/api/admin-users");

    return result.data || [];
  },

  async plans() {
    const result = await request<unknown>("/api/admin-users?include=plans");

    return normalizePlans(result);
  },

  create(payload: {
    firstName: string;
    familyName: string;
    username?: string;
    mobile: string;
    email?: string;
    password: string;
    planSlug?: string;
    jobTitle?: string;
    allowedMenus?: string[];
    teamId?: number | null;
  }) {
    return request<ApiResponse<AdminPanelUser>>("/api/admin-users", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  async get(id: string) {
    const result = await request<ApiResponse<AdminPanelUser>>(
      `/api/admin-users/${id}`,
    );
    return result.data;
  },

  update(
    id: string,
    payload: {
      status?: string;
      planId?: number;
      firstName?: string;
      familyName?: string;
      email?: string;
      jobTitle?: string;
      username?: string;
      mobile?: string;
      password?: string;
      allowedMenus?: string[];
      teamId?: number | null;
    },
  ) {
    return request<ApiResponse<AdminPanelUser>>(`/api/admin-users/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },

  remove(id: string) {
    return request<ApiResponse<null>>(`/api/admin-users/${id}`, {
      method: "DELETE",
    });
  },

  charge(id: string, payload: { amount: number; description?: string }) {
    return request<ApiResponse<AdminWalletChargeResult>>(
      `/api/admin-users/${encodeURIComponent(id)}/charge`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
    );
  },
};
