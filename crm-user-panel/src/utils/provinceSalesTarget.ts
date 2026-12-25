import { formatTomanAmount } from './currency';

export function provinceSalesTargetText(province: string, amountRial: number | null | undefined): string {
  const label = `هدف فروش ${province}`;
  if (amountRial === null) return `${label}: تعیین نشده`;
  if (amountRial === undefined || !Number.isFinite(amountRial) || amountRial < 0) return `${label}: در دسترس نیست`;
  const toman = amountRial / 10;
  const amount = toman >= 1_000_000
    ? `${(toman / 1_000_000).toLocaleString('fa-IR', { maximumFractionDigits: 7 })} میلیون تومان`
    : formatTomanAmount(amountRial);
  return `${label}: ${amount} در ماه`;
}
