export type DefinitionOption = {
  id: string;
  name: string;
  type: string;
  color?: string | null;
};

export type ContactOption = {
  id: string;
  firstName?: string;
  lastName?: string;
  familyName?: string;
  title?: string;
  phone?: string;
  mobile?: string;
};

export type TaskOptions = {
  definitions: DefinitionOption[];
  customers: ContactOption[];
  leads: ContactOption[];
  users: ContactOption[];
  currentUserId?: string | null;
};

export type Task = {
  id: string;
  title: string;
  description: string | null;
  startAt: string;
  endAt: string | null;
  allDay: boolean;
  activityTypeDefinitionId: string | null;
  activityStatusDefinitionId: string | null;
  customerId: string | null;
  leadId: string | null;
  campaignId?: string | null;
  assignedUserId: string;
  createdByUserId: string;
  priority: string | null;
  completedAt: string | null;
  activityType?: { name: string; color?: string | null };
  activityStatus?: { name: string; color?: string | null };
  customer?: { firstName?: string; lastName?: string };
  lead?: { title?: string };
  assignedUser?: {
    id?: string;
    firstName?: string;
    familyName?: string;
    mobile?: string;
  };
};

export type TaskInput = Partial<
  Omit<
    Task,
    | "id"
    | "activityType"
    | "activityStatus"
    | "customer"
    | "lead"
    | "assignedUser"
    | "completedAt"
  >
> & {
  title: string;
  startAt: string;
};

type TaskListResponse = {
  items: Task[];
  total: number;
  page: number;
  limit: number;
};

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(path, {
    ...init,
    cache: "no-store",
    credentials: "include",
    headers: {
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...(init.headers || {}),
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.message ||
        data?.error ||
        `درخواست مدیریت وظایف با خطا مواجه شد (${response.status})`,
    );
  }

  return data as T;
}

const taskPath = (id?: string) =>
  id ? `/api/admin-tasks?id=${encodeURIComponent(id)}` : "/api/admin-tasks";

export const adminTasksApi = {
  list: async (query = "") => {
    const suffix = query ? `?${query.replace(/^\?/, "")}` : "";

    const result = await request<TaskListResponse>(`/api/admin-tasks${suffix}`);

    return result.items;
  },

  options: () => request<TaskOptions>("/api/admin-tasks?options=1"),

  get: (id: string) =>
    request<Task>(`/api/admin-tasks?id=${encodeURIComponent(id)}`),

  create: (body: TaskInput) =>
    request<Task>(taskPath(), {
      method: "POST",
      body: JSON.stringify(body),
    }),

  update: (id: string, body: Partial<TaskInput>) =>
    request<Task>(taskPath(id), {
      method: "PATCH",
      body: JSON.stringify(body),
    }),

  remove: (id: string) =>
    request<{ success?: boolean }>(taskPath(id), {
      method: "DELETE",
    }),
};

/**
 * Compatibility alias for any older Admin Panel component that still imports
 * `tasksApi`. New Admin components may use `adminTasksApi`.
 */
export const tasksApi = adminTasksApi;
