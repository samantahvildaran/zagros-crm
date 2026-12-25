import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DateRangePicker from "../../../components/date-range-picker/DateRangePicker";
import type { DateRange } from "../../../components/date-range-picker/rangePresets";
import {
  DataTableLength,
  DataTablePagination,
  DataTableSearch,
  DataTableTh,
} from "../../../components/data-table/DataTableControls";
import { ManageColumnsList } from "../../../components/data-table/ManageColumns";
import Select from "../../../components/select/Select";
import { apiGet } from "../../../core/api/apiClient";
import { LAST_ROW_CELL_STYLE, useDataTable } from "../../../hooks/useDataTable";
import { useManagedColumns } from "../../../hooks/useManagedColumns";
import { useSettlementMethods } from "../../../hooks/useSettlementMethods";
import { settlementMethodLabel } from "../../../utils/settlementMethodLabel";
import { all_routes } from "../../../routes/all_routes";

type OrderStatus = "finalized";

type Order = {
  id: string;
  quoteId: number;
  customerId: string | null;
  customer: string;
  phone: string | null;
  items: number;
  total: number;
  settlementMethod: string;
  quoteStatus: string;
  status: OrderStatus;
  date: string;
  createdAt: string;
  shipmentId: number | null;
  shippingCompanyName: string | null;
};

type OrderSummary = { orderCount: number; totalAmount: number; totalMeters: number; averageAmount: number };
const EMPTY_SUMMARY: OrderSummary = { orderCount: 0, totalAmount: 0, totalMeters: 0, averageAmount: 0 };

type OrdersResponse = { summary: OrderSummary; total: number; orders: Order[]; counts: Record<string, number>; page: number; limit: number; hasMore: boolean };

type ColumnKey = "order" | "customer" | "meters" | "total" | "settlement" | "status" | "date";

const COLUMNS: { key: ColumnKey; label: string }[] = [
  { key: "order", label: "سفارش" },
  { key: "customer", label: "مشتری" },
  { key: "meters", label: "متراژ" },
  { key: "total", label: "مبلغ" },
  { key: "settlement", label: "روش تسویه" },
  { key: "status", label: "وضعیت" },
  { key: "date", label: "تاریخ" },
];

const COLUMN_INDEX = Object.fromEntries(COLUMNS.map((column, index) => [column.key, index + 1])) as Record<
  ColumnKey,
  number
>;

const STATUS_META: Record<string, { label: string; tone: string; icon: string }> = {
  finalized: { label: "پایان فروش", tone: "badge-success", icon: "icon-truck" },
};




const money = (value: number) => `${Number(value || 0).toLocaleString("fa-IR")} ریال`;
const meters = (value: number) => `${Number(value || 0).toLocaleString("fa-IR", { maximumFractionDigits: 3 })} متر`;
const dateText = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("fa-IR", { year: "numeric", month: "short", day: "numeric" });
};
const day = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 0 : date.getTime();
};

const cellText = (order: Order, key: ColumnKey, settlementOptions: readonly { value: string; label: string }[]) => {
  const status = STATUS_META[order.status] || { label: order.status || "—", tone: "badge-neutral", icon: "icon-circle" };
  return (
    {
      order: order.id,
      customer: `${order.customer || "—"} ${order.phone || ""}`.trim(),
      meters: meters(order.items),
      total: money(order.total),
      settlement: settlementMethodLabel(order.settlementMethod, settlementOptions),
      status: status.label,
      date: dateText(order.date || order.createdAt),
    } as Record<ColumnKey, string>
  )[key];
};

const sortValue = (order: Order, key: ColumnKey | undefined, settlementOptions: readonly { value: string; label: string }[]) => {
  switch (key) {
    case "order":
      return order.quoteId;
    case "meters":
      return Number(order.items || 0);
    case "total":
      return Number(order.total || 0);
    case "date":
      return day(order.date || order.createdAt);
    default:
      return key ? cellText(order, key, settlementOptions) : undefined;
  }
};

