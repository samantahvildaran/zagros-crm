import { useEffect, useState } from "react";
import { DataTableLength, DataTablePagination, DataTableSearch } from "../../../components/data-table/DataTableControls";
import Select from "../../../components/select/Select";
import { apiGet } from "../../../core/api/apiClient";

type CategoryStock = {
  id: number | null;
  name: string;
  productCount: number;
  stockValue: number;
  allocatedValue: number;
  share: number;
};

type ChartSize = {
  size: string;
  productCount: number;
  stock: number;
  reorderLevel: number;
  unit: string;
};

type SpecificationFilter = {
  key: string;
  label: string;
  values: string[];
};

type StockProduct = {
  id: number;
  sku: string;
  name: string;
  imageUrl: string | null;
  category: string;
  brand: string;
  factory: string;
  stock: number;
  reserved: number;
  reorderLevel: number;
  unit: string;
  warehouseCount: number;
  status: "in_stock" | "low_stock" | "out_of_stock" | "inactive";
  lastSaleAt: string | null;
};

type StockReport = {
  generatedAt: string;
  summary: {
    productCount: number;
    categoryCount: number;
    warehouseCount: number;
    inventoryValue: number;
    meterStock: number;
    reservedMeterage: number;
    averageTurnover90: number;
    averageCoverageDays: number;
    deadStockCount: number;
  };
  categories: CategoryStock[];
  chartSizes: ChartSize[];
  specificationFilters: SpecificationFilter[];
  products: StockProduct[];
  resultCount: number;
  page: number;
  limit: number;
  hasMore: boolean;
};

const EMPTY_REPORT: StockReport = {
  generatedAt: "",
  summary: {
    productCount: 0,
    categoryCount: 0,
    warehouseCount: 0,
    inventoryValue: 0,
    meterStock: 0,
    reservedMeterage: 0,
    averageTurnover90: 0,
    averageCoverageDays: 0,
    deadStockCount: 0,
  },
  categories: [],
  chartSizes: [],
  specificationFilters: [],
  products: [],
  resultCount: 0,
  page: 1,
  limit: 15,
  hasMore: false,
};

const numberFa = (value: number, maximumFractionDigits = 0) =>
  Number(value || 0).toLocaleString("fa-IR", { maximumFractionDigits });

const money = (value: number) => `${numberFa(value)} ریال`;

const UNIT_LABELS: Record<string, string> = {
  meter: "متر",
  kg: "کیلوگرم",
  ton: "تن",
  liter: "لیتر",
  pallet: "پالت",
  carton: "کارتن",
};

const quantityText = (value: number, unit: string) =>
  `${numberFa(value, 3)} ${UNIT_LABELS[unit] || unit || "واحد"}`;

const dateText = (value?: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("fa-IR", { year: "numeric", month: "short", day: "numeric" });
};

const statusMeta = (status: StockProduct["status"]) => {
  if (status === "out_of_stock") return { label: "ناموجود", className: "badge-soft badge-danger" };
  if (status === "low_stock") return { label: "کم‌موجود", className: "badge-soft badge-warning" };
  if (status === "inactive") return { label: "غیرفعال", className: "badge-soft badge-secondary" };
  return { label: "موجود", className: "badge-soft badge-success" };
};

const escapeCsv = (value: unknown) => `"${String(value ?? "").replace(/"/g, '""')}"`;

