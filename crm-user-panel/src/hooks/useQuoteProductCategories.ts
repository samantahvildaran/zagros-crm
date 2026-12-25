import { useEffect, useState } from 'react';
import { apiGet } from '../core/api/apiClient';
export type CatalogCategoryOption = { id: number; name: string };
const message = (error: unknown) => error instanceof Error ? error.message : 'دریافت دسته‌بندی کالا ناموفق بود.';

export function useQuoteProductCategories() {
  const [result, setResult] = useState<{ categories: CatalogCategoryOption[]; error: string } | null>(null);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    apiGet<CatalogCategoryOption[]>('/catalog/product-categories').then(categories => {
      if (!Array.isArray(categories)) throw new Error('پاسخ دسته‌بندی کالا معتبر نیست.');
      if (active) setResult({ categories, error: '' });
    }).catch(error => { if (active) setResult({ categories: [], error: message(error) }); });
    return () => { active = false; };
  }, [retry]);
  return { categories: result?.categories || [], error: result?.error || '', loading: !result, reload: () => setRetry(value => value + 1) };
}

