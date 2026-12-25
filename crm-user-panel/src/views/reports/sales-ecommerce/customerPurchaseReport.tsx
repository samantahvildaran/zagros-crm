import { useEffect, useMemo, useState } from "react";
import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import { Link } from "react-router-dom";
import { apiGet } from "../../../core/api/apiClient";
import { useChartPalette } from "../../../hooks/useChartPalette";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";

type PurchaseSummary = {
  totalCustomers: number;
  purchasingCustomers: number;
  totalRevenue: number;
  totalOrders: number;
  totalMeterage: number;
  averageLifetimeValue: number;
  vipAverageLifetimeValue: number;
  averageOrderValue: number;
  repeatRate: number;
  firstSaleAt: string | null;
  lastSaleAt: string | null;
};

type JourneyRow = { key: string; label: string; count: number };
type TrendRow = { month: string; revenue: number; orders: number; meterage: number };
type SegmentRow = { key: string; label: string; count: number };
type FrequencyRow = { key: string; label: string; count: number };
type CategoryRow = { name: string; revenue: number; meterage: number; orderCount: number };

type TopBuyer = {
  id: string;
  rank: number;
  name: string;
  phone: string | null;
  email: string | null;
  city: string | null;
  province: string | null;
  totalSpent: number;
  orderCount: number;
  averageOrderValue: number;
  lastOrderAt: string | null;
  isVip: boolean;
  isMember: boolean;
  isNew: boolean;
};

type PurchaseReportResponse = {
  generatedAt: string;
  summary: PurchaseSummary;
  journey: JourneyRow[];
  trend: TrendRow[];
  topBuyers: TopBuyer[];
  segments: SegmentRow[];
  purchaseFrequency: FrequencyRow[];
  preferredCategories: CategoryRow[];
};

const EMPTY_SUMMARY: PurchaseSummary = {
  totalCustomers: 0,
  purchasingCustomers: 0,
  totalRevenue: 0,
  totalOrders: 0,
  totalMeterage: 0,
  averageLifetimeValue: 0,
  vipAverageLifetimeValue: 0,
  averageOrderValue: 0,
  repeatRate: 0,
  firstSaleAt: null,
  lastSaleAt: null,
};

const EMPTY_RESPONSE: PurchaseReportResponse = {
  generatedAt: "",
  summary: EMPTY_SUMMARY,
  journey: [],
  trend: [],
  topBuyers: [],
  segments: [],
  purchaseFrequency: [],
  preferredCategories: [],
};

const numberFa = (value: number, maximumFractionDigits = 0) =>
  Number(value || 0).toLocaleString("fa-IR", { maximumFractionDigits });

const money = (value: number) => `${numberFa(value)} ریال`;
const meters = (value: number) => `${numberFa(value, 3)} متر`;
const percent = (value: number) => `${numberFa(value, 1)}٪`;

const dateText = (value?: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("fa-IR", { year: "numeric", month: "long", day: "numeric" });
};

const monthText = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("fa-IR", { year: "2-digit", month: "short" });
};

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("") || "م";

const escapeCsv = (value: unknown) => `"${String(value ?? "").replace(/"/g, '""')}"`;

