// data/purchase-comparison.ts
export interface PurchaseData {
  name: string;
  value: number;
  [key: string]: any;
}

export const purchaseComparisonData: PurchaseData[] = [
  { name: 'سفارش اعضا جدید', value: 45 },
  { name: 'سفارش اعضا باشگاه', value: 58 },
  { name: 'سفارش اعضا بازگشت به خرید', value: 32 },
  { name: 'تعداد کل سفارش', value: 16 },
];
