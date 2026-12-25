import { useEffect, useMemo, useState, type CSSProperties } from "react";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import {
  DataTableLength,
  DataTablePagination,
  DataTableSearch,
  DataTableTh,
} from "../../../components/data-table/DataTableControls";
import { ManageColumnsList } from "../../../components/data-table/ManageColumns";
import Select from "../../../components/select/Select";
import { apiAssetUrl, apiGet } from "../../../core/api/apiClient";
import { LAST_ROW_CELL_STYLE, useDataTable } from "../../../hooks/useDataTable";
import { useManagedColumns } from "../../../hooks/useManagedColumns";
import ProductStatsStrip from "./ProductStatsStrip";
import ProductMessengerPanel, { type SharedProduct } from "./ProductMessengerPanel";

type ApiProductStatus = "active" | "low_stock" | "out_of_stock" | "draft" | string;

type ApiProduct = {
  id: number;
  sku: string;
  name: string;
  imageUrl: string | null;
  category: string;
  brand: string;
  factoryId: number;
  factory: string;
  size: string;
  soilType: string;
  status: ApiProductStatus;
  stock: number;
  sales: number;
  revenue: number;
  orderCount: number;
  trend: number[];
  rating: number | null;
  price: number;
  updatedAt: string;
};

type ProductsResponse = {
  summary: { total: number; active: number; lowStock: number; outOfStock: number };
  products: ApiProduct[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
  categories: string[];
  factories: { id: number; name: string }[];
  sizes: string[];
  soilTypes: string[];
};

type ColumnKey =
  | "product"
  | "sku"
  | "status"
  | "inventory"
  | "modified";

const COLUMNS: { key: ColumnKey; label: string }[] = [
  { key: "product", label: "محصول" },
  { key: "sku", label: "SKU" },
  { key: "status", label: "وضعیت" },
  { key: "inventory", label: "موجودی" },
  { key: "modified", label: "آخرین ویرایش" },
];

const COLUMN_INDEX = Object.fromEntries(COLUMNS.map((column, index) => [column.key, index + 1])) as Record<
  ColumnKey,
  number
>;

const STATUS_META: Record<string, { label: string; badge: string }> = {
  active: { label: "فعال", badge: "badge-success" },
  low_stock: { label: "موجودی کم", badge: "badge-warning" },
  out_of_stock: { label: "ناموجود", badge: "badge-danger" },
  draft: { label: "غیرفعال", badge: "badge-neutral" },
};

const meters = (value: number) => `${Number(value || 0).toLocaleString("fa-IR", { maximumFractionDigits: 3 })} متر`;
const dateText = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("fa-IR");
};
const day = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 0 : date.getTime();
};

const cellText = (product: ApiProduct, key: ColumnKey) => {
  const status = STATUS_META[product.status] || { label: product.status || "—", badge: "badge-neutral" };
  return (
    {
      product: `${product.name} ${product.factory || ""}`.trim(),
      sku: product.sku,
      status: status.label,
      inventory: meters(product.stock),
      modified: dateText(product.updatedAt),
    } as Record<ColumnKey, string>
  )[key];
};

const sortValue = (product: ApiProduct, key: ColumnKey | undefined) => {
  switch (key) {
    case "product":
      return product.name;
    case "inventory":
      return Number(product.stock || 0);
    case "modified":
      return day(product.updatedAt);
    default:
      return key ? cellText(product, key) : undefined;
  }
};