const StockSummaryReport = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [report, setReport] = useState<StockReport>(EMPTY_REPORT);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [specFilters, setSpecFilters] = useState<Record<string, string>>({});

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    apiGet<StockReport>("/panel/reports/stock-summary", {
      q: debouncedSearch || undefined,
      specFilters: Object.keys(specFilters).length ? JSON.stringify(specFilters) : undefined,
      page,
      limit: pageSize,
    })
      .then((data) => {
        if (!active) return;
        setReport({
          ...EMPTY_REPORT,
          ...data,
          summary: { ...EMPTY_REPORT.summary, ...(data?.summary || {}) },
          categories: Array.isArray(data?.categories) ? data.categories : [],
          chartSizes: Array.isArray(data?.chartSizes) ? data.chartSizes : [],
          specificationFilters: Array.isArray(data?.specificationFilters) ? data.specificationFilters : [],
          products: Array.isArray(data?.products) ? data.products : [],
          resultCount: Number(data?.resultCount || 0),
          page: Number(data?.page || page),
          limit: Number(data?.limit || pageSize),
          hasMore: Boolean(data?.hasMore),
        });
      })
      .catch((reason: unknown) => {
        if (!active) return;
        setReport(EMPTY_REPORT);
        setError(reason instanceof Error ? reason.message : "دریافت اطلاعات موجودی انبار از سرور ناموفق بود.");
      })
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [debouncedSearch, reloadKey, page, pageSize, specFilters]);

  const chartMax = Math.max(
    1,
    ...report.chartSizes.flatMap((row) => [
      Number(row.stock || 0),
      Number(row.reorderLevel || 0),
    ]),
  );

  const exportCsv = () => {
    const headers = ["کد", "محصول", "دسته‌بندی", "موجودی", "واحد", "حد سفارش مجدد", "رزرو", "وضعیت", "آخرین فروش"];
    const rows = report.products.map((row) => [
      row.sku,
      row.name,
      row.category,
      row.stock,
      UNIT_LABELS[row.unit] || row.unit,
      row.reorderLevel,
      row.reserved,
      statusMeta(row.status).label,
      dateText(row.lastSaleAt),
    ]);
    const csv = `\uFEFF${[headers, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\n")}`;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "گزارش-موجودی-انبار.csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <main dir="rtl" className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-[21px]">گزارش موجودی انبار</h1>
          <p className="text-[12.5px] mt-1 u-color-text-tertiary">
            وضعیت موجودی، ارزش انبار، حد سفارش مجدد و کالاهای کم‌موجود
          </p>
        </div>
        <button type="button" className="btn btn-outline !text-[12.5px]" onClick={exportCsv} disabled={!report.products.length}>
          <i className="icon-download text-[13px]" />
          خروجی این صفحه
        </button>
      </div>

      {error && (
        <div className="surface-card p-4 flex flex-wrap items-center justify-between gap-3 border border-[var(--color-danger-200)]">
          <span className="text-[12.5px] u-color-color-danger-600">{error}</span>
          <button type="button" className="btn btn-outline !text-[12px]" onClick={() => setReloadKey((value) => value + 1)}>
            تلاش مجدد
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <section className="surface-card p-5 xl:col-span-5">
          <div className="flex items-center justify-between gap-3 mb-1">
            <h2 className="font-display font-bold text-[14px]">موجودی بر اساس دسته‌بندی</h2>
            <span className="text-[11px] u-color-text-tertiary">
              {numberFa(report.summary.productCount)} محصول · {numberFa(report.summary.categoryCount)} دسته
            </span>
          </div>
          <p className="text-[11.5px] u-color-text-tertiary mb-4">
            سهم ارزش موجودی هر دسته و بخش رزروشده در سفارش‌های باز
          </p>

          <div className="space-y-4 min-h-[225px]">
            {loading && !report.categories.length ? (
              <div className="h-[190px] flex items-center justify-center u-color-text-tertiary text-[12px]">در حال دریافت اطلاعات...</div>
            ) : report.categories.length ? (
              report.categories.slice(0, 6).map((row, index) => {
                const reservedRatio = row.stockValue > 0 ? Math.min(100, (row.allocatedValue / row.stockValue) * 100) : 0;
                const availableRatio = Math.max(0, 100 - reservedRatio);
                return (
                  <div key={`${row.id ?? "none"}-${row.name}`}>
                    <div className="flex items-center justify-between gap-4 text-[12px] mb-1.5">
                      <span className="font-semibold flex items-center gap-1.5 min-w-0">
                        <span className={`size-2.5 rounded-full shrink-0 ${index % 2 ? "bg-[var(--color-info-400)]" : "bg-[var(--color-primary-500)]"}`} />
                        <span className="truncate">{row.name}</span>
                      </span>
                      <span className="u-color-text-tertiary whitespace-nowrap">
                        {numberFa(row.productCount)} محصول · {money(row.stockValue)} · {numberFa(row.share, 1)}٪
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full overflow-hidden flex bg-[var(--surface-sunken)]" title={`رزروشده: ${money(row.allocatedValue)}`}>
                      <div className="h-full bg-[var(--color-primary-500)]" style={{ width: `${availableRatio}%` }} />
                      <div className="h-full bg-[var(--color-primary-200)]" style={{ width: `${reservedRatio}%` }} />
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="h-[190px] flex items-center justify-center u-color-text-tertiary text-[12px]">اطلاعات موجودی ثبت نشده است.</div>
            )}
          </div>

          <div className="flex items-center gap-4 mt-4 pt-3 text-[11px] u-color-text-tertiary border-t border-[var(--border-subtle)]">
            <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-[var(--color-primary-500)]" />موجود آزاد</span>
            <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-[var(--color-primary-200)]" />رزرو شده</span>
          </div>
        </section>

        <section className="surface-card p-5 xl:col-span-7">
          <h2 className="font-display font-bold text-[14px] mb-1">سطح موجودی بر اساس سایز</h2>
          <p className="text-[11.5px] u-color-text-tertiary mb-2">
            مجموع موجودی محصولات هم‌سایز و حد سفارش مجدد بر اساس میانگین فروش ماهانه ۹۰ روز اخیر
          </p>
          {loading && !report.chartSizes.length ? (
            <div className="h-[255px] flex items-center justify-center text-[12px] u-color-text-tertiary">
              در حال دریافت اطلاعات...
            </div>
          ) : report.chartSizes.length ? (
            <div className="pt-3">
              <div className="overflow-x-auto scroll-thin">
              <div className="h-[235px] flex items-end gap-3 border-b border-[var(--border-subtle)] px-2">
                {report.chartSizes.map((row) => {
                  const stockHeight = Math.max(0, (Number(row.stock || 0) / chartMax) * 180);
                  const reorderHeight = Math.max(0, (Number(row.reorderLevel || 0) / chartMax) * 180);
                  return (
                    <div key={JSON.stringify([row.size, row.unit])} className="flex-1 min-w-[85px] h-full flex flex-col justify-end items-center">
                      <div className="h-[180px] w-full flex items-end justify-center gap-1.5">
                        <div
                          className="w-[34%] max-w-[28px] rounded-t-md bg-[var(--color-success-500)] transition-[height]"
                          style={{ height: `${stockHeight}px` }}
                          title={`سایز ${row.size} · ${numberFa(row.productCount)} محصول · موجودی فعلی: ${quantityText(row.stock, row.unit)}`}
                        />
                        <div
                          className="w-[34%] max-w-[28px] rounded-t-md bg-[var(--color-danger-400)] transition-[height]"
                          style={{ height: `${reorderHeight}px` }}
                          title={`سایز ${row.size} · حد سفارش مجدد: ${quantityText(row.reorderLevel, row.unit)}`}
                        />
                      </div>
                      <div className="w-full text-center text-[10px] u-color-text-tertiary pt-2">
                        <div className="truncate" title={row.size} dir="auto">{row.size}</div>
                        <div className="mt-0.5 whitespace-nowrap">{quantityText(row.stock, row.unit)}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
              </div>
              <div className="flex items-center justify-center gap-5 pt-3 text-[11px] u-color-text-tertiary">
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-sm bg-[var(--color-success-500)]" />
                  موجودی فعلی
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-sm bg-[var(--color-danger-400)]" />
                  حد سفارش مجدد
                </span>
              </div>
            </div>
          ) : (
            <div className="h-[255px] flex items-center justify-center text-[12px] u-color-text-tertiary">
              داده‌ای برای نمودار موجودی ثبت نشده است.
            </div>
          )}
        </section>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="surface-card p-4">
          <div className="flex items-center gap-2 mb-1"><i className="icon-repeat text-[13px] u-color-text-tertiary" /><span className="text-[11.5px] u-color-text-tertiary">میانگین نسبت فروش ۹۰ روزه به موجودی</span></div>
          <p className="text-[17px] font-display font-bold leading-none">{numberFa(report.summary.averageTurnover90, 2)}×</p>
        </div>
        <div className="surface-card p-4">
          <div className="flex items-center gap-2 mb-1"><i className="icon-calendar-clock text-[13px] u-color-text-tertiary" /><span className="text-[11.5px] u-color-text-tertiary">میانگین روز پوشش موجودی</span></div>
          <p className="text-[17px] font-display font-bold leading-none">{numberFa(report.summary.averageCoverageDays, 1)} <span className="text-[11px] font-normal u-color-text-tertiary">روز</span></p>
        </div>
        <div className="surface-card p-4">
          <div className="flex items-center gap-2 mb-1"><i className="icon-ruler text-[13px] u-color-text-tertiary" /><span className="text-[11.5px] u-color-text-tertiary">متراژ رزرو شده</span></div>
          <p className="text-[17px] font-display font-bold leading-none">{numberFa(report.summary.reservedMeterage, 3)} <span className="text-[11px] font-normal u-color-text-tertiary">متر</span></p>
        </div>
        <div className="surface-card p-4">
          <div className="flex items-center gap-2 mb-1"><i className="icon-archive text-[13px] u-color-text-tertiary" /><span className="text-[11.5px] u-color-text-tertiary">کالای راکد (۹۰+ روز)</span></div>
          <p className="text-[17px] font-display font-bold leading-none">{numberFa(report.summary.deadStockCount)} <span className="text-[11px] font-normal u-color-text-tertiary">محصول</span></p>
        </div>
      </div>

      <section className="surface-card !p-0 overflow-hidden">
        <div className="p-4 pb-3 border-b u-border-color-border-subtle">
          <div className="flex flex-wrap items-center justify-start gap-3">
            <div className="order-2 flex flex-wrap items-center gap-2">
              <DataTableSearch
                value={search}
                onChange={(value) => {
                  setSearch(value);
                  setPage(1);
                }}
                placeholder="جستجو در محصولات..."
                className="w-full sm:w-[220px]"
              />
              {report.specificationFilters.map((filter) => {
                const value = specFilters[filter.key] || "all";
                return (
                  <Select
                    key={filter.key}
                    aria-label={filter.label}
                    options={[
                      { value: "all", label: `همه ${filter.label}` },
                      ...filter.values.map((option) => ({ value: option, label: option })),
                    ]}
                    value={value}
                    onChange={(next) => {
                      setSpecFilters((current) => {
                        const updated = { ...current };
                        if (!next || next === "all") delete updated[filter.key];
                        else updated[filter.key] = next;
                        return updated;
                      });
                      setPage(1);
                    }}
                    isSearchable={filter.values.length > 8}
                    className="!min-w-[145px]"
                  />
                );
              })}
            </div>
            <div className="order-1">
              <h2 className="font-display font-bold text-[15px]">سطح موجودی محصولات</h2>
              <p className="text-[11px] u-color-text-tertiary mt-1">
                {search || Object.keys(specFilters).length
                  ? `${numberFa(report.resultCount)} نتیجه فیلترشده`
                  : `${numberFa(report.resultCount)} محصول`}
                <span className="mx-1.5">·</span>
                ارزش کل موجودی: {money(report.summary.inventoryValue)}
              </p>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto scroll-thin p-4 pt-2">
          <table className="data-table w-full min-w-[760px]">
            <thead>
              <tr>
                <th scope="col">محصول</th>
                <th scope="col">دسته‌بندی</th>
                <th scope="col">موجودی</th>
                <th scope="col">حد سفارش مجدد</th>
                <th scope="col">وضعیت</th>
              </tr>
            </thead>
            <tbody>
              {loading && !report.products.length ? (
                <tr><td colSpan={5} className="text-center py-10 u-color-text-tertiary">در حال دریافت موجودی...</td></tr>
              ) : report.products.length ? (
                report.products.map((row) => {
                  const meta = statusMeta(row.status);
                  return (
                    <tr key={row.id}>
                      <td>
                        <div className="font-semibold">{row.name}</div>
                        <div className="text-[10.5px] u-color-text-tertiary mt-0.5">{row.sku} · {row.factory} · آخرین فروش: {dateText(row.lastSaleAt)}</div>
                      </td>
                      <td className="u-color-text-tertiary">{row.category}</td>
                      <td>
                        <div className="font-semibold">{quantityText(row.stock, row.unit)}</div>
                        {row.reserved > 0 && <div className="text-[10.5px] u-color-text-tertiary mt-0.5">رزرو: {quantityText(row.reserved, row.unit)}</div>}
                      </td>
                      <td>{quantityText(row.reorderLevel, row.unit)}</td>
                      <td><span className={meta.className}>{meta.label}</span></td>
                    </tr>
                  );
                })
              ) : (
                <tr><td colSpan={5} className="text-center py-10 u-color-text-tertiary">نتیجه‌ای پیدا نشد.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-4 pb-4 pt-2 border-t u-border-color-border-subtle flex flex-wrap items-center justify-between gap-3">
          <DataTableLength value={pageSize} onChange={(value) => { setPageSize(value); setPage(1); }} />
          <DataTablePagination page={page} totalPages={Math.max(1, Math.ceil(report.resultCount / pageSize))} onChange={setPage} />
        </div>
      </section>
    </main>
  );
};

export default StockSummaryReport;
