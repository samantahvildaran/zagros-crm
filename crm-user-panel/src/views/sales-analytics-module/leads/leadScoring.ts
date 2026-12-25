export const LEAD_SCORE_CRITERIA = [
  { key: "volume", label: "حجم و ارزش خرید", hint: "متراژ موردنیاز و ارزش احتمالی سفارش", max: 25 },
  { key: "urgency", label: "فوریت خرید", hint: "زمان موردنیاز برای تحویل کاشی", max: 25 },
  { key: "budget", label: "بودجه و توان خرید", hint: "تناسب بودجه مشتری با محصولات", max: 20 },
  { key: "product", label: "مشخص بودن محصول", hint: "ابعاد، مدل، درجه و مقدار", max: 15 },
  { key: "engagement", label: "میزان تعامل", hint: "پاسخگویی، درخواست نمونه یا پیش‌فاکتور", max: 15 },
] as const;
export type LeadScores = Partial<Record<typeof LEAD_SCORE_CRITERIA[number]["key"], number>>;
export type LeadBoardStage = "not_contacted" | "contacted" | "closed" | "lost";
export type LeadQualification = { scores?: LeadScores; boardStage?: LeadBoardStage };
export const emptyLeadScores = (): LeadScores => Object.fromEntries(LEAD_SCORE_CRITERIA.map(({ key }) => [key, 0]));
export const leadAssessment = (scores: LeadScores = {}) => {
  const score = LEAD_SCORE_CRITERIA.reduce((sum, { key, max }) => sum + Math.max(0, Math.min(max, Number(scores[key]) || 0)), 0);
  if (score >= 80) return { score, type: "hot", label: "سرنخ داغ", badge: "badge-success", action: "تماس فوری و ارائه پیشنهاد فروش.", range: "۸۰ تا ۱۰۰" };
  if (score >= 50) return { score, type: "warm", label: "سرنخ گرم", badge: "badge-warning", action: "پیگیری، تکمیل اطلاعات و رفع ابهامات مشتری.", range: "۵۰ تا ۷۹" };
  return { score, type: "cold", label: "سرنخ سرد", badge: "badge-neutral", action: "تکمیل اطلاعات، بررسی نیاز واقعی و قرار دادن در فرآیند پرورش سرنخ.", range: "۰ تا ۴۹" };
};