const ProductsList = () => {
  const [response, setResponse] = useState<ProductsResponse>({
    summary: { total: 0, active: 0, lowStock: 0, outOfStock: 0 },
    products: [], total: 0, page: 1, limit: 15, hasMore: false, categories: [], factories: [], sizes: [], soilTypes: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [factoryFilter, setFactoryFilter] = useState("all");
  const [sizeFilter, setSizeFilter] = useState("all");
  const [soilTypeFilter, setSoilTypeFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const columns = useManagedColumns(COLUMNS);
  const [sharedProducts, setSharedProducts] = useState<SharedProduct[]>([]);
  const selectedProductIds = useMemo(() => new Set(sharedProducts.map((product) => product.id)), [sharedProducts]);
  const removeSharedProduct = (id: number) => setSharedProducts((current) => current.filter((product) => product.id !== id));
  const addSharedProduct = (product: ApiProduct) => setSharedProducts((current) => {
    if (current.some((item) => item.id === product.id) || current.length >= 30) return current;
    return [...current, { id: product.id, name: product.name, sku: product.sku, factory: product.factory, stock: product.stock, price: product.price }];
  });

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    apiGet<ProductsResponse>("/panel/products", {
      q: debouncedSearch || undefined,
      factoryId: factoryFilter !== "all" ? Number(factoryFilter) : undefined,
      size: sizeFilter !== "all" ? sizeFilter : undefined,
      soilType: soilTypeFilter !== "all" ? soilTypeFilter : undefined,
      page,
      limit: pageSize,
    })
      .then((data) => {
        if (!active) return;
        setResponse({
          summary: {
            total: Number(data?.summary?.total || 0),
            active: Number(data?.summary?.active || 0),
            lowStock: Number(data?.summary?.lowStock || 0),
            outOfStock: Number(data?.summary?.outOfStock || 0),
          },
          products: Array.isArray(data?.products) ? data.products : [],
          total: Number(data?.total || 0),
          page: Number(data?.page || page),
          limit: Number(data?.limit || pageSize),
          hasMore: Boolean(data?.hasMore),
          categories: Array.isArray(data?.categories) ? data.categories : [],
          factories: Array.isArray(data?.factories) ? data.factories : [],
          sizes: Array.isArray(data?.sizes) ? data.sizes : [],
          soilTypes: Array.isArray(data?.soilTypes) ? data.soilTypes : [],
        });
      })
      .catch((e: unknown) => {
        if (!active) return;
        setResponse({ summary: { total: 0, active: 0, lowStock: 0, outOfStock: 0 }, products: [], total: 0, page: 1, limit: pageSize, hasMore: false, categories: [], factories: [], sizes: [], soilTypes: [] });
        setError(e instanceof Error ? e.message : "دریافت محصولات از سرور ناموفق بود.");
      })
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [reloadKey, debouncedSearch, factoryFilter, sizeFilter, soilTypeFilter, page, pageSize]);

  const factoryOptions = useMemo(
    () => [
      { value: "all", label: "همه کارخانه‌ها" },
      ...response.factories.map((factory) => ({ value: String(factory.id), label: factory.name })),
    ],
    [response.factories],
  );

  const sizeOptions = useMemo(
    () => [{ value: "all", label: "همه سایزها" }, ...response.sizes.map((value) => ({ value, label: value }))],
    [response.sizes],
  );

  const soilTypeOptions = useMemo(
    () => [{ value: "all", label: "همه انواع خاک" }, ...response.soilTypes.map((value) => ({ value, label: value }))],
    [response.soilTypes],
  );

  const table = useDataTable(response.products, {
    cellText: (product, column) => cellText(product, COLUMNS[column - 1]?.key ?? "product"),
    rowText: (product) => COLUMNS.map((column) => cellText(product, column.key)).join("\n"),
    sortValue: (product, column) => sortValue(product, COLUMNS[column - 1]?.key),
    pageSize: 50,
  });
  const totalPages = Math.max(1, Math.ceil(response.total / pageSize));

  const lastRowId = table.rows[table.rows.length - 1]?.id;

  const renderCell = (product: ApiProduct, key: ColumnKey, cellStyle?: CSSProperties) => {
    if (key === "product") {
      return (
        <td key={key} style={cellStyle}>
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center size-9 rounded-lg shrink-0 overflow-hidden u-background-surface-sunken">
              {product.imageUrl ? (
                <img src={apiAssetUrl(product.imageUrl)} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <i className="icon-package text-[16px] u-color-text-tertiary" />
              )}
            </span>
            <span className="min-w-0">
              <span className="block font-medium truncate">{product.name}</span>
              <span className="text-[10.5px] u-color-text-tertiary">{product.factory || "—"}</span>
            </span>
          </div>
        </td>
      );
    }
    if (key === "status") {
      const meta = STATUS_META[product.status] || { label: product.status || "—", badge: "badge-neutral" };
      return (
        <td key={key} style={cellStyle}>
          <span className={`badge-soft ${meta.badge}`}>{meta.label}</span>
        </td>
      );
    }
    if (key === "inventory") {
      const stock = Number(product.stock || 0);
      const badge = stock <= 0 ? "badge-danger" : stock <= 20 ? "badge-warning" : "badge-success";
      return (
        <td key={key} style={cellStyle}>
          <span className={`badge-soft ${badge}`}>{meters(stock)}</span>
        </td>
      );
    }
    return (
      <td key={key} style={cellStyle} className="u-color-text-tertiary">
        {cellText(product, key)}
      </td>
    );
  };

  return (
    <>
      <Breadcrumb title="محصولات" />
      <main dir="rtl" className="p-4 lg:p-6 !pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">محصولات</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              {loading
                ? "در حال دریافت اطلاعات واقعی از بک‌اند..."
                : `${response.summary.total.toLocaleString("fa-IR")} محصول ثبت‌شده`}
            </p>
          </div>
          <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setReloadKey((v) => v + 1)}>
            <i className="icon-refresh-cw text-[13px]" />
            بروزرسانی
          </button>
        </div>

        <ProductStatsStrip variant="list" summary={response.summary} />

        {error ? <div className="surface-card p-3 text-[12.5px] u-color-color-danger-600">{error}</div> : null}

        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Select
              aria-label="کارخانه"
              options={factoryOptions}
              value={factoryFilter}
              onChange={(value) => { setFactoryFilter(value ?? "all"); setPage(1); }}
            />
            <Select
              aria-label="سایز"
              options={sizeOptions}
              value={sizeFilter}
              onChange={(value) => { setSizeFilter(value ?? "all"); setPage(1); }}
            />
            <Select
              aria-label="نوع خاک"
              options={soilTypeOptions}
              value={soilTypeFilter}
              onChange={(value) => { setSoilTypeFilter(value ?? "all"); setPage(1); }}
            />
            <div className="hs-dropdown [--auto-close:outside] relative ms-auto">
              <button type="button" className="hs-dropdown-toggle btn btn-outline !text-[12.5px]" aria-haspopup="menu">
                <i className="icon-columns-3 text-[13px]" />
                ستون‌ها
              </button>
              <div className="hs-dropdown-menu hidden opacity-0 hs-dropdown-open:opacity-100 transition-[opacity,margin] duration w-56 surface-card !p-2 z-50" role="menu">
                <p className="px-2 py-1.5 text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">مدیریت ستون‌ها</p>
                <ManageColumnsList manager={columns} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_350px] gap-4 items-start">
        <div className="surface-card !p-3.5 overflow-hidden min-w-0">
          <div className="pb-3 flex items-center justify-between gap-3 flex-wrap">
            <h2 className="text-[15px] font-display font-bold">فهرست محصولات</h2>
            <DataTableSearch value={search} onChange={(value) => { setSearch(value); setPage(1); }} />
          </div>
          <div className="overflow-x-auto scroll-thin">
            <table className="datatable data-table w-full min-w-[680px]">
              <thead>
                <tr>
                  {columns.visible.map((key) => (
                    <DataTableTh key={key} column={COLUMN_INDEX[key]} sort={table.sort} onSort={table.toggleSort}>
                      {COLUMNS[COLUMN_INDEX[key] - 1].label}
                    </DataTableTh>
                  ))}
                  <th scope="col" className="whitespace-nowrap">افزودن</th>
                </tr>
              </thead>
              <tbody>
                {table.rows.map((product) => {
                  const cellStyle = product.id === lastRowId ? LAST_ROW_CELL_STYLE : undefined;
                  const chosen = selectedProductIds.has(product.id);
                  return <tr key={product.id}>{columns.visible.map((key) => renderCell(product, key, cellStyle))}
                    <td style={cellStyle}><button type="button" className={`btn btn-sm whitespace-nowrap ${chosen ? "btn-outline" : "btn-primary"}`}
                      disabled={chosen || sharedProducts.length >= 30} onClick={() => addSharedProduct(product)}
                      aria-label={`${chosen ? "افزوده شده" : "افزودن"} ${product.name}`}>
                      <i className={`${chosen ? "icon-check" : "icon-plus"} text-[12px]`} />{chosen ? "افزوده شد" : "افزودن"}
                    </button></td>
                  </tr>;
                })}
                {!loading && response.total === 0 ? (
                  <tr>
                    <td colSpan={columns.visible.length + 1} className="py-12 text-center u-color-text-tertiary">
                      محصولی برای نمایش وجود ندارد.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
          <div className="grid grid-cols-12 gap-2 p-3.5 border-t u-border-color-border-subtle">
            <div className="sm:col-span-6 col-span-12">
              <div className="flex justify-center sm:block">
                <DataTableLength value={pageSize} onChange={(value) => { setPageSize(value); setPage(1); }} />
              </div>
            </div>
            <div className="sm:col-span-6 col-span-12 flex items-center sm:justify-end justify-center">
              <DataTablePagination page={page} totalPages={totalPages} onChange={setPage} />
            </div>
          </div>
        </div>
        <ProductMessengerPanel products={sharedProducts} removeProduct={removeSharedProduct} clearProducts={() => setSharedProducts([])} />
        </div>
      </main>
    </>
  );
};

export default ProductsList;
