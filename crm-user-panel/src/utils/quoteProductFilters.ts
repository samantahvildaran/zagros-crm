export type QuoteProductFilters = { categoryId: string; design: string; size: string; warehouseId: string };
export const emptyQuoteProductFilters = (): QuoteProductFilters => ({ categoryId: '', design: '', size: '', warehouseId: '' });
const order: Array<keyof QuoteProductFilters> = ['categoryId', 'design', 'size', 'warehouseId'];

export function changeQuoteProductFilter(filters: QuoteProductFilters, field: keyof QuoteProductFilters, value: string | null): QuoteProductFilters {
  const next = { ...filters, [field]: value || '' };
  for (const key of order.slice(order.indexOf(field) + 1)) next[key] = '';
  return next;
}

export function quoteProductFilterQuery(filters: QuoteProductFilters) {
  return {
    categoryId: filters.categoryId || undefined, design: filters.design || undefined,
    size: filters.size || undefined, warehouseId: filters.warehouseId || undefined,
  };
}
