export type AdminCustomerMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type SalesEmployeeOption = {
  id: string;
  firstName: string;
  familyName: string;
  fullName: string;
  username: string | null;
  mobile: string;
  email: string | null;
  jobTitle: string | null;
  status: string;
};

export type DefinitionOption = {
  id: string;
  name: string;
};

export type AdminCustomer = {
  id: string;
  fullName: string;
  phone: string;
  mobile: string;
  email: string | null;
  dateOfBirth: string | null;
  province: string | null;
  city: string | null;
  address: string | null;
  postalCode: string | null;
  customerTypeId: string | null;
  activityTypeId: string | null;
  purchasePowerId: string | null;
  referralSourceId: string | null;
  loyaltyTier: string | null;
  isActive: boolean;
  code: string;
  quoteCount: number;
  quoteTotal: number;
  assignedUserId: string | null;
  assignedEmployee: SalesEmployeeOption | null;
  customerType?: { id: string; name: string | null } | null;
  activityType?: { id: string; name: string | null } | null;
  purchasePower?: { id: string; name: string | null } | null;
  referralSource?: { id: string; name: string | null } | null;
  createdAt: string;
  updatedAt: string;
};

export type AdminCustomerOptions = {
  salesEmployees: SalesEmployeeOption[];
  definitions: {
    customerTypes: DefinitionOption[];
    activityTypes: DefinitionOption[];
    purchasePowers: DefinitionOption[];
    referralSources: DefinitionOption[];
    loyaltyTiers: DefinitionOption[];
  };
};

export type AdminCustomerListParams = {
  page?: number;
  limit?: number;
  q?: string;
  assignedUserId?: string;
  assignment?: "" | "assigned" | "unassigned";
  status?: "" | "active" | "inactive";
  sortKey?: string;
  sortDir?: "asc" | "desc";
};

export type CreateAdminCustomerPayload = {
  fullName: string;
  phone: string;
  email?: string | null;
  dateOfBirth?: string | null;
  province?: string | null;
  city?: string | null;
  address?: string | null;
  postalCode?: string | null;
  customerTypeId?: string | null;
  activityTypeId?: string | null;
  purchasePowerId?: string | null;
  referralSourceId?: string | null;
  loyaltyTier?: string | null;
  assignedUserId?: string | null;
  isActive?: boolean;
};

type ApiResponse<T> = {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
};

async function request<T>(url: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(url, {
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

function buildQuery(params: AdminCustomerListParams) {
  const search = new URLSearchParams();

  if (params.page) search.set("page", String(params.page));
  if (params.limit) search.set("limit", String(params.limit));
  if (params.q?.trim()) search.set("q", params.q.trim());
  if (params.assignedUserId) {
    search.set("assignedUserId", params.assignedUserId);
  }
  if (params.assignment) search.set("assignment", params.assignment);
  if (params.status) search.set("status", params.status);
  if (params.sortKey) search.set("sortKey", params.sortKey);
  if (params.sortDir) search.set("sortDir", params.sortDir);

  return search.toString();
}

export const adminCustomersApi = {
  list(params: AdminCustomerListParams = {}) {
    const query = buildQuery({
      page: params.page || 1,
      limit: params.limit || 15,
      ...params,
    });

    return request<ApiResponse<AdminCustomer[]> & { meta: AdminCustomerMeta }>(
      `/api/admin-customers?${query}`,
    );
  },

  async options(assignedUserId?: string) {
    const query = assignedUserId
      ? `?assignedUserId=${encodeURIComponent(assignedUserId)}`
      : "";

    const result = await request<ApiResponse<AdminCustomerOptions>>(
      `/api/admin-customers/options${query}`,
    );

    return result.data;
  },

  create(payload: CreateAdminCustomerPayload) {
    return request<ApiResponse<AdminCustomer>>("/api/admin-customers", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  assign(customerId: string, userId: string | null) {
    return request<ApiResponse<AdminCustomer>>(
      `/api/admin-customers/${encodeURIComponent(customerId)}/assignment`,
      {
        method: "PATCH",
        body: JSON.stringify({ userId }),
      },
    );
  },

  bulkAssign(customerIds: string[], userId: string | null) {
    return request<
      ApiResponse<{
        affected: number;
        assignedEmployee: {
          id: string;
          fullName: string;
        } | null;
      }>
    >("/api/admin-customers/bulk-assignment", {
      method: "PATCH",
      body: JSON.stringify({ customerIds, userId }),
    });
  },
};
