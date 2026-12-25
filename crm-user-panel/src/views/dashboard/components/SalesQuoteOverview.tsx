import { Link } from "react-router-dom";
import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import { all_routes } from "../../../routes/all_routes";
import { useChartPalette } from "../../../hooks/useChartPalette";

type OverviewQuote = { total: number | string; quoteDate: string; createdAt: string };
const count = (value: number) => value.toLocaleString("fa-IR");
const money = (value: number) => `${value.toLocaleString("fa-IR", { maximumFractionDigits: 0 })} ریال`;
const compactMoney = (value: number) => {
  const absolute = Math.abs(value);
  if (absolute >= 1_000_000_000) return `${(value / 1_000_000_000).toLocaleString("fa-IR", { maximumFractionDigits: 1 })} میلیارد ریال`;
  if (absolute >= 1_000_000) return `${(value / 1_000_000).toLocaleString("fa-IR", { maximumFractionDigits: 1 })} میلیون ریال`;
  if (absolute >= 1_000) return `${(value / 1_000).toLocaleString("fa-IR", { maximumFractionDigits: 1 })} هزار ریال`;
  return money(value);
};
const monthFormat = new Intl.DateTimeFormat("en-US-u-ca-persian", { year: "numeric", month: "numeric", timeZone: "Asia/Tehran" });
const monthOf = (value: Date) => {
  if (Number.isNaN(value.getTime())) return "";
  const parts = monthFormat.formatToParts(value);
  return `${parts.find(part => part.type === "year")?.value}-${parts.find(part => part.type === "month")?.value}`;
};

const startOfWeek = (value: Date) => {
  const date = new Date(value);
  date.setHours(0, 0, 0, 0);
  const day = date.getDay();
  const diff = (day + 6) % 7;
  date.setDate(date.getDate() - diff);
  return date;
};

