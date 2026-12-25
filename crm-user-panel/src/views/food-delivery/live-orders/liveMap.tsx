import { useEffect, useMemo, useState } from "react";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { DataTableSearch } from "../../../components/data-table/DataTableControls";
import DatePicker from "../../../components/date-picker/DatePicker";
import Select from "../../../components/select/Select";
import { apiGet } from "../../../core/api/apiClient";
import LoadingWorkspace from "./LoadingWorkspace";

type LoadingRecord = {
  id: number;
  quoteId: number;
  origin: string;
  destination: string;
  customerName: string;
  customerPhone: string | null;
  vehicleType: string | null;
  shippingCompanyName: string | null;
  meterage: number;
  freightAmount: number;
  quoteTotal: number;
  quoteDate: string | null;
  finalizedAt: string;
};

type LoadingsResponse = {
  origin: string;
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
  summary: {
    total: number;
    today: number;
    thisMonth: number;
    totalMeterage: number;
    destinationCount: number;
    totalFreightAmount: number;
  };
  loadings: LoadingRecord[];
};

const EMPTY_RESPONSE: LoadingsResponse = {
  origin: "یزد",
  total: 0,
  page: 1,
  limit: 15,
  hasMore: false,
  summary: {
    total: 0,
    today: 0,
    thisMonth: 0,
    totalMeterage: 0,
    destinationCount: 0,
    totalFreightAmount: 0,
  },
  loadings: [],
};

const faNumber = (value: number, maximumFractionDigits = 0) =>
  Number(value || 0).toLocaleString("fa-IR", { maximumFractionDigits });

const meterageText = (value: number) => `${faNumber(value, 3)} متر`;

