export type ProvinceQuote = { id: number; customer: string; date: string | null; total: number; status: string };
export const statuses: Record<string, { label: string; badge: string }> = {
  draft: { label: "پیش‌نویس", badge: "badge-neutral" }, submitted: { label: "ارسال‌شده", badge: "badge-info" },
  financial_approved: { label: "تأیید مالی", badge: "badge-success" }, manager_approved: { label: "تأیید مدیر", badge: "badge-success" },
  awaiting_customer: { label: "منتظر مشتری", badge: "badge-warning" }, customer_approved: { label: "تأیید مشتری", badge: "badge-success" },
  customer_rejected: { label: "رد مشتری", badge: "badge-danger" },
};
export const dateLabel = (value: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    timeZone: "Asia/Tehran", year: "numeric", month: "short", day: "numeric",
  }).format(date);
};