export default function SalesQuoteOverview({ quotes, customers, metricsOnly = false, hideMetrics = false }: { quotes: OverviewQuote[]; customers: number; metricsOnly?: boolean; hideMetrics?: boolean }) {
  const palette = useChartPalette();
  const now = new Date();
  const currentMonth = monthOf(now);
  const [year, month] = currentMonth.split("-").map(Number);
  const previousMonth = month === 1 ? `${year - 1}-12` : `${year}-${month - 1}`;
  const inMonth = (quote: OverviewQuote, target: string) => monthOf(new Date(quote.quoteDate || quote.createdAt)) === target;
  const thisMonth = quotes.filter(quote => inMonth(quote, currentMonth)).length;
  const lastMonth = quotes.filter(quote => inMonth(quote, previousMonth)).length;
  const total = quotes.reduce((sum, quote) => sum + Number(quote.total || 0), 0);
  const metrics = [
    { label: "کل مشتریان", value: count(customers), caption: "مشتریان ثبت‌شده", icon: "icon-users", tone: "badge-neutral", to: all_routes.customerExplorer },
    { label: "ارزش پیش‌فاکتورها", value: compactMoney(total), fullValue: money(total), caption: "مقدار فعلی", icon: "icon-wallet", tone: "badge-warning", to: all_routes.customerInvoices },
    { label: "کل پیش‌فاکتورها", value: count(quotes.length), caption: "پیش‌فاکتور ثبت‌شده", icon: "icon-receipt", tone: "badge-info", to: all_routes.customerInvoices },
    { label: "پیش‌فاکتورهای این ماه", value: count(thisMonth), caption: lastMonth ? `${Math.abs((thisMonth - lastMonth) / lastMonth * 100).toLocaleString("fa-IR", { maximumFractionDigits: 1 })}٪ ${thisMonth >= lastMonth ? "افزایش" : "کاهش"} نسبت به ماه قبل` : "ماه قبل پیش‌فاکتوری ثبت نشده", icon: "icon-calendar-days", tone: "badge-success", to: all_routes.customerInvoices },
  ];

  if (metricsOnly) {
    return <div className="grid min-w-0 grid-cols-1 gap-3 min-[380px]:grid-cols-2 xl:grid-cols-4" aria-label="آمار تکمیلی پیش‌فاکتورها">
      {metrics.map(metric => <article key={metric.label} className="surface-card flex min-w-0 flex-col p-4">
        <header className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 truncate text-[11px] font-semibold leading-6 u-color-text-tertiary">{metric.label}</h3>
          <span className={`badge-soft ${metric.tone} !size-8 shrink-0 !rounded-lg !p-0 flex items-center justify-center`}><i className={`${metric.icon} text-[15px]`} aria-hidden="true" /></span>
        </header>
        <p className="mt-2 whitespace-nowrap font-display text-[clamp(12px,1.35vw,18px)] font-bold leading-tight tracking-tight" title={"fullValue" in metric ? metric.fullValue : metric.value}>{metric.value}</p>
        <div className="mt-auto border-t border-[var(--border-subtle)] pt-3"><p className="truncate text-[10px] leading-5 u-color-text-tertiary">{metric.caption}</p><Link to={metric.to} className="mt-2 inline-flex min-h-[32px] max-w-full items-center justify-center self-start rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-raised)] px-3 py-1.5 text-[11px] font-semibold leading-none text-[var(--text-primary)] shadow-sm transition-[background-color,border-color,box-shadow,color] hover:border-[var(--color-primary-500)] hover:bg-[var(--surface-sunken)] hover:text-[var(--color-primary-600)]">مشاهده جزئیات</Link></div>
      </article>)}
    </div>;
  }

  const currentWeekStart = startOfWeek(now);
  const weeklyBuckets = Array.from({ length: 6 }, (_, index) => {
    const start = new Date(currentWeekStart);
    start.setDate(currentWeekStart.getDate() - (5 - index) * 7);
    const end = new Date(start);
    end.setDate(start.getDate() + 7);
    const value = quotes.reduce((sum, quote) => {
      const quoteDate = new Date(quote.quoteDate || quote.createdAt);
      if (Number.isNaN(quoteDate.getTime())) return sum;
      return quoteDate >= start && quoteDate < end ? sum + Number(quote.total || 0) : sum;
    }, 0);

    return {
      label: `هفته ${count(index + 1)}`,
      value,
    };
  });

  const weeklySeries = [{ name: "ارزش پیش‌فاکتورها", data: weeklyBuckets.map(bucket => bucket.value) }];
  const weeklyOptions: ApexOptions = {
    chart: {
      type: "area",
      height: 190,
      toolbar: { show: false },
      zoom: { enabled: false },
      sparkline: { enabled: false },
      fontFamily: "inherit",
      foreColor: "rgba(255,255,255,0.88)",
      animations: { speed: 450 },
    },
    colors: ["#ffffff"],
    stroke: {
      curve: "straight",
      width: 3,
      lineCap: "round",
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "dark",
        type: "vertical",
        shadeIntensity: 0,
        opacityFrom: 0.38,
        opacityTo: 0.02,
        stops: [0, 100],
        colorStops: [
          [
            { offset: 0, color: "rgba(255,255,255,0.72)", opacity: 0.44 },
            { offset: 100, color: "rgba(255,255,255,0)", opacity: 0.02 },
          ],
        ],
      },
    },
    markers: {
      size: 0,
      hover: { size: 4 },
    },
    dataLabels: { enabled: false },
    legend: { show: false },
    tooltip: {
      theme: palette.mode === "dark" ? "dark" : "light",
      y: {
        formatter: value => money(value),
      },
    },
    grid: {
      show: false,
      padding: { top: 4, right: 0, bottom: -8, left: 0 },
    },
    xaxis: {
      categories: weeklyBuckets.map(bucket => bucket.label),
      labels: {
        show: true,
        style: {
          colors: Array.from({ length: weeklyBuckets.length }, () => "rgba(255,255,255,0.78)"),
          fontSize: "10px",
          fontWeight: 500,
        },
        trim: false,
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
      crosshairs: { show: false },
      tooltip: { enabled: false },
    },
    yaxis: { show: false },
  };

  return <section className={`grid h-full min-w-0 grid-cols-1 gap-4 ${hideMetrics ? "" : "sm:grid-cols-2"}`} aria-label="خلاصه پیش‌فاکتورها">
    <article
      className="surface-card relative flex min-w-0 flex-col overflow-hidden p-4 lg:p-5"
      style={{
        background: "linear-gradient(135deg, #0b5d51 0%, #0f7a67 48%, #1f9a79 100%)",
        color: "#ffffff",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 flex h-full flex-col">
        <header className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-display text-[14px] font-bold text-white">ارزش کل پیش‌فاکتورها</h2><span className="rounded-md bg-[rgba(255,247,230,0.16)] px-2.5 py-1 text-[11px] font-semibold text-[#fff0c9] shadow-sm ring-1 ring-[rgba(255,255,255,0.08)]"><i className="icon-coins ml-1" aria-hidden="true" />ریال</span></header>
        <p className="mt-6 [overflow-wrap:anywhere] font-display text-[22px] font-extrabold leading-relaxed text-white">{money(total)}</p>
        <p className="mt-2 text-[11px] leading-6 text-[rgba(255,255,255,0.84)]">مجموع ارزش پیش‌فاکتورهای ثبت‌شده در سیستم</p>
        <dl className="mt-5 grid grid-cols-3 divide-x divide-x-reverse rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.10)] py-4 text-center backdrop-blur-sm">
          {[{ label: "ثبت‌شده", value: count(quotes.length) }, { label: "میانگین ارزش", value: money(quotes.length ? total / quotes.length : 0) }, { label: "این ماه", value: count(thisMonth) }].map(item => <div key={item.label} className="min-w-0 px-2"><dt className="text-[10px] text-[rgba(255,255,255,0.72)]">{item.label}</dt><dd className="mt-2 [overflow-wrap:anywhere] text-[11px] font-bold text-white">{item.value}</dd></div>)}
        </dl>

        <div className="mt-5 min-h-[180px] rounded-xl border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.08)] px-2 pt-3">
          <Chart options={weeklyOptions} series={weeklySeries} type="area" height={180} />
        </div>

        <div className="mt-auto grid grid-cols-1 gap-2 pt-5">
          <Link to={all_routes.quotationAdd} className="btn btn-primary btn-sm w-full"><i className="icon-file-plus" aria-hidden="true" />پیش‌فاکتور جدید</Link>
          <Link to={all_routes.customerInvoices} className="btn btn-outline btn-sm w-full border-white/30 bg-white/85 text-slate-800 hover:bg-white"><i className="icon-receipt" aria-hidden="true" />مشاهده پیش‌فاکتورها</Link>
        </div>
      </div>
    </article>
    {!hideMetrics && <div className="grid min-w-0 grid-cols-1 gap-3 min-[380px]:grid-cols-2" aria-label="آمار تکمیلی پیش‌فاکتورها">
      {metrics.map(metric => <article key={metric.label} className="surface-card flex min-w-0 flex-col p-4">
        <header className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 truncate text-[11px] font-semibold leading-6 u-color-text-tertiary">{metric.label}</h3>
          <span className={`badge-soft ${metric.tone} !size-8 shrink-0 !rounded-lg !p-0 flex items-center justify-center`}>
            <i className={`${metric.icon} text-[15px]`} aria-hidden="true" />
          </span>
        </header>
            <p className="mt-2 whitespace-nowrap font-display text-[clamp(12px,1.35vw,18px)] font-bold leading-tight tracking-tight" title={"fullValue" in metric ? metric.fullValue : metric.value}>{metric.value}</p>
        <div className="mt-auto border-t border-[var(--border-subtle)] pt-3">
          <p className="truncate text-[10px] leading-5 u-color-text-tertiary">{metric.caption}</p>
          <Link
            to={metric.to}
            className="mt-2 inline-flex min-h-[32px] max-w-full items-center justify-center self-start rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-raised)] px-3 py-1.5 text-[11px] font-semibold leading-none text-[var(--text-primary)] shadow-sm transition-[background-color,border-color,box-shadow,color] hover:border-[var(--color-primary-500)] hover:bg-[var(--surface-sunken)] hover:text-[var(--color-primary-600)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-600)]"
            aria-label={`مشاهده جزئیات ${metric.label}`}
          >
            <span>مشاهده جزئیات</span>
          </Link>
        </div>
      </article>)}
    </div>}
  </section>;
}