const Orders = () => {
  const { methods: settlementOptions } = useSettlementMethods();
  const [response, setResponse] = useState<OrdersResponse>({ summary: EMPTY_SUMMARY, total: 0, orders: [], counts: {}, page: 1, limit: 15, hasMore: false });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [settlementFilter, setSettlementFilter] = useState("all");
  const [dateRange, setDateRange] = useState<DateRange | null>(null);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const columns = useManagedColumns(COLUMNS);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    apiGet<OrdersResponse>("/panel/orders", {
      q: debouncedSearch || undefined,
      settlement: settlementFilter !== "all" ? settlementFilter : undefined,
      dateFrom: dateRange?.[0]?.toISOString(),
      dateTo: dateRange?.[1]?.toISOString(),
      page,
      limit: pageSize,
    })
      .then((data) => {
        if (!active) return;
        setResponse({
          total: Number(data?.total || 0),
          orders: Array.isArray(data?.orders) ? data.orders : [],
          counts: data?.counts || {},
          summary: data?.summary || EMPTY_SUMMARY,
          page: Number(data?.page || page),
          limit: Number(data?.limit || pageSize),
          hasMore: Boolean(data?.hasMore),
        });
      })
      .catch((e: unknown) => {
        if (!active) return;
        setResponse({ summary: EMPTY_SUMMARY, total: 0, orders: [], counts: {}, page: 1, limit: pageSize, hasMore: false });
        setError(e instanceof Error ? e.message : "دریافت سفارش‌ها از سرور ناموفق بود.");
      })
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [reloadKey, debouncedSearch, settlementFilter, dateRange, page, pageSize]);

  const summaryCards = [
    { label: "تعداد سفارش‌ها", value: response.summary.orderCount.toLocaleString("fa-IR"), icon: "icon-shopping-bag", tone: "badge-primary" },
    { label: "مبلغ کل فروش", value: money(response.summary.totalAmount), icon: "icon-receipt", tone: "badge-success" },
    { label: "متراژ کل", value: meters(response.summary.totalMeters), icon: "icon-package", tone: "badge-info" },
    { label: "میانگین مبلغ سفارش", value: money(response.summary.averageAmount), icon: "icon-chart-no-axes-column", tone: "badge-accent" },
  ];

  const table = useDataTable(response.orders, {
    cellText: (order, column) => cellText(order, COLUMNS[column - 1]?.key ?? "order", settlementOptions),
    rowText: (order) => COLUMNS.map((column) => cellText(order, column.key, settlementOptions)).join("\n"),
    sortValue: (order, column) => sortValue(order, COLUMNS[column - 1]?.key, settlementOptions),
    pageSize: 50,
  });
  const totalPages = Math.max(1, Math.ceil(response.total / pageSize));

  const lastRowId = table.rows[table.rows.length - 1]?.id;

  const renderCell = (order: Order, key: ColumnKey, cellStyle?: CSSProperties) => {
    if (key === "order") {
      return (
        <td key={key} style={cellStyle}>
          <Link to={`${all_routes.orderView}/${order.quoteId}`} className="font-semibold u-color-color-primary-600 hover:underline">
            {order.id}
          </Link>
        </td>
      );
    }
    if (key === "customer") {
      return (
        <td key={key} style={cellStyle}>
          <span className="block font-medium">{order.customer || "—"}</span>
          {order.phone ? <span className="block text-[10.5px] u-color-text-tertiary" dir="ltr">{order.phone}</span> : null}
        </td>
      );
    }
    if (key === "status") {
      const meta = STATUS_META[order.status] || { label: order.status || "—", tone: "badge-neutral", icon: "icon-circle" };
      return (
        <td key={key} style={cellStyle}>
          <span className={`badge-soft ${meta.tone}`}>
            <i className={`${meta.icon} text-[9px]`} />
            {meta.label}
          </span>
        </td>
      );
    }
    if (key === "total") {
      return (
        <td key={key} className="font-semibold" style={cellStyle}>
          {money(order.total)}
        </td>
      );
    }
    return (
      <td key={key} style={cellStyle} className={key === "meters" ? "font-medium" : "u-color-text-tertiary"}>
        {cellText(order, key, settlementOptions)}
      </td>
    );
  };

  return (
    <>
      <Breadcrumb title="سفارش‌ها" />
      <main dir="rtl" className="p-4 lg:p-6 !pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">سفارش‌ها</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              {loading ? "در حال دریافت سفارش‌ها..." : `${response.total.toLocaleString("fa-IR")} سفارش با بارگیری نهایی‌شده و پایان فروش`}
            </p>
          </div>
          <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setReloadKey((v) => v + 1)}>
            <i className="icon-refresh-cw text-[13px]" />
            بروزرسانی
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4" aria-label="آمار سفارش‌ها" aria-busy={loading}>
          {summaryCards.map(card => (
            <article key={card.label} className="surface-card p-4 min-w-0">
              <div className="flex items-center gap-2">
                <span className={`badge-soft ${card.tone}`}><i aria-hidden="true" className={card.icon} /></span>
                <h2 className="text-[12.5px] font-semibold u-color-text-tertiary">{card.label}</h2>
              </div>
              <p className="text-[18px] font-display font-bold mt-3 break-words">{loading || error ? "—" : card.value}</p>
            </article>
          ))}
        </div>

        {error ? <div className="surface-card p-3 text-[12.5px] u-color-color-danger-600">{error}</div> : null}

        <div className="surface-card !p-3.5">
          <div className="pb-3 flex items-center justify-between gap-3 flex-wrap">
            <h2 className="text-[15px] font-display font-bold">فهرست سفارش‌ها</h2>
          </div>
          <div className="pb-3 flex flex-wrap items-center justify-start gap-2.5 text-start">
            <DataTableSearch value={search} onChange={(value) => { setSearch(value); setPage(1); }} />
            <Select
              aria-label="روش تسویه"
              options={[
                { value: "all", label: "همه روش‌های تسویه" },
                ...settlementOptions,
              ]}
              value={settlementFilter}
              onChange={(value) => { setSettlementFilter(value ?? "all"); setPage(1); }}
            />
            <DateRangePicker aria-label="بازه تاریخ سفارش" onChange={(value) => { setDateRange(value); setPage(1); }} />
            <div className="hs-dropdown [--auto-close:outside] relative">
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
          <div className="overflow-x-auto scroll-thin">
            <table className="datatable data-table w-full min-w-[1040px]">
              <thead>
                <tr>
                  {columns.visible.map((key) => (
                    <DataTableTh key={key} column={COLUMN_INDEX[key]} sort={table.sort} onSort={table.toggleSort}>
                      {COLUMNS[COLUMN_INDEX[key] - 1].label}
                    </DataTableTh>
                  ))}
                  <th>جزئیات</th>
                </tr>
              </thead>
              <tbody>
                {table.rows.map((order) => {
                  const cellStyle = order.id === lastRowId ? LAST_ROW_CELL_STYLE : undefined;
                  return (
                    <tr key={order.id}>
                      {columns.visible.map((key) => renderCell(order, key, cellStyle))}
                      <td style={cellStyle}>
                        <Link
                          to={`${all_routes.orderView}/${order.quoteId}`}
                          className="btn btn-outline btn-sm !text-[11px] whitespace-nowrap"
                          title="مشاهده جزئیات"
                          aria-label={`مشاهده جزئیات ${order.id}`}
                        >
                          <i aria-hidden="true" className="icon-eye text-[12px]" />
                          مشاهده جزئیات
                        </Link>
                      </td>
                    </tr>
                  );
                })}
                {!loading && response.total === 0 ? (
                  <tr>
                    <td colSpan={columns.visible.length + 1} className="py-12 text-center u-color-text-tertiary">
                      سفارشی با بارگیری نهایی‌شده برای نمایش وجود ندارد.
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
      </main>
    </>
  );
};

export default Orders;
