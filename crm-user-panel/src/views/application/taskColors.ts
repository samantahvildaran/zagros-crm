/**
 * پالت مشترک وظایف. برای کارت‌ها پس‌زمینه سفید و متن تیره می‌ماند
 * و فقط رنگ بوردر بر اساس اولویت وظیفه تغییر می‌کند.
 */
export const TASK_COLORS = [
  { hex: "#6366F1", tint: "rgba(99,102,241,0.26)", label: "نیلی", card: "bg-white text-[var(--text-primary)] dark:bg-[var(--surface-raised)] dark:text-[var(--text-primary)]", stripe: "#6366F1" },
  { hex: "#EC4899", tint: "rgba(236,72,153,0.24)", label: "صورتی", card: "bg-white text-[var(--text-primary)] dark:bg-[var(--surface-raised)] dark:text-[var(--text-primary)]", stripe: "#EC4899" },
  { hex: "#06B6D4", tint: "rgba(6,182,212,0.24)", label: "فیروزه‌ای", card: "bg-white text-[var(--text-primary)] dark:bg-[var(--surface-raised)] dark:text-[var(--text-primary)]", stripe: "#06B6D4" },
  { hex: "#F97316", tint: "rgba(249,115,22,0.24)", label: "نارنجی", card: "bg-white text-[var(--text-primary)] dark:bg-[var(--surface-raised)] dark:text-[var(--text-primary)]", stripe: "#F97316" },
  { hex: "#22C55E", tint: "rgba(34,197,94,0.24)", label: "سبز", card: "bg-white text-[var(--text-primary)] dark:bg-[var(--surface-raised)] dark:text-[var(--text-primary)]", stripe: "#22C55E" },
  { hex: "#A855F7", tint: "rgba(168,85,247,0.24)", label: "بنفش", card: "bg-white text-[var(--text-primary)] dark:bg-[var(--surface-raised)] dark:text-[var(--text-primary)]", stripe: "#A855F7" },
] as const;

export function taskColor(id: string, selectedColor?: string | null) {
  const selected = TASK_COLORS.find((tone) => tone.hex === selectedColor);
  if (selected) return selected;

  let hash = 0;
  for (const char of id) hash = (Math.imul(hash, 31) + char.charCodeAt(0)) | 0;
  return TASK_COLORS[(hash >>> 0) % TASK_COLORS.length] ?? TASK_COLORS[0];
}

/**
 * رنگ نمایشی بر اساس شدت اولویت تنظیم می‌شود.
 * رنگ ذخیره‌شده جداست تا با محدودیت رنگ‌های مجاز DTO و دیتابیس فعلی سازگار بماند.
 */
export const TASK_PRIORITIES = [
  { value: "low", label: "کم", color: "#22C55E", tint: "rgba(34,197,94,0.24)", savedColor: "#22C55E" },
  { value: "medium", label: "متوسط", color: "#EAB308", tint: "rgba(234,179,8,0.28)", savedColor: "#06B6D4" },
  { value: "high", label: "زیاد", color: "#F97316", tint: "rgba(249,115,22,0.24)", savedColor: "#F97316" },
  { value: "urgent", label: "فوری", color: "#EF4444", tint: "rgba(239,68,68,0.26)", savedColor: "#EC4899" },
] as const;

const getPriority = (priority?: string | null) =>
  TASK_PRIORITIES.find((item) => item.value === priority);

/** فقط برای ظاهر کارت، نشان و انتخاب‌گر اولویت. */
export const priorityColor = (priority?: string | null) => {
  const item = getPriority(priority) ?? TASK_PRIORITIES[1];
  return { hex: item.color, stripe: item.color, tint: item.tint, card: TASK_COLORS[0].card };
};

/** فقط برای ارسال به API؛ رنگ‌های جدید را مستقیماً به بک‌اند ارسال نکن. */
export const taskPayloadColor = (priority?: string | null) =>
  (getPriority(priority) ?? TASK_PRIORITIES[1]).savedColor;

/** نمایش کارت‌ها از اولویت تبعیت می‌کند، حتی برای وظایف قبلی. */
export const taskDisplayColor = (id: string, savedColor?: string | null, priority?: string | null) =>
  getPriority(priority) ? priorityColor(priority) : taskColor(id, savedColor);
