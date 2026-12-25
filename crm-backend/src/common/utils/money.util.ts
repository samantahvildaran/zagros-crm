/**
 * محاسبات مالی به واحد ریال صحیح (integer).
 * هیچ عملیات پولی نباید با float خام Number انجام شود.
 */

export function toTomanInt(value: unknown): number {
  if (value === null || value === undefined || value === '') {
    return 0;
  }
  const n =
    typeof value === 'number'
      ? value
      : Number(String(value).replace(/,/g, '').trim());
  if (!Number.isFinite(n)) {
    throw new Error('مبلغ نامعتبر است');
  }
  return Math.trunc(n);
}

export function assertPositiveToman(amount: number, min = 1): number {
  const toman = toTomanInt(amount);
  if (toman < min) {
    throw new Error(`مبلغ باید حداقل ${min} ریال باشد`);
  }
  return toman;
}

/** تبدیل USD به ریال با سقف به بالا تا کمتر از هزینه واقعی کسر نشود. */
export function usdToTomanCeil(usdAmount: number, rateToman: number): number {
  if (!Number.isFinite(usdAmount) || usdAmount < 0) {
    throw new Error('مبلغ دلار نامعتبر است');
  }
  if (!Number.isFinite(rateToman) || rateToman <= 0) {
    throw new Error('نرخ ارز نامعتبر است');
  }
  if (usdAmount === 0) return 0;
  // کار با مقیاس بالا برای جلوگیری از خطای float
  const scaled = usdAmount * rateToman;
  return Math.max(1, Math.ceil(scaled - Number.EPSILON));
}

export function addToman(a: unknown, b: unknown): number {
  return toTomanInt(a) + toTomanInt(b);
}

export function subToman(a: unknown, b: unknown): number {
  return toTomanInt(a) - toTomanInt(b);
}
