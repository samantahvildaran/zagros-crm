import { useEffect, useMemo, useState } from 'react';
import Select from '../select/Select';
import AsyncEntitySelect, { type AsyncEntityRecord } from '../select/AsyncEntitySelect';
import { apiGet } from '../../core/api/apiClient';
import { changeQuoteProductFilter, emptyQuoteProductFilters, quoteProductFilterQuery, type QuoteProductFilters } from '../../utils/quoteProductFilters';

import { useQuoteProductCategories, type CatalogCategoryOption } from '../../hooks/useQuoteProductCategories';
type Options = { designs: string[]; sizes: string[]; warehouses: CatalogCategoryOption[] };
const message = (error: unknown) => error instanceof Error ? error.message : 'دریافت گزینه‌های کالا ناموفق بود.';

export default function QuoteProductPicker({ rowKey, productId, name, disabled, categories, onChange }: {
  rowKey: number; productId: string; name: string; disabled: boolean;
  categories: ReturnType<typeof useQuoteProductCategories>;
  onChange: (value: string | null, product: AsyncEntityRecord | null) => void;
}) {
  const [filters, setFilters] = useState(emptyQuoteProductFilters);
  const [retry, setRetry] = useState(0);
  const [result, setResult] = useState<{ key: string; options?: Options; error?: string } | null>(null);
  const [productError, setProductError] = useState('');
  const { categoryId, design, size } = filters;
  const requestKey = JSON.stringify([categoryId, design, size, retry]);
  useEffect(() => {
    let active = true;
    apiGet<Options>('/catalog/product-selection-options', {
      categoryId: categoryId || undefined, design: design || undefined, size: size || undefined,
    }).then(options => {
      if (!Array.isArray(options?.designs) || !Array.isArray(options?.sizes) || !Array.isArray(options?.warehouses)) {
        throw new Error('پاسخ فیلترهای کالا معتبر نیست؛ بک‌اند باید به‌روز شود.');
      }
      if (active) setResult({ key: requestKey, options });
    }).catch(error => { if (active) setResult({ key: requestKey, error: message(error) }); });
    return () => { active = false; };
  }, [categoryId, design, size, requestKey]);
  const current = result?.key === requestKey ? result : null;
  const loading = !current;
  const options = current?.options;
  const productFilters = useMemo(() => quoteProductFilterQuery(filters), [filters]);
  const change = (field: keyof QuoteProductFilters, value: string | null) => {
    if (filters[field] === (value || '')) return;
    setFilters(current => changeQuoteProductFilter(current, field, value));
    setProductError('');
    onChange(null, null);
  };
  const error = categories.error || current?.error || productError;
  const fields = [
    { field: 'categoryId' as const, label: 'دسته‌بندی کالا', placeholder: 'همه دسته‌بندی‌ها', options: categories.categories.map(row => ({ value: String(row.id), label: row.name })), loading: categories.loading },
    { field: 'design' as const, label: 'طرح', placeholder: 'انتخاب یا جستجوی طرح', options: (options?.designs || []).map(value => ({ value, label: value })), loading },
    { field: 'size' as const, label: 'سایز', placeholder: 'همه سایزها', options: (options?.sizes || []).map(value => ({ value, label: value })), loading },
    { field: 'warehouseId' as const, label: 'انبار', placeholder: 'همه انبارها', options: (options?.warehouses || []).map(row => ({ value: String(row.id), label: row.name })), loading },
  ];
  return <div className="min-w-0 space-y-2">
    <div className="grid min-w-0 grid-cols-1 gap-3 @min-[560px]:grid-cols-2 @min-[1000px]:grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,1.6fr)]">
      {fields.map(field => <div key={field.field} className="min-w-0">
        <label className="field-label" htmlFor={`quote-${field.field}-${rowKey}`}>{field.label}</label>
        <Select inputId={`quote-${field.field}-${rowKey}`} className="w-full min-w-0" value={filters[field.field] || null}
          emptyMessage={field.field === "design" ? "طرحی برای این دسته‌بندی ثبت نشده است" : field.field === "size" ? "سایزی برای این انتخاب ثبت نشده است" : "موردی برای نمایش نیست"}
          options={field.options} onChange={value => change(field.field, value)} isClearable isSearchable
          isDisabled={disabled || field.loading || (field.field !== 'categoryId' && !options)}
          placeholder={field.loading ? 'در حال دریافت…' : field.placeholder} />
      </div>)}
      <div className="min-w-0 @min-[560px]:col-span-2 @min-[1000px]:col-span-1">
        <label className="field-label" htmlFor={`quote-product-${rowKey}`}>محصول</label>
        <AsyncEntitySelect key={`${JSON.stringify(productFilters)}:${retry}`} inputId={`quote-product-${rowKey}`} className="w-full min-w-0"
          entity="product" productFilters={productFilters} showProductStock value={productId || null} selectedLabel={name}
          isDisabled={disabled || loading || !options || Boolean(categories.error)} onChange={onChange} onLoadError={setProductError}
          placeholder="انتخاب یا جستجوی نام محصول" isClearable />
      </div>
    </div>
    {error ? <div className="flex flex-wrap items-center gap-2 text-[12px] u-color-color-danger-600" role="alert">
      <span className="min-w-0 break-words">{error}</span>
      <button type="button" className="btn btn-outline !text-[11.5px]" disabled={disabled} onClick={() => { if (categories.error) categories.reload(); setProductError(''); setRetry(value => value + 1); }}>تلاش دوباره</button>
    </div> : null}
  </div>;
}