const CustomerPurchaseReport = () => {
  const palette = useChartPalette();
  const [report, setReport] = useState<PurchaseReportResponse>(EMPTY_RESPONSE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [search, setSearch] = useState("");
  const [buyerFilter, setBuyerFilter] = useState("all");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    apiGet<PurchaseReportResponse>("/panel/reports/customer-purchases")
      .then((data) => {
        if (!active) return;
        setReport({
          generatedAt: data?.generatedAt || "",
          summary: { ...EMPTY_SUMMARY, ...(data?.summary || {}) },
          journey: Array.isArray(data?.journey) ? data.journey : [],
          trend: Array.isArray(data?.trend) ? data.trend : [],
          topBuyers: Array.isArray(data?.topBuyers) ? data.topBuyers : [],
          segments: Array.isArray(data?.segments) ? data.segments : [],
          purchaseFrequency: Array.isArray(data?.purchaseFrequency) ? data.purchaseFrequency : [],
          preferredCategories: Array.isArray(data?.preferredCategories) ? data.preferredCategories : [],
        });
      })
      .catch((reason: unknown) => {
        if (!active) return;
        setReport(EMPTY_RESPONSE);
        setError(reason instanceof Error ? reason.message : "دریافت گزارش خرید مشتریان از سرور ناموفق بود.");
      })
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [reloadKey]);

  const visibleBuyers = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("fa-IR");
    return report.topBuyers.filter((buyer) => {
      if (buyerFilter === "vip" && !buyer.isVip) return false;
      if (buyerFilter === "member" && !buyer.isMember) return false;
      if (buyerFilter === "new" && !buyer.isNew) return false;
      if (!query) return true;
      return [buyer.name, buyer.phone, buyer.email, buyer.city, buyer.province]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase("fa-IR")
        .includes(query);
    });
  }, [report.topBuyers, search, buyerFilter]);

  const trendOptions = useMemo<ApexOptions>(
    () => ({
      chart: { toolbar: { show: false }, fontFamily: "inherit", animations: { enabled: true } },
      colors: [palette.primary],
      dataLabels: { enabled: false },
      stroke: { curve: "smooth", width: 2.5 },
      fill: {
        type: "gradient",
        gradient: { shadeIntensity: 0.15, opacityFrom: 0.32, opacityTo: 0.04, stops: [0, 100] },
      },
      grid: { borderColor: palette.border, strokeDashArray: 4 },
      xaxis: {
        categories: report.trend.map((row) => monthText(row.month)),
        labels: { style: { colors: palette.subtleText, fontSize: "11px" } },
        axisBorder: { show: false },
        axisTicks: { show: false },
      },
      yaxis: {
        labels: {
          style: { colors: palette.subtleText, fontSize: "11px" },
          formatter: (value: number) => numberFa(value),
        },
      },
      tooltip: {
        y: { formatter: (value: number) => money(value) },
      },
      noData: { text: "داده‌ای برای نمایش وجود ندارد" },
    }),
    [palette, report.trend],
  );

  const segmentationOptions = useMemo<ApexOptions>(
    () => ({
      chart: { toolbar: { show: false }, fontFamily: "inherit" },
      labels: report.segments.map((row) => row.label),
      colors: [palette.info, palette.primary, palette.accent, palette.warning, palette.danger],
      legend: {
        position: "bottom",
        fontSize: "11px",
        labels: { colors: palette.text },
      },
      dataLabels: {
        enabled: true,
        formatter: (value: number) => `${numberFa(value, 0)}٪`,
      },
      tooltip: { y: { formatter: (value: number) => `${numberFa(value)} مشتری` } },
      stroke: { colors: [palette.surface] },
      noData: { text: "داده‌ای برای نمایش وجود ندارد" },
    }),
    [palette, report.segments],
  );

  const frequencyOptions = useMemo<ApexOptions>(
    () => ({
      chart: { toolbar: { show: false }, fontFamily: "inherit" },
      colors: [palette.primary],
      dataLabels: { enabled: false },
      plotOptions: { bar: { borderRadius: 4, columnWidth: "52%" } },
      grid: { borderColor: palette.border, strokeDashArray: 4 },
      xaxis: {
        categories: report.purchaseFrequency.map((row) => row.label),
        labels: { style: { colors: palette.subtleText, fontSize: "10px" } },
        axisBorder: { show: false },
        axisTicks: { show: false },
      },
      yaxis: {
        labels: {
          style: { colors: palette.subtleText, fontSize: "10px" },
          formatter: (value: number) => numberFa(value),
        },
      },
      tooltip: { y: { formatter: (value: number) => `${numberFa(value)} مشتری` } },
      noData: { text: "داده‌ای برای نمایش وجود ندارد" },
    }),
    [palette, report.purchaseFrequency],
  );

  const categoryOptions = useMemo<ApexOptions>(
    () => ({
      chart: { toolbar: { show: false }, fontFamily: "inherit" },
      colors: [palette.accent],
      dataLabels: { enabled: false },
      plotOptions: { bar: { horizontal: true, borderRadius: 4, barHeight: "55%" } },
      grid: { borderColor: palette.border, strokeDashArray: 4 },
      xaxis: {
        categories: report.preferredCategories.map((row) => row.name),
        labels: {
          style: { colors: palette.subtleText, fontSize: "10px" },
          formatter: (value: string) => numberFa(Number(value)),
        },
      },
      yaxis: { labels: { style: { colors: palette.text, fontSize: "11px" } } },
      tooltip: { y: { formatter: (value: number) => money(value) } },
      noData: { text: "داده‌ای برای نمایش وجود ندارد" },
    }),
    [palette, report.preferredCategories],
  );

  const exportCsv = () => {
    const headers = ["رتبه", "مشتری", "تلفن", "شهر", "تعداد خرید", "ارزش خرید", "میانگین هر خرید", "آخرین خرید"];
    const rows = report.topBuyers.map((buyer) => [
      buyer.rank,
      buyer.name,
      buyer.phone || "",
      buyer.city || buyer.province || "",
      buyer.orderCount,
      buyer.totalSpent,
      buyer.averageOrderValue,
      buyer.lastOrderAt ? dateText(buyer.lastOrderAt) : "",
    ]);
    const csv = `\uFEFF${[headers, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\n")}`;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "گزارش-خرید-مشتریان.csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const journeyBase = Math.max(report.journey[0]?.count || 0, 1);
  const topBuyerValue = Math.max(...report.topBuyers.map((buyer) => buyer.totalSpent), 1);
  const topTenValue = report.topBuyers.reduce((sum, buyer) => sum + Number(buyer.totalSpent || 0), 0);
  const topTenAverageOrder = report.topBuyers.length
    ? report.topBuyers.reduce((sum, buyer) => sum + Number(buyer.averageOrderValue || 0), 0) / report.topBuyers.length
    : 0;
  const newTopBuyers = report.topBuyers.filter((buyer) => buyer.isNew).length;

  if (loading) {
    return (
      <main className="p-4 lg:p-6" dir="rtl">
        <div className="surface-card min-h-[420px] grid place-items-center">
          <div className="text-center">
            <i className="icon-loader animate-spin text-[28px] u-color-color-primary-600" />
            <p className="mt-3 text-[13px] u-color-text-tertiary">در حال دریافت گزارش خرید مشتریان…</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full" dir="rtl">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-[21px]">گزارش خرید مشتریان</h1>
          <p className="text-[12.5px] mt-1 u-color-text-tertiary">
            {numberFa(report.summary.totalCustomers)} مشتری بررسی شده
            <span className="mx-1.5">•</span>
            میانگین ارزش مشتری {money(report.summary.averageLifetimeValue)}
            {report.summary.firstSaleAt || report.summary.lastSaleAt ? (
              <>
                <span className="mx-1.5">•</span>
                {dateText(report.summary.firstSaleAt)} تا {dateText(report.summary.lastSaleAt)}
              </>
            ) : null}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setReloadKey((value) => value + 1)}>
            <i className="icon-refresh-cw text-[13px]" />
            به‌روزرسانی
          </button>
          <button type="button" className="btn btn-primary !text-[12.5px]" onClick={exportCsv} disabled={!report.topBuyers.length}>
            <i className="icon-file-down text-[13px]" />
            دریافت خروجی
          </button>
        </div>
      </div>

      {error ? (
        <div className="surface-card p-4 border border-[var(--color-danger-200)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[12.5px]">
              <i className="icon-circle-alert u-color-color-danger-500" />
              <span>{error}</span>
            </div>
            <button type="button" className="btn btn-outline !text-[12px]" onClick={() => setReloadKey((value) => value + 1)}>
              تلاش دوباره
            </button>
          </div>
        </div>
      ) : null}

      <div className="surface-card p-3 sticky top-[64px] z-30">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 min-w-[230px]">
            <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="جستجو در مشتریان برتر بر اساس نام، تلفن، ایمیل یا شهر…"
              className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
            />
          </div>
          <Select
            value={buyerFilter}
            onChange={(value) => setBuyerFilter(value || "all")}
            options={[
              { value: "all", label: "همه مشتریان برتر" },
              { value: "vip", label: "فقط مشتریان ویژه" },
              { value: "member", label: "اعضای باشگاه" },
              { value: "new", label: "مشتریان جدید" },
            ]}
            isSearchable={false}
            className="w-full sm:w-[180px]"
            aria-label="فیلتر مشتریان برتر"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1.6fr_1fr] gap-4">
        <section className="surface-card p-5">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
            <div>
              <p className="text-[11.5px] font-semibold u-color-text-tertiary">میانگین ارزش طول عمر مشتری</p>
              <p className="text-[28px] font-display font-bold leading-none mt-1.5">{money(report.summary.averageLifetimeValue)}</p>
              <span className="badge-soft badge-success mt-2 inline-flex">
                <i className="icon-repeat text-[9px]" />
                نرخ خرید تکراری {percent(report.summary.repeatRate)}
              </span>
            </div>
            <div className="text-end">
              <p className="text-[11.5px] u-color-text-tertiary">میانگین مشتریان ویژه</p>
              <p className="text-[19px] font-display font-bold u-color-color-accent-500">{money(report.summary.vipAverageLifetimeValue)}</p>
            </div>
          </div>
          <div className="mt-3">
            <p className="text-[11px] mb-1 u-color-text-tertiary">روند مبلغ خرید در ۶ ماه اخیر</p>
            <Chart
              options={trendOptions}
              series={[{ name: "مبلغ خرید", data: report.trend.map((row) => Number(row.revenue || 0)) }]}
              type="area"
              height={285}
            />
          </div>
        </section>

        <section className="surface-card p-5 flex flex-col">
          <p className="text-[11.5px] font-semibold mb-4 u-color-text-tertiary">مسیر تبدیل مشتری به خریدار وفادار</p>
          <div className="flex-1 flex flex-col justify-center space-y-3">
            {report.journey.length ? (
              report.journey.map((row, index) => {
                const tones = ["is-neutral", "is-info", "is-primary", "is-accent", "is-warning"];
                const icons = ["icon-users", "icon-shopping-cart", "icon-repeat", "icon-heart", "icon-crown"];
                const width = Math.max(2, Math.min(100, (row.count / journeyBase) * 100));
                return (
                  <div className="flex items-center gap-3" key={row.key}>
                    <span className={`icon-chip ${tones[index] || "is-neutral"} size-9 shrink-0`}>
                      <i className={`${icons[index] || "icon-circle"} text-[15px]`} />
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between text-[12px] font-medium mb-1">
                        <span>{row.label}</span>
                        <span>{numberFa(row.count)}</span>
                      </div>
                      <div className="h-2 rounded-full overflow-hidden u-background-surface-sunken">
                        <div className="h-full rounded-full bg-[var(--color-primary-600)]" style={{ width: `${width}%` }} />
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-center text-[12px] u-color-text-tertiary">هنوز داده خریدی برای تحلیل مسیر مشتری وجود ندارد.</p>
            )}
          </div>
        </section>
      </div>

      <section className="surface-card !p-0 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 p-4 pb-2">
          <div>
            <p className="text-[11.5px] font-semibold u-color-text-tertiary">مشتریان برتر</p>
            <p className="text-[11px] mt-0.5 u-color-text-tertiary">رتبه‌بندی بر اساس ارزش واقعی خرید ثبت‌شده برای مشتری</p>
          </div>
          <span className="badge-soft badge-neutral !text-[10.5px]">برترین مشتریان</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-4 pb-3">
          <div className="rounded-lg p-2.5 u-background-surface-sunken">
            <p className="text-[10px] u-color-text-tertiary">ارزش خرید برترین مشتریان</p>
            <p className="text-[15px] font-display font-bold leading-tight mt-0.5">{money(topTenValue)}</p>
          </div>
          <div className="rounded-lg p-2.5 u-background-surface-sunken">
            <p className="text-[10px] u-color-text-tertiary">میانگین مبلغ هر خرید</p>
            <p className="text-[15px] font-display font-bold leading-tight mt-0.5">{money(topTenAverageOrder)}</p>
          </div>
          <div className="rounded-lg p-2.5 u-background-surface-sunken">
            <p className="text-[10px] u-color-text-tertiary">مشتری جدید در جمع برترها</p>
            <p className="text-[15px] font-display font-bold leading-tight mt-0.5">{numberFa(newTopBuyers)} نفر</p>
          </div>
        </div>

        <div className="overflow-y-auto scroll-thin px-4 pb-4 max-h-[390px]">
          <div className="space-y-1.5">
            {visibleBuyers.length ? (
              visibleBuyers.map((buyer) => {
                const rankClass = buyer.rank === 1 ? "u-background-color-warning-500_color-fff" : buyer.rank <= 3 ? "badge-solid-info" : "badge-solid-neutral";
                return (
                  <Link
                    key={buyer.id}
                    to={`${all_routes.customerProfile}/${buyer.id}`}
                    className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-[var(--surface-sunken)] transition-colors"
                  >
                    <span className={`grid place-items-center size-6 rounded-full text-[11px] font-bold shrink-0 ${rankClass}`}>
                      {buyer.rank === 1 ? <i className="icon-trophy text-[11px] leading-none" /> : numberFa(buyer.rank)}
                    </span>
                    <span className="grid place-items-center size-9 rounded-full shrink-0 text-[11px] font-bold badge-solid-primary">
                      {initials(buyer.name)}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="flex flex-wrap items-center gap-1.5">
                        <span className="font-medium text-[12.5px] truncate">{buyer.name}</span>
                        {buyer.isVip ? <span className="badge-soft badge-accent !text-[9px] !py-0 !px-1">ویژه</span> : null}
                        {buyer.isNew ? <span className="badge-soft badge-info !text-[9px] !py-0 !px-1">جدید</span> : null}
                        {buyer.isMember ? <span className="badge-soft badge-success !text-[9px] !py-0 !px-1">باشگاه</span> : null}
                      </span>
                      <span className="text-[10.5px] u-color-text-tertiary">
                        {numberFa(buyer.orderCount)} خرید
                        <span className="mx-1">•</span>
                        میانگین {money(buyer.averageOrderValue)}
                        {buyer.city ? <><span className="mx-1">•</span>{buyer.city}</> : null}
                      </span>
                      <span className="block h-1 rounded-full overflow-hidden mt-1 u-background-surface-sunken max-w-[210px]">
                        <span className="block h-full rounded-full bg-[var(--color-primary-600)]" style={{ width: `${Math.max(3, (buyer.totalSpent / topBuyerValue) * 100)}%` }} />
                      </span>
                    </span>
                    <span className="text-end shrink-0">
                      <span className="block text-[12.5px] font-semibold">{money(buyer.totalSpent)}</span>
                      <span className="block text-[10px] mt-0.5 u-color-text-tertiary">آخرین خرید: {dateText(buyer.lastOrderAt)}</span>
                    </span>
                  </Link>
                );
              })
            ) : (
              <div className="py-10 text-center text-[12px] u-color-text-tertiary">مشتری منطبق با جستجو یا فیلتر پیدا نشد.</div>
            )}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <section className="surface-card p-5">
          <p className="text-[11.5px] font-semibold mb-3 u-color-text-tertiary">بخش‌بندی وضعیت مشتریان</p>
          <Chart
            options={segmentationOptions}
            series={report.segments.map((row) => Number(row.count || 0))}
            type="donut"
            height={260}
          />
        </section>

        <section className="surface-card p-5">
          <p className="text-[11.5px] font-semibold mb-3 u-color-text-tertiary">تکرار خرید مشتریان</p>
          <Chart
            options={frequencyOptions}
            series={[{ name: "مشتریان", data: report.purchaseFrequency.map((row) => Number(row.count || 0)) }]}
            type="bar"
            height={260}
          />
        </section>

        <section className="surface-card p-5">
          <p className="text-[11.5px] font-semibold mb-3 u-color-text-tertiary">دسته‌بندی‌های پرفروش</p>
          <Chart
            options={categoryOptions}
            series={[{ name: "مبلغ خرید", data: report.preferredCategories.map((row) => Number(row.revenue || 0)) }]}
            type="bar"
            height={260}
          />
        </section>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        <div className="surface-card p-4">
          <p className="text-[11px] u-color-text-tertiary">مجموع مبلغ خرید ثبت‌شده</p>
          <p className="text-[18px] font-bold mt-1">{money(report.summary.totalRevenue)}</p>
        </div>
        <div className="surface-card p-4">
          <p className="text-[11px] u-color-text-tertiary">تعداد خریدهای ثبت‌شده</p>
          <p className="text-[18px] font-bold mt-1">{numberFa(report.summary.totalOrders)} خرید</p>
        </div>
        <div className="surface-card p-4">
          <p className="text-[11px] u-color-text-tertiary">متراژ ثبت‌شده در خریدها</p>
          <p className="text-[18px] font-bold mt-1">{meters(report.summary.totalMeterage)}</p>
        </div>
        <div className="surface-card p-4">
          <p className="text-[11px] u-color-text-tertiary">میانگین مبلغ هر خرید</p>
          <p className="text-[18px] font-bold mt-1">{money(report.summary.averageOrderValue)}</p>
        </div>
      </div>

      <p className="text-[10.5px] text-center u-color-text-tertiary">
        آخرین به‌روزرسانی گزارش: {report.generatedAt ? new Date(report.generatedAt).toLocaleString("fa-IR") : "—"}
      </p>
    </main>
  );
};

export default CustomerPurchaseReport;