const dateText = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("fa-IR", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const ROUTE_POSITIONS = [
  { x: 17, y: 23, left: "12%", top: "17%" },
  { x: 80, y: 24, left: "74%", top: "18%" },
  { x: 20, y: 58, left: "14%", top: "51%" },
  { x: 79, y: 57, left: "72%", top: "50%" },
  { x: 51, y: 18, left: "45%", top: "12%" },
] as const;

const LiveMap = () => {
  const [data, setData] = useState<LoadingsResponse>(EMPTY_RESPONSE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [shipmentStatus, setShipmentStatus] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    apiGet<LoadingsResponse>("/panel/loadings", {
      q: debouncedSearch || undefined,
      dateFrom: dateFrom || undefined,
      dateTo: dateTo || undefined,
      page: 1,
      limit: 12,
    })
      .then((response) => {
        if (!active) return;
        setData({
          origin: response?.origin || "یزد",
          total: Number(response?.total || 0),
          page: Number(response?.page || 1),
          limit: Number(response?.limit || 12),
          hasMore: Boolean(response?.hasMore),
          summary: {
            total: Number(response?.summary?.total || 0),
            today: Number(response?.summary?.today || 0),
            thisMonth: Number(response?.summary?.thisMonth || 0),
            totalMeterage: Number(response?.summary?.totalMeterage || 0),
            destinationCount: Number(response?.summary?.destinationCount || 0),
            totalFreightAmount: Number(response?.summary?.totalFreightAmount || 0),
          },
          loadings: Array.isArray(response?.loadings) ? response.loadings : [],
        });
      })
      .catch((reason: unknown) => {
        if (!active) return;
        setData(EMPTY_RESPONSE);
        setError(
          reason instanceof Error
            ? reason.message
            : "دریافت اطلاعات بارگیری از سرور ناموفق بود.",
        );
      })
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [reloadKey, debouncedSearch, dateFrom, dateTo]);

  const routeNodes = useMemo(() => {
    const unique = new Map<string, LoadingRecord>();
    for (const row of data.loadings) {
      const destination = String(row.destination || "").trim();
      if (!destination || destination === "مقصد ثبت نشده" || unique.has(destination)) continue;
      unique.set(destination, row);
      if (unique.size >= ROUTE_POSITIONS.length) break;
    }

    return Array.from(unique.values()).map((row, index) => ({
      ...row,
      ...ROUTE_POSITIONS[index],
    }));
  }, [data.loadings]);

  const stats = [
    {
      label: "کل بارگیری‌های نهایی‌شده",
      value: faNumber(data.summary.total),
      icon: "icon-truck",
      chip: "is-primary",
    },
    {
      label: "بارگیری امروز",
      value: faNumber(data.summary.today),
      icon: "icon-calendar-check",
      chip: "is-success",
    },
    {
      label: "بارگیری این ماه",
      value: faNumber(data.summary.thisMonth),
      icon: "icon-calendar-days",
      chip: "is-info",
    },
    {
      label: "متراژ ارسال‌شده",
      value: meterageText(data.summary.totalMeterage),
      icon: "icon-ruler",
      chip: "is-warning",
    },
    {
      label: "تعداد مقصدها",
      value: faNumber(data.summary.destinationCount),
      icon: "icon-map-pin",
      chip: "is-success",
    },
  ];

  return (
    <>
      <Breadcrumb title="بارگیری‌ها" />
      <main dir="rtl" className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-bold text-[19px]">بارگیری‌ها</h1>
              <span className="badge-soft badge-success !text-[10.5px]">اطلاعات واقعی</span>
            </div>
            <p className="text-[12px] mt-1 u-color-text-tertiary">
              ثبت و پیگیری سفارش‌های آماده بارگیری و نمایش مسیر بارهای ارسال‌شده از یزد
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline !text-[12.5px]"
            onClick={() => setReloadKey((value) => value + 1)}
            disabled={loading}
          >
            <i className={`icon-refresh-cw text-[13px] ${loading ? "animate-spin" : ""}`} />
            به‌روزرسانی
          </button>
        </div>

        {error ? (
          <div className="surface-card p-4 flex flex-wrap items-center justify-between gap-3 border border-[var(--color-danger-200)]">
            <div className="flex items-center gap-2 text-[12.5px] u-color-color-danger-600">
              <i className="icon-alert-circle text-[16px]" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              className="btn btn-outline !text-[11.5px]"
              onClick={() => setReloadKey((value) => value + 1)}
            >
              تلاش دوباره
            </button>
          </div>
        ) : null}

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
          {stats.map((stat) => (
            <div key={stat.label} className="surface-card p-4 flex items-center gap-3">
              <span className={`icon-chip ${stat.chip} size-9 shrink-0`}>
                <i className={`${stat.icon} text-[16px]`} />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] u-color-text-tertiary">{stat.label}</p>
                <p className="text-[16px] font-display font-bold mt-0.5 truncate">
                  {loading ? "..." : stat.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-0 overflow-hidden xl:col-span-8">
            <div className="h-[440px] relative overflow-hidden live-map-dot-grid">
              <div className="absolute inset-0 live-map-grid-lines" />

              <div className="absolute top-3 right-3 rounded-lg px-3 py-1.5 flex items-center gap-1.5 text-[10.5px] font-semibold surface-card z-10">
                <i className="icon-route text-[12px] u-color-color-primary-600" />
                نمایش شماتیک مسیرهای بارگیری
              </div>

              {routeNodes.length > 0 ? (
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  {routeNodes.map((node, index) => (
                    <path
                      key={`${node.destination}-${index}`}
                      d={`M 50 82 Q ${(50 + node.x) / 2} 50, ${node.x} ${node.y}`}
                      vectorEffect="non-scaling-stroke"
                      stroke="var(--color-primary-500)"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      fill="none"
                      opacity="0.55"
                    />
                  ))}
                </svg>
              ) : null}

              <span className="absolute bottom-[12%] left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10">
                <span className="grid place-items-center size-10 rounded-full shadow-md ring-4 bg-[var(--color-success-600)] text-[#fff] [--tw-ring-color:color-mix(in_srgb,var(--color-success-600)_20%,transparent)]">
                  <i className="icon-warehouse text-[16px]" />
                </span>
                <span className="rounded-full px-3 py-1 text-[11px] font-bold whitespace-nowrap surface-card">
                  مبدأ بارگیری: {data.origin || "یزد"}
                </span>
              </span>

              {routeNodes.map((node) => (
                <span
                  key={node.destination}
                  className="absolute flex flex-col items-center gap-1 z-10"
                  style={{ left: node.left, top: node.top }}
                >
                  <span className="grid place-items-center size-8 rounded-full shadow-sm ring-4 bg-[var(--color-primary-600)] text-[#fff] [--tw-ring-color:color-mix(in_srgb,var(--color-primary-600)_20%,transparent)]">
                    <i className="icon-map-pin text-[14px]" />
                  </span>
                  <span className="rounded-full px-2.5 py-1 text-[10.5px] font-semibold whitespace-nowrap surface-card max-w-[180px] truncate">
                    {node.destination}
                  </span>
                </span>
              ))}

              {!loading && routeNodes.length === 0 ? (
                <div className="absolute inset-0 grid place-items-center px-6">
                  <div className="surface-card px-5 py-4 text-center max-w-sm">
                    <i className="icon-map text-[24px] u-color-text-tertiary" />
                    <p className="text-[12.5px] font-semibold mt-2">هنوز مقصد نهایی‌شده‌ای ثبت نشده است.</p>
                    <p className="text-[11px] mt-1 u-color-text-tertiary">
                      پس از نهایی‌شدن بارگیری، مسیر یزد تا مقصد در این بخش نمایش داده می‌شود.
                    </p>
                  </div>
                </div>
              ) : null}
            </div>
            <div className="flex flex-wrap items-center gap-4 px-4 py-2.5 border-t u-border-color-border-subtle">
              <span className="flex items-center gap-1.5 text-[11px]">
                <span className="size-2.5 rounded-full inline-block u-background-color-success-600" />
                مبدأ: یزد
              </span>
              <span className="flex items-center gap-1.5 text-[11px]">
                <span className="size-2.5 rounded-full inline-block u-background-color-primary-600" />
                مقصدهای ثبت‌شده
              </span>
              <span className="text-[11px] me-auto u-color-text-tertiary">
                نمایش مسیرها شماتیک است و موقعیت GPS را نشان نمی‌دهد.
              </span>
            </div>
          </div>

          <div className="surface-card !p-0 overflow-hidden xl:col-span-4">
            <div className="p-4 border-b flex items-center justify-between u-border-color-border-subtle">
              <h2 className="font-display font-bold text-[14px]">آخرین بارگیری‌ها</h2>
              <span className="badge-soft badge-neutral !text-[10.5px]">
                {faNumber(data.summary.total)} نهایی‌شده
              </span>
            </div>
            <div className="divide-y divide-[var(--border-subtle)] max-h-[478px] overflow-y-auto scroll-thin">
              {loading ? (
                <div className="p-6 text-center text-[12px] u-color-text-tertiary">در حال دریافت اطلاعات بارگیری...</div>
              ) : data.loadings.length === 0 ? (
                <div className="p-6 text-center text-[12px] u-color-text-tertiary">بارگیری نهایی‌شده‌ای برای نمایش وجود ندارد.</div>
              ) : (
                data.loadings.slice(0, 12).map((row) => (
                  <div key={row.id} className="flex items-start gap-2.5 p-3.5">
                    <span className="icon-chip is-primary size-9 shrink-0 mt-0.5">
                      <i className="icon-truck text-[15px]" />
                    </span>
                    <span className="block min-w-0 flex-1">
                      <span className="block text-[12.5px] font-semibold truncate">
                        یزد <span dir="ltr">←</span> {row.destination}
                      </span>
                      <span className="block text-[11px] u-color-text-tertiary truncate mt-0.5">
                        پیش‌فاکتور #{faNumber(row.quoteId)} · {row.customerName}
                      </span>
                      <span className="block text-[10.5px] u-color-text-tertiary mt-1">
                        {dateText(row.finalizedAt)}
                      </span>
                    </span>
                    <span className="badge-soft badge-success !text-[10px] shrink-0">نهایی‌شده</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <LoadingWorkspace
          toolbar={
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[minmax(300px,1fr)_190px_180px_180px] gap-2.5 items-center">
              <DataTableSearch
                value={search}
                onChange={setSearch}
                placeholder="جستجو: پیش‌فاکتور یا مشتری..."
                className="w-full"
              />
              <Select
                inputId="loading-status"
                aria-label="وضعیت بارگیری"
                options={[
                  { value: "", label: "همه وضعیت‌ها" },
                  { value: "ready", label: "آماده بارگیری" },
                  { value: "registered", label: "بارگیری ثبت‌شده" },
                  { value: "draft", label: "ثبت موقت / آماده ارسال" },
                  { value: "announced", label: "اعلام بار شده" },
                  { value: "finalized", label: "ارسال شد / پایان فروش" },
                ]}
                value={shipmentStatus}
                onChange={(value) => setShipmentStatus(value || "")}
                isSearchable={false}
                className="w-full min-w-0"
              />
              <DatePicker
                value={dateFrom || null}
                dateFormat="Y-m-d"
                onChange={(_dates, value) => setDateFrom(value)}
                placeholder="از تاریخ"
                className="w-full field-control !h-[38px]"
              />
              <DatePicker
                value={dateTo || null}
                dateFormat="Y-m-d"
                minDate={dateFrom || undefined}
                onChange={(_dates, value) => setDateTo(value)}
                placeholder="تا تاریخ"
                className="w-full field-control !h-[38px]"
              />
              </div>
          }
          search={debouncedSearch}
          status={shipmentStatus}
          dateFrom={dateFrom}
          dateTo={dateTo}
          reloadKey={reloadKey}
          onSaved={() => setReloadKey((value) => value + 1)}
        />
      </main>
    </>
  );
};

export default LiveMap;
