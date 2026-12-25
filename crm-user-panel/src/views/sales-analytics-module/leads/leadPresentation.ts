import type { LeadApiRecord } from "./leadsModal";
import type { LeadBoardStage } from "./leadScoring";

export const LEAD_BOARD_COLUMNS: Array<{ stage: LeadBoardStage; label: string; color: string; badge: string }> = [
  { stage: "not_contacted", label: "تماس گرفته نشده", color: "u-background-color-info-500", badge: "badge-neutral" },
  { stage: "contacted", label: "تماس گرفته شده", color: "u-background-color-warning-500", badge: "badge-info" },
  { stage: "closed", label: "بسته شده", color: "u-background-color-success-500", badge: "badge-success" },
  { stage: "lost", label: "از دست رفته", color: "u-background-color-danger-500", badge: "badge-danger" },
];
export const leadBoardStage = (lead?: LeadApiRecord | null): LeadBoardStage => {
  if (lead?.boardStage) return lead.boardStage;
  if (lead?.qualification?.boardStage) return lead.qualification.boardStage;
  const legacy = `${lead?.salesStage?.name || ""} ${lead?.status?.name || ""}`.toLowerCase();
  if (/lost|unqualified|از دست|ناموفق|رد شده|ردشده/.test(legacy)) return "lost";
  if (/closed|won|qualified|بسته|موفق|برنده|تایید|تأیید/.test(legacy)) return "closed";
  if (/not.?contacted|تماس گرفته نشده|تماس نشده|تماس نگرفته/.test(legacy)) return "not_contacted";
  if (/contact|تماس|پیگیری|مذاکر|در حال/.test(legacy)) return "contacted";
  return "not_contacted";
};
export const leadContact = (lead?: LeadApiRecord | null) => {
  const person = lead?.customer || lead;
  const name = `${person?.firstName || ""} ${person?.lastName || ""}`.replace(/\s+/g, " ").trim();
  const phone = String(person?.phone || "").replace(/[۰-۹]/g, digit => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).replace(/[٠-٩]/g, digit => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))).replace(/\D/g, "");
  return { name, phone, email: person?.email || "", complete: Boolean(name && /^09\d{9}$/.test(phone)) };
};
