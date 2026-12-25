export const canReviseQuote = (status?: string) => status === "draft" || status === "customer_rejected";

export function quoteCreditAllocation(total: number, available: number) {
  const credit = Math.min(Math.max(0, total), Math.max(0, available));
  return { credit, remainder: Math.max(0, total - credit) };
}

export function quoteItemsError(items: Array<{ productId: string; quantity: number; price: number }>) {
  if (!items.length || items.some(item => !item.productId)) return "کالای تمام ردیف‌ها را انتخاب کنید.";
  if (items.some(item => !Number.isFinite(item.quantity) || item.quantity <= 0)) return "مقدار تمام کالاها باید بیشتر از صفر باشد.";
  if (items.some(item => !Number.isFinite(item.price) || item.price < 0)) return "قیمت کالاها معتبر نیست.";
  return "";
}

// Do not show active documents as archived when connected to an older backend.
export function quoteArchiveListError(rows: Array<{ archivedAt?: string | null }>, archived: boolean) {
  return rows.some(row => Boolean(row.archivedAt) !== archived)
    ? "سرور هنوز پاسخ معتبر بایگانی را ارائه نمی‌کند؛ به‌روزرسانی بک‌اند و دیتابیس لازم است."
    : "";
}
