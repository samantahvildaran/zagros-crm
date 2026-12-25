/**
 * پلن سالانه همیشه ۳۶۵ روز اعتبار دارد؛ پلن ماهانه از durationDays خود پلن
 * پیروی می‌کند (که برای پلن‌های آزمایشی می‌تواند کمتر از ۳۰ روز باشد).
 */
export function getPlanDurationDays(
  durationDays: number,
  billingCycle: string,
): number {
  return billingCycle === 'yearly' ? 365 : durationDays;
}
