type Person = {
  id?: string;
  firstName?: string;
  familyName?: string;
  mobile?: string;
  avatar?: string | null;
};

type Attachment = {
  id: string;
  name: string;
  mimeType?: string;
  size?: number;
  url?: string | null;
};

export type Task = {
  id: string;
  title: string;
  description?: string | null;
  startAt: string;
  createdAt?: string | null;
  boardStatus?: string | null;
  endAt?: string | null;
  priority?: string | null;
  completedAt?: string | null;
  completionStatus?: "done" | "failed" | null;
  completionNote?: string | null;
  assignedUser?: Person | null;
  createdByUser?: Person | null;
  completedByUser?: Person | null;
  customer?: Record<string, unknown> | null;
  lead?: Record<string, unknown> | null;
  campaign?: Record<string, unknown> | null;
  attachments?: Attachment[];
};


export const personName = (user?: Person | null) =>
  user
    ? `${user.firstName || ""} ${user.familyName || ""}`.replace(/\s+/g, " ").trim() ||
      user.mobile ||
      "بدون نام"
    : "بدون نام";

export const dateTime = (value?: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("fa-IR", {
    timeZone: "Asia/Tehran",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

export const priorityLabel = (value?: string | null) =>
  value === "urgent"
    ? "فوری"
    : value === "high"
      ? "زیاد"
      : value === "medium"
        ? "متوسط"
        : value === "low"
          ? "کم"
          : "—";

export const relatedName = (task: Task): string | null => {
  const text = (value: unknown) => typeof value === "string" ? value.trim() : "";
  const customer = task.customer;
  if (customer) return text(customer.businessName) || [text(customer.firstName), text(customer.lastName)].filter(Boolean).join(" ") || "مشتری";
  if (task.lead) return text(task.lead.title) || text(task.lead.name) || "سرنخ";
  if (task.campaign) return text(task.campaign.title) || text(task.campaign.name) || "کمپین";
  return null;
};

export const taskStatus = (task: Task) => {
  if (!task.completedAt) {
    const labels: Record<string, string> = { backlog: "در صف انتظار", todo: "در انتظار انجام", in_progress: "در حال انجام", review: "در انتظار تأیید", testing: "آماده تکمیل" };
    return { label: labels[task.boardStatus || ""] || "در انتظار انجام", tone: "open" };
  }
  if (task.completionStatus === "failed") return { label: "انجام نشد", tone: "failed" };
  return { label: "انجام شد", tone: "done" };
};

