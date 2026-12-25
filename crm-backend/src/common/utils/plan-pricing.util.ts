import { getPlanDurationDays } from './plan-duration.util';

const DAY_MS = 86_400_000;

export type PricedPlan = {
  monthlyPrice: number | string;
  yearlyPrice?: number | string;
  discountPrice?: number | string;
  durationDays: number;
  sortOrder?: number;
  slug?: string;
};

/** قیمت لیست پلن برای دوره انتخابی */
export function getPlanListPrice(
  plan: PricedPlan,
  billingCycle: string,
): number {
  if (billingCycle === 'yearly') {
    return Math.max(0, Number(plan.yearlyPrice) || 0);
  }
  const discount = Number(plan.discountPrice) || 0;
  if (discount > 0) return discount;
  return Math.max(0, Number(plan.monthlyPrice) || 0);
}

/** روزهای باقی‌مانده تا پایان پلن (حداقل ۰) */
export function getRemainingPlanDays(
  planEndDate: Date | string | null | undefined,
  now: Date = new Date(),
): number {
  if (!planEndDate) return 0;
  const end = new Date(planEndDate);
  if (Number.isNaN(end.getTime()) || end.getTime() <= now.getTime()) return 0;
  return Math.max(0, Math.ceil((end.getTime() - now.getTime()) / DAY_MS));
}

/**
 * ارزش باقی‌مانده پلن فعلی:
 * (قیمت لیست دوره فعلی × روز باقی‌مانده) ÷ طول دوره
 */
export function calcRemainingPlanCredit(params: {
  currentPlan: PricedPlan;
  billingCycle: string;
  planEndDate: Date | string | null | undefined;
  now?: Date;
}): number {
  const now = params.now ?? new Date();
  const remainingDays = getRemainingPlanDays(params.planEndDate, now);
  if (remainingDays <= 0) return 0;

  const listPrice = getPlanListPrice(
    params.currentPlan,
    params.billingCycle || 'monthly',
  );
  if (listPrice <= 0) return 0;

  const periodDays = Math.max(
    1,
    getPlanDurationDays(
      params.currentPlan.durationDays || 30,
      params.billingCycle || 'monthly',
    ),
  );

  return Math.floor((listPrice * remainingDays) / periodDays);
}

/** مبلغ قابل پرداخت ارتقا پس از کسر اعتبار باقی‌مانده */
export function calcUpgradePayable(
  newPlanListPrice: number,
  remainingCredit: number,
): number {
  return Math.max(
    0,
    Math.round(newPlanListPrice) - Math.max(0, remainingCredit),
  );
}

export function isLowerPlan(
  targetSortOrder: number,
  currentSortOrder: number,
): boolean {
  return targetSortOrder < currentSortOrder;
}

export function isHigherPlan(
  targetSortOrder: number,
  currentSortOrder: number,
): boolean {
  return targetSortOrder > currentSortOrder;
}
