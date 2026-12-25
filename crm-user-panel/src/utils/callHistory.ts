export type CallLog = {
  id: string;
  direction: "incoming" | "outgoing";
  status: "answered" | "missed" | "rejected" | "busy" | "failed" | "canceled";
  phoneNumber: string;
  startedAt: string;
  durationSeconds: number | null;
  customerId: string | null;
  customer: { fullName: string } | null;
  source?: string;
};

export type CallLogPage = { data: CallLog[]; meta: { page: number; limit: number; total: number; totalPages: number } };
export const CALL_STATUSES = {
  answered: { label: "پاسخ‌داده‌شده", badge: "badge-success" },
  missed: { label: "از دست‌رفته", badge: "badge-danger" },
  rejected: { label: "ردشده", badge: "badge-danger" },
  busy: { label: "اشغال", badge: "badge-warning" },
  failed: { label: "ناموفق", badge: "badge-danger" },
  canceled: { label: "لغوشده", badge: "badge-neutral" },
} as const;

export const normalizeDialNumber = (value: string) => value
  .replace(/[۰-۹]/g, digit => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
  .replace(/[٠-٩]/g, digit => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
  .replace(/[^0-9+*#]/g, "").slice(0, 32);

export const callDuration = (seconds: number | null) => {
  if (seconds === null) return "—";
  const value = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(value / 60)).padStart(2, "0")}:${String(value % 60).padStart(2, "0")}`;
};

export const callTime = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString("fa-IR");
};

export function callLogsCsv(rows: readonly CallLog[]) {
  const cell = (value: string) => {
    const safe = /^[=+@-]/.test(value.trimStart()) ? `'${value}` : value;
    return `"${safe.replace(/"/g, '""')}"`;
  };
  const lines = [["نوع تماس", "مخاطب", "شماره", "زمان تماس", "مدت", "وضعیت"], ...rows.map(row => [
    row.direction === "incoming" ? "ورودی" : "خروجی", row.customer?.fullName || "مخاطب ناشناس",
    row.phoneNumber, callTime(row.startedAt), callDuration(row.durationSeconds), CALL_STATUSES[row.status]?.label || row.status,
  ])];
  return "\uFEFF" + lines.map(line => line.map(cell).join(",")).join("\r\n");
}
