import { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import { Link, useSearchParams } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import { useChartPalette } from "../../hooks/useChartPalette";
import { all_routes } from "../../routes/all_routes";
import {
  expenseMixOptions,
  expenseMixSeries,
  quarterlyOptions,
  quarterlySeries,
} from "./charts/analyticsEcommerceCharts";
import AnalyticsEcommerceModal from "./modal/analyticsEcommerceModal";
import { apiGet } from "../../core/api/apiClient";
import type { ProvincesResponse } from "./components/ProvincesSalesMapCard";
import ProvincePurchaseChart from "./components/ProvincePurchaseChart";
import RecentProvinceQuotesCard from "./components/RecentProvinceQuotesCard";
import ProvinceQuoteSummaryCard from "./components/ProvinceQuoteSummaryCard";
import ProvinceSalesConversionCard from "./components/ProvinceSalesConversionCard";
import AISalesAssistant from "./components/AISalesAssistant";

const formatFollowUpDate = (value: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    timeZone: "Asia/Tehran", year: "numeric", month: "short", day: "numeric",
  }).format(date);
};

// Unconnected widgets are preserved below and intentionally not mounted.
const showUnconnectedSections = false;

const AnalyticsEcommerce = () => {
  const [searchParams] = useSearchParams();
  const provinceName = searchParams.get("province")?.trim();
  const pageTitle = provinceName ? `جزئیات استان ${provinceName}` : "هوش تجاری";
  const [provinceData, setProvinceData] = useState<ProvincesResponse | null>(null);
  const [provinceError, setProvinceError] = useState("");
  const [provinceLoading, setProvinceLoading] = useState(Boolean(provinceName));
  useEffect(() => {
    if (!provinceName) return;
    let alive = true;
    apiGet<ProvincesResponse>("/panel/dashboard/provinces")
      .then(result => {
        if (!Array.isArray(result?.provinces)) throw new Error("پاسخ آمار استان‌ها معتبر نیست.");
        if (alive) {
          setProvinceData(result);
          setProvinceError("");
        }
      })
      .catch((cause: unknown) => {
        if (alive) setProvinceError(cause instanceof Error ? cause.message : "دریافت آمار استان ناموفق بود.");
      })
      .finally(() => { if (alive) setProvinceLoading(false); });
    return () => { alive = false; };
  }, [provinceName]);
  const province = provinceData?.provinces.find(row => row.name === provinceName);
  const hasProvinceData = !provinceLoading && !provinceError && Boolean(province);
  const number = (value: number) => value.toLocaleString("fa-IR", { maximumFractionDigits: 1 });
  const provinceMetrics = [
    { label: "حجم فروش", value: hasProvinceData ? `${number(province!.monthRevenue)} ریال` : "—" },
    { label: "تعداد مشتریان فعال", value: hasProvinceData && province?.activeCustomerCount != null ? `${number(province.activeCustomerCount)} مشتری` : "—" },
    { label: "سهم از کل فروش", value: hasProvinceData ? `${number(province!.salesShare)}٪` : "—" },
    { label: "وضعیت فعالیت", value: hasProvinceData ? (province!.hasActivity ? "دارای فعالیت" : "بدون اقدام") : "—" },
  ];
  // Designed provincial sections stay visible, including their empty states.
  const hasConversion = Boolean(provinceName);
  const hasCustomers = Boolean(provinceName);
  const hasProducts = Boolean(provinceName);
  const hasQuotes = Boolean(provinceName);
  const hasOpportunities = Boolean(provinceName);
  const palette = useChartPalette();
  const [decisionOpen, setDecisionOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);

  return (
    <>
      <Breadcrumb title={pageTitle} />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Hero Band ============ */}
        <div className="surface-card rounded-2xl overflow-hidden animate-rise-in">
          <div className={`px-5 py-4 lg:px-6 lg:py-5 flex flex-wrap items-center gap-4 ${provinceName ? "flex-row-reverse justify-end" : "justify-between"}`}>
            <div className="flex items-center gap-3 min-w-0">
              <span className="grid place-items-center size-10 rounded-xl shrink-0 badge-solid-primary">
                <i className="icon-bar-chart-2 text-[17px]" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-display font-bold text-[20px]">{pageTitle}</h1>
                  <span className="badge-soft badge-success">
                    <span className="relative flex size-1.5">
                      <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping bg-success-500" />
                      <span className="relative inline-flex rounded-full size-1.5 bg-success-500" />
                    </span>
                    {provinceName ? (provinceLoading ? "در حال بارگذاری" : hasProvinceData ? "آمار استان" : "داده در دسترس نیست") : "Live · FY2026 Q3"}
                  </span>
                </div>
                <p className="text-[11.5px] mt-1 text-tertiary">
                  <i className="icon-clock text-[10px]" /> {provinceName ? "بازاریابی و فروش استان · ماه جاری" : "Synced 4 min ago · auto-refresh every 15 min"}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {provinceName ? <Link
                to={all_routes.dashboard}
                className="header-icon-btn"
                aria-label="بازگشت به داشبورد"
                title="بازگشت به داشبورد"
              >
                <i className="icon-arrow-right text-[15px]" style={{ transform: "none" }} aria-hidden="true" />
              </Link> : <>
                <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => window.location.reload()}>
                  <i className="icon-refresh-cw text-[13px]" />
                  تازه‌سازی
                </button>
                {showUnconnectedSections && <Link to={all_routes.aiChat} className="btn btn-primary !text-[12.5px]">
                  <i className="icon-sparkle text-[13px]" />
                  Generate AI Report
                </Link>}
              </>}
            </div>
          </div>
          {provinceName ? (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 u-border-top-1px-solid-border-subtle" aria-busy={provinceLoading}>
                {provinceMetrics.map(metric => (
                  <div key={metric.label} className="min-w-0 px-5 py-3 border-e border-[var(--border-subtle)]">
                    <p className="text-[10px] text-tertiary">{metric.label}</p>
                    <p className="font-display font-bold text-[15px] mt-0.5 break-words">{metric.value}</p>
                  </div>
                ))}
              </div>
              {provinceError && <p role="alert" className="px-5 py-3 text-[12px] text-danger-500">{provinceError}</p>}
              {!provinceLoading && !provinceError && !province && <p role="status" className="px-5 py-3 text-[12px] text-tertiary">استان موردنظر در آمار موجود نیست.</p>}
            </>
          ) : <div className="grid grid-cols-2 sm:grid-cols-4 u-border-top-1px-solid-border-subtle">
            <div className="px-5 py-3 flex items-center justify-between sm:border-e u-border-color-border-subtle">
              <div>
                <p className="text-[10px] uppercase tracking-wide text-tertiary">درآمد خالص</p>
                <p className="font-display font-bold text-[15px] mt-0.5 counter-up">$18.6M</p>
              </div>
              <span className="text-[10.5px] font-semibold text-success-600">+12.4%</span>
            </div>
            <div className="px-5 py-3 flex items-center justify-between sm:border-e u-border-color-border-subtle">
              <div>
                <p className="text-[10px] uppercase tracking-wide text-tertiary">Business Health</p>
                <p className="font-display font-bold text-[15px] mt-0.5 counter-up">84 / 100</p>
              </div>
              <span className="text-[10.5px] font-semibold text-success-600">Strong</span>
            </div>
            <div className="px-5 py-3 flex items-center justify-between border-t sm:border-t-0 sm:border-e u-border-color-border-subtle">
              <div>
                <p className="text-[10px] uppercase tracking-wide text-tertiary">Risk Score</p>
                <p className="font-display font-bold text-[15px] mt-0.5 counter-up">36 / 100</p>
              </div>
              <span className="text-[10.5px] font-semibold u-color-color-warning-600-var-color-warning-500">
                متوسط
              </span>
            </div>
            <div className="px-5 py-3 flex items-center justify-between border-t sm:border-t-0 u-border-color-border-subtle">
              <div>
                <p className="text-[10px] uppercase tracking-wide text-tertiary">Open Alerts</p>
                <p className="font-display font-bold text-[15px] mt-0.5 counter-up">3 critical</p>
              </div>
              <span className="text-[10.5px] font-semibold text-danger-500">بررسی</span>
            </div>
          </div>}
        </div>
        {provinceName && provinceLoading && <div className="surface-card py-8 text-center text-[13px] text-tertiary" role="status">در حال دریافت آمار استان…</div>}
        {provinceName && <>
          <div className={"province-primary-grid grid grid-cols-1 gap-4 items-stretch " + (hasConversion ? "xl:grid-cols-3" : "lg:grid-cols-2")}>
          {/* Hero Revenue Panel */}
          <article className="relative overflow-hidden rounded-2xl p-5 lg:p-6 flex flex-col animate-rise-in aec-hero-revenue-panel">
            <div className="pointer-events-none absolute inset-0 opacity-40 aec-hero-grid-overlay" />
            <div className="relative flex items-center justify-between">
              <h2 className="badge-soft bg-[color-mix(in_oklab,var(--color-neutral-0)_16%,transparent)] text-[var(--color-neutral-0)]">
                <i className="icon-dollar-sign text-[10px]" />
                {provinceName ? "حجم فروش" : "Net Revenue"}
              </h2>
              <span className="badge-soft bg-[color-mix(in_oklab,var(--color-success-400)_30%,transparent)] text-[var(--color-neutral-0)]">
                <i className={provinceName ? "icon-calendar text-[9px]" : "icon-arrow-up-right text-[9px]"} />
                {provinceName ? "ماه جاری" : "+12.4% QoQ"}
              </span>
            </div>
            <p className={provinceName ? "relative font-display font-extrabold text-[40px] lg:text-[46px] leading-none break-words mt-5 u-color-color-neutral-0" : "relative font-display font-extrabold text-[40px] lg:text-[46px] leading-none mt-5 u-color-color-neutral-0 counter-up"} aria-live="polite">
              {provinceName ? <>{hasProvinceData ? number(province!.monthRevenue) : "—"} <span className="text-[18px] font-semibold">ریال</span></> : "$18.6M"}
            </p>
            <p className="relative text-[12px] mt-2 max-w-sm text-[color-mix(in_oklab,var(--color-neutral-0)_78%,transparent)]">
              {provinceName ? `مجموع فروش قطعی ماه جاری استان ${provinceName}` : "vs. $16.5M same quarter last year — strongest quarter on record, led by Cloud Platform."}
            </p>
            {provinceName && (
              hasProvinceData && province?.purchaseTrend?.length
                ? <ProvincePurchaseChart days={province.purchaseTrend} height={112} />
                : <p className="relative mt-auto pt-6 text-[12px] text-white/80" role="status">{provinceLoading ? "در حال دریافت نمودار خرید…" : provinceError || "داده نمودار خرید در دسترس نیست."}</p>
            )}
            {!provinceName && <div className="relative mt-auto pt-6">
              <svg viewBox="0 0 300 70" preserveAspectRatio="none" className="w-full h-16">
                <defs>
                  <linearGradient id="heroRevFill" x1={0} y1={0} x2={0} y2={1}>
                    <stop offset="0%" stopColor="var(--color-neutral-0)" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="var(--color-neutral-0)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <path
                  d="M0,55 L42,48 L84,50 L126,32 L168,36 L210,16 L252,20 L300,4 L300,70 L0,70 Z"
                  fill="url(#heroRevFill)"
                />
                <polyline
                  points="0,55 42,48 84,50 126,32 168,36 210,16 252,20 300,4"
                  fill="none"
                  stroke="var(--color-neutral-0)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="flex items-center justify-between text-[10.5px] mt-1 text-[color-mix(in_oklab,var(--color-neutral-0)_60%,transparent)]">
                <span>Q3 W1</span>
                <span>Q3 W4</span>
                <span>Q3 W8</span>
                <span>Q3 W12</span>
              </div>
            </div>}
          </article>

        {provinceName && <article className="province-active-sales-card relative min-h-[320px] overflow-hidden rounded-2xl p-5 lg:p-6 flex flex-col animate-rise-in aec-hero-revenue-panel" dir="rtl">
          <div className="pointer-events-none absolute inset-0 opacity-40 aec-hero-grid-overlay" />
          <div className="relative flex flex-wrap items-center justify-between gap-3">
            <h2 className="badge-soft bg-[color-mix(in_oklab,var(--color-neutral-0)_16%,transparent)] text-white"><i className="icon-users text-[10px]" aria-hidden="true" />تعداد مشتریان فعال</h2>
            <span className="badge-soft bg-[color-mix(in_oklab,var(--color-success-400)_30%,transparent)] text-white">سهم فروش کل: {hasProvinceData ? number(province!.salesShare) + " درصد" : "—"}</span>
          </div>
          <p className="relative mt-5 font-display font-extrabold text-[40px] leading-tight text-white" aria-live="polite">{hasProvinceData && province?.activeCustomerCount != null ? number(province.activeCustomerCount) : "—"} <span className="text-[18px] font-semibold">مشتری فعال</span></p>
          {hasProvinceData && province?.purchaseTrend?.length && province.purchaseTrend.every(day => day.salesShare != null)
            ? <ProvincePurchaseChart days={province.purchaseTrend} mode="share" height={112} />
            : <p className="relative mt-auto pt-6 text-[12px] text-white/80" role="status">{provinceLoading ? "در حال دریافت نمودار…" : provinceError || "داده نمودار سهم فروش در دسترس نیست."}</p>}
        </article>}
{hasConversion && (          <ProvinceSalesConversionCard className="" provinceName={provinceName} conversion={province?.salesConversion} loading={Boolean(provinceName) && provinceLoading} error={provinceError} />
)}
          </div>
          {(hasCustomers || hasProducts) && <div className="grid grid-cols-12 gap-4 items-stretch">
            {hasCustomers && (<>          {/* Active provincial customers */}
          <div className={"surface-card col-span-12 p-5 lg:p-6 animate-rise-in " + (hasProducts ? "lg:col-span-6" : "lg:col-span-12")} dir="rtl">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div>
                <h2 className="font-display font-bold text-[15px]">مشتریان فعال</h2>
                <p className="text-[11.5px] mt-0.5 text-tertiary">{provinceName ? "مشتریان با وضعیت فعال در استان " + provinceName + " · رتبه‌بندی بر اساس خرید قطعی ماه جاری" : "برای مشاهده مشتریان، یک استان انتخاب کنید"}</p>
              </div>
              {hasProvinceData && <span className="badge-soft badge-success">نمایش {number(province?.activeCustomers?.length || 0)} از {number(province?.activeCustomerCount || 0)} مشتری فعال</span>}
            </div>
            <div className="space-y-3.5" aria-busy={provinceLoading}>
              {hasProvinceData && province?.activeCustomers?.map((customer, index) => (
                <div key={customer.id} className="flex items-center gap-3">
                  <span className={"grid place-items-center size-7 rounded-lg shrink-0 font-display font-bold text-[11px] " + (index === 0 ? "badge-solid-success" : "bg-sunken-text-tertiary")}>{number(index + 1)}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[12px] mb-1">
                      <span className="font-semibold break-words">{customer.name}</span>
                      <span className="text-tertiary">{number(customer.monthRevenue)} ریال · {number(customer.salesShare)}٪</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden bg-sunken" role="progressbar" aria-label={"سهم " + customer.name + " از فروش استان"} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.min(100, Math.max(0, customer.salesShare))}>
                      <div className="h-full rounded-full bg-[linear-gradient(90deg,var(--color-success-500),var(--color-success-600))]" style={{ width: Math.min(100, Math.max(0, customer.salesShare)) + "%" }} />
                    </div>
                  </div>
                </div>
              ))}
              {(!hasProvinceData || !province?.activeCustomers?.length) && <p role="status" className="py-6 text-center text-[12px] text-tertiary">{provinceName && provinceLoading ? "در حال دریافت مشتریان…" : provinceError ? provinceError : !provinceName ? "استان انتخاب نشده است." : "مشتری فعالی برای این استان ثبت نشده است."}</p>}
            </div>
          </div>
</>)}
            {hasProducts && (<>          {/* Best-selling designs and sizes */}
          <div className={"surface-card col-span-12 p-5 lg:p-6 animate-rise-in " + (hasCustomers ? "lg:col-span-6" : "lg:col-span-12")} dir="rtl">
            <h2 className="font-display font-bold text-[15px] mb-1">طرح و سایز پرفروش</h2>
            <p className="text-[11.5px] mb-3 text-tertiary">{provinceName ? `فروش قطعی ماه جاری استان ${provinceName} · رتبه‌بندی بر اساس مبلغ فروش` : "برای مشاهده آمار، از نقشه داشبورد یک استان انتخاب کنید"}</p>
            <div className="overflow-x-auto scroll-thin -mx-1">
              <table className="data-table w-full min-w-[480px]">
                <thead>
                  <tr>
                    <th scope="col">طرح / محصول</th>
                    <th scope="col">سایز</th>
                    <th scope="col">مقدار فروش</th>
                    <th scope="col">مبلغ فروش (ریال)</th>
                    <th scope="col">سهم فروش</th>
                  </tr>
                </thead>
                <tbody>
                  {provinceName && hasProvinceData && province?.topProducts?.map(product => (
                    <tr key={JSON.stringify([product.design, product.size, product.unit])}>
                      <td className="font-medium">{product.design}</td>
                      <td><bdi>{product.size}</bdi></td>
                      <td className="whitespace-nowrap">{number(product.quantity)} {({ meter: "متر", kg: "کیلوگرم", ton: "تن", liter: "لیتر", carton: "کارتن", pallet: "پالت" } as Record<string, string>)[product.unit] || product.unit}</td>
                      <td className="font-semibold text-success-600 whitespace-nowrap">{number(product.revenue)}</td>
                      <td><span className="badge-soft badge-success">{number(product.salesShare)}٪</span></td>
                    </tr>
                  ))}
                  {(!provinceName || !hasProvinceData || !province?.topProducts?.length) && (
                    <tr><td colSpan={5} className="!py-6 text-center text-tertiary" role="status">
                      {provinceName && provinceLoading ? "در حال دریافت آمار فروش…" : provinceError ? provinceError : !provinceName ? "استان انتخاب نشده است." : "فروش قطعی با اقلام محصول برای این استان در ماه جاری ثبت نشده است."}
                    </td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
</>)}
          </div>}
          {hasProvinceData && <section className="surface-card col-span-12 p-5 lg:p-6 animate-rise-in" dir="rtl" aria-label="فهرست مشتریان غیرفعال">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display font-bold text-[15px]">مشتریان غیرفعال</h2>
                <p className="mt-0.5 text-[11.5px] text-tertiary">جزئیات کامل مشتریان غیرفعال استان {provinceName}</p>
              </div>
              <span className="badge-soft badge-warning">{number(province?.inactiveCustomerCount || 0)} مشتری</span>
            </div>
            <div className="overflow-x-auto scroll-thin -mx-1">
              <table className="data-table w-full min-w-[620px]">
                <thead><tr><th scope="col">مشتری</th><th scope="col">شهر</th><th scope="col">شماره تماس</th><th scope="col">آخرین بروزرسانی</th><th scope="col">وضعیت</th></tr></thead>
                <tbody>
                  {province?.inactiveCustomers?.map(customer => <tr key={customer.id}>
                    <td className="font-medium">{customer.name}</td>
                    <td>{customer.city || "—"}</td>
                    <td dir="ltr" className="text-right">{customer.phone || "—"}</td>
                    <td className="text-tertiary">{formatFollowUpDate(customer.updatedAt)}</td>
                    <td><span className="badge-soft badge-warning">غیرفعال</span></td>
                  </tr>)}
                  {!province?.inactiveCustomers?.length && <tr><td colSpan={5} className="!py-8 text-center text-tertiary" role="status">مشتری غیرفعالی برای این استان ثبت نشده است.</td></tr>}
                </tbody>
              </table>
            </div>
          </section>}
          <ProvinceQuoteSummaryCard provinceName={provinceName} quotes={province?.recentQuotes || []} loading={provinceLoading} error={provinceError} />
          {(hasQuotes || hasOpportunities) && <div className="grid grid-cols-12 gap-4 items-stretch">
            {hasQuotes && (          <RecentProvinceQuotesCard className={hasOpportunities ? "surface-card lg:col-span-6" : "surface-card lg:col-span-12"} provinceName={provinceName} quotes={province?.recentQuotes || []} loading={Boolean(provinceName) && provinceLoading} error={provinceError} />
)}
            {provinceName && <section className="province-ai-sales-assistant col-span-12 lg:col-span-6"><AISalesAssistant provinceName={provinceName} /></section>}
          </div>}
          {hasOpportunities && <div className="grid grid-cols-12 gap-4">
            {hasOpportunities && (<>          {/* Provincial purchase opportunities */}
          <div className="surface-card col-span-12 p-5 lg:p-6 animate-rise-in" dir="rtl">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
              <div>
                <h2 className="font-display font-bold text-[15px]">فرصت‌های خرید</h2>
                <p className="text-[11.5px] mt-1 text-tertiary">{provinceName ? "فرصت‌های باز استان " + provinceName + " · مرتب‌شده بر اساس ارزش تخمینی" : "برای مشاهده فرصت‌ها، یک استان انتخاب کنید"}</p>
              </div>
              <Link to={all_routes.leads} className="text-[11.5px] font-semibold text-primary-600">مشاهده همه فرصت‌ها</Link>
            </div>
            <div className="overflow-x-auto scroll-thin -mx-1">
              <table className="data-table w-full min-w-[560px]" aria-busy={provinceLoading}>
                <thead><tr>
                  <th scope="col">مشتری / فرصت خرید</th>
                  <th scope="col">مرحله</th>
                  <th scope="col">ارزش تخمینی (ریال)</th>
                  <th scope="col">احتمال موفقیت</th>
                  <th scope="col">تاریخ پیگیری</th>
                </tr></thead>
                <tbody>
                  {hasProvinceData && province?.opportunities?.map(opportunity => (
                    <tr key={opportunity.id}>
                      <td><p className="font-medium">{opportunity.customer}</p><Link to={all_routes.leadView + "/" + encodeURIComponent(opportunity.id)} className="mt-1 block text-[11px] text-primary-600">{opportunity.title}</Link></td>
                      <td><span className="badge-soft badge-info">{opportunity.stage}</span></td>
                      <td className="font-semibold">{opportunity.estimatedValue == null ? "—" : number(opportunity.estimatedValue)}</td>
                      <td>{opportunity.probability == null ? "—" : number(opportunity.probability) + "٪"}</td>
                      <td className="text-tertiary">{formatFollowUpDate(opportunity.nextFollowUpAt)}</td>
                    </tr>
                  ))}
                  {(!hasProvinceData || !province?.opportunities?.length) && <tr><td colSpan={5} className="!py-6 text-center text-tertiary" role="status">{provinceName && provinceLoading ? "در حال دریافت فرصت‌های خرید…" : provinceError ? provinceError : !provinceName ? "استان انتخاب نشده است." : "فرصت خرید بازی برای این استان ثبت نشده است."}</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
</>)}
          </div>}
        </>}
        {!provinceName && <p className="surface-card text-center text-tertiary">برای مشاهده آمار، یک استان را از نقشه داشبورد انتخاب کنید.</p>}
        {/* Keep unconnected/template widgets available for future data integration. */}
        {showUnconnectedSections && <>

        {provinceName && <section className="province-ai-sales-assistant"><AISalesAssistant provinceName={provinceName} /></section>}
        {/* ============ Executive Signal Deck ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          {/* Forecast Accuracy + Annual Growth + Regional Perf column */}
          <div className="col-span-1 lg:col-span-3 flex flex-col gap-3">
            <article className="surface-card is-interactive p-4 flex flex-col items-center text-center justify-center flex-1">
              <div className="relative grid place-items-center w-[76px] h-[76px] rounded-full aec-forecast-ring-track">
                <div className="rounded-full grid place-items-center u-width-60px_height-60px_background-surface-raised">
                  <span className="text-[13px] font-bold counter-up">92%</span>
                </div>
              </div>
              <h2 className="text-[11px] mt-3 text-tertiary">Forecast Accuracy</h2>
              <p className="text-[10.5px] mt-0.5 font-semibold text-success-600">+3.2pt vs prior</p>
            </article>
            <article className="surface-card is-interactive p-3.5 flex items-center justify-between">
              <div>
                <h2 className="text-[10px] text-tertiary">Annual Growth</h2>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">+31.8%</p>
              </div>
              <span className="grid place-items-center size-8 rounded-lg badge-solid-success">
                <i className="icon-calendar-check text-[13px]" />
              </span>
            </article>
            <article className="surface-card is-interactive p-3.5 flex items-center justify-between">
              <div>
                <h2 className="text-[10px] text-tertiary">Regional Perf.</h2>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">$8.9M</p>
              </div>
              <span className="grid place-items-center size-8 rounded-lg badge-solid-neutral">
                <i className="icon-map text-[13px]" />
              </span>
            </article>
          </div>
        </div>
        {/* ============ Executive Summary AI Panel + OKRs ============ */}

        <div className="grid grid-cols-12 gap-4">
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-1">Department OKRs</h2>
            <p className="text-[11.5px] mb-4 text-tertiary">Target vs. actual — FY2026 Q3</p>
            <div className="space-y-3.5">
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span className="font-medium">فروش</span>
                  <span className="badge-soft badge-success">On track</span>
                </div>
                <div className="flex items-center justify-between text-[11px] mb-1 text-tertiary">
                  <span>$18.6M / $20M</span>
                  <span>93%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full w-[93%] bg-[linear-gradient(90deg,var(--color-success-500),var(--color-success-600))]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span className="font-medium">بازاریابی</span>
                  <span className="badge-soft badge-info">در حال انجام</span>
                </div>
                <div className="flex items-center justify-between text-[11px] mb-1 text-tertiary">
                  <span>3,420 / 5,000 MQLs</span>
                  <span>68%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full w-[68%] bg-[linear-gradient(90deg,var(--color-info-500),var(--color-info-700,var(--color-info-600)))]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span className="font-medium">عملیات</span>
                  <span className="badge-soft badge-warning">At risk</span>
                </div>
                <div className="flex items-center justify-between text-[11px] mb-1 text-tertiary">
                  <span>77 / 95 efficiency idx</span>
                  <span>81%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full w-[81%] bg-[linear-gradient(90deg,var(--color-warning-500),var(--color-warning-600,var(--color-warning-500)))]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span className="font-medium">پشتیبانی</span>
                  <span className="badge-soft badge-success">On track</span>
                </div>
                <div className="flex items-center justify-between text-[11px] mb-1 text-tertiary">
                  <span>94% CSAT / 95% target</span>
                  <span>99%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full w-[99%] bg-[linear-gradient(90deg,var(--color-success-500),var(--color-success-600))]" />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Charts Row ============ */}
        <div className="grid grid-cols-12 gap-4">
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in flex flex-col">
            <div className="flex items-start justify-between gap-3 mb-2">
              <div>
                <h2 className="font-display font-bold text-[15px]">Revenue Trend</h2>
                <p className="text-[11.5px] mt-0.5 text-tertiary">Monthly net revenue, last 12 months</p>
              </div>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-up-right text-[9px]" />
                +31.8% YoY
              </span>
            </div>
            <div className="grid grid-cols-6 sm:grid-cols-12 gap-2 items-end u-height-150px">
              <div className="col-span-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[9.5px] font-semibold text-tertiary">$12.8M</span>
                <div className="w-full rounded-md h-[62%] bg-[color-mix(in_oklab,var(--color-primary-500)_55%,transparent)]" />
                <span className="text-[10px] text-tertiary">اوت</span>
              </div>
              <div className="col-span-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[9.5px] font-semibold text-tertiary">$13.1M</span>
                <div className="w-full rounded-md h-[65%] bg-[color-mix(in_oklab,var(--color-primary-500)_58%,transparent)]" />
                <span className="text-[10px] text-tertiary">سپتامبر</span>
              </div>
              <div className="col-span-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[9.5px] font-semibold text-tertiary">$13.6M</span>
                <div className="w-full rounded-md h-[69%] bg-[color-mix(in_oklab,var(--color-primary-500)_62%,transparent)]" />
                <span className="text-[10px] text-tertiary">اکتبر</span>
              </div>
              <div className="col-span-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[9.5px] font-semibold text-tertiary">$14.0M</span>
                <div className="w-full rounded-md h-[72%] bg-[color-mix(in_oklab,var(--color-primary-500)_65%,transparent)]" />
                <span className="text-[10px] text-tertiary">نوامبر</span>
              </div>
              <div className="col-span-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[9.5px] font-semibold text-tertiary">$14.4M</span>
                <div className="w-full rounded-md h-[75%] bg-[color-mix(in_oklab,var(--color-primary-500)_68%,transparent)]" />
                <span className="text-[10px] text-tertiary">دسامبر</span>
              </div>
              <div className="col-span-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[9.5px] font-semibold text-tertiary">$14.9M</span>
                <div className="w-full rounded-md h-[78%] bg-[color-mix(in_oklab,var(--color-primary-500)_72%,transparent)]" />
                <span className="text-[10px] text-tertiary">ژانویه</span>
              </div>
              <div className="col-span-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[9.5px] font-semibold text-tertiary">$15.6M</span>
                <div className="w-full rounded-md h-[83%] bg-[color-mix(in_oklab,var(--color-primary-500)_78%,transparent)]" />
                <span className="text-[10px] text-tertiary">فوریه</span>
              </div>
              <div className="col-span-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[9.5px] font-semibold text-tertiary">$16.0M</span>
                <div className="w-full rounded-md h-[86%] bg-[color-mix(in_oklab,var(--color-primary-500)_82%,transparent)]" />
                <span className="text-[10px] text-tertiary">مارس</span>
              </div>
              <div className="col-span-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[9.5px] font-semibold text-tertiary">$16.8M</span>
                <div className="w-full rounded-md h-[90%] bg-[color-mix(in_oklab,var(--color-primary-500)_88%,transparent)]" />
                <span className="text-[10px] text-tertiary">آوریل</span>
              </div>
              <div className="col-span-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[9.5px] font-semibold text-tertiary">$17.3M</span>
                <div className="w-full rounded-md h-[93%] bg-[color-mix(in_oklab,var(--color-primary-500)_92%,transparent)]" />
                <span className="text-[10px] text-tertiary">مه</span>
              </div>
              <div className="col-span-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[9.5px] font-semibold text-tertiary">$17.9M</span>
                <div className="w-full rounded-md h-[96%] bg-[color-mix(in_oklab,var(--color-primary-500)_96%,transparent)]" />
                <span className="text-[10px] text-tertiary">ژوئن</span>
              </div>
              <div className="col-span-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[9.5px] font-bold u-color-color-primary-600">$18.6M</span>
                <div className="w-full rounded-md h-[100%] bg-[var(--color-primary-500)]" />
                <span className="text-[10px] font-semibold">ژوئیه</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-5 pt-4 u-border-top-1px-solid-border-subtle">
              <div>
                <p className="text-[10px] uppercase tracking-wide text-tertiary">Avg. Monthly</p>
                <p className="font-display font-bold text-[14.5px] mt-0.5 counter-up">$15.7M</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wide text-tertiary">Best Month</p>
                <p className="font-display font-bold text-[14.5px] mt-0.5">Jul · $18.6M</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wide text-tertiary">12-mo Growth</p>
                <p className="font-display font-bold text-[14.5px] mt-0.5 text-success-600 counter-up">+45.3%</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl p-3 mt-auto u-background-color-mix-in-oklab-color-primary-600-6-surface-su">
              <span className="grid place-items-center size-7 rounded-lg shrink-0 u-background-color-mix-in-oklab-color-primary-600-14-transpare">
                <i className="icon-sparkle text-[13px]" />
              </span>
              <p className="text-[11.5px]">
                <span className="font-semibold">Cloud Platform</span> drove 41% of Q3 growth, followed by Managed
                Services (24%) and Professional Services (18%).
              </p>
            </div>
          </div>
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-1">Expense Breakdown</h2>
            <p className="text-[11.5px] mb-2 text-tertiary">Share of $5.2M operating expense</p>
            <Chart type="donut" height={300} options={expenseMixOptions(palette)} series={expenseMixSeries} />
          </div>
        </div>
        <div className="grid grid-cols-12 gap-4">
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-1">Quarter-over-Quarter Comparison</h2>
            <p className="text-[11.5px] mb-2 text-tertiary">Revenue vs. expenses by quarter</p>
            <Chart type="bar" height={300} options={quarterlyOptions(palette)} series={quarterlySeries} />
          </div>
          <RecentProvinceQuotesCard className="province-recent-quotes-regional surface-card is-interactive lg:col-span-6" provinceName={provinceName} quotes={province?.recentQuotes || []} loading={Boolean(provinceName) && provinceLoading} error={provinceError} />
        </div>
        {/* ============ Command Center Grid ============ */}
        <div className="grid grid-cols-12 gap-4">
          {/* Department Performance Matrix (heatmap grid) */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-8 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <h2 className="font-display font-bold text-[15px]">Department Performance Matrix</h2>
                <p className="text-[11.5px] mt-0.5 text-tertiary">
                  Score vs. quarterly target — darker = stronger performance
                </p>
              </div>
            </div>
            <div className="overflow-x-auto scroll-thin -mx-1">
              <table className="w-full min-w-[620px] text-[11.5px]">
                <thead>
                  <tr className="text-left text-tertiary">
                    <th className="font-medium pb-2" scope="col">
                      واحد
                    </th>
                    <th className="font-medium pb-2 text-center" scope="col">
                      Jan
                    </th>
                    <th className="font-medium pb-2 text-center" scope="col">
                      Feb
                    </th>
                    <th className="font-medium pb-2 text-center" scope="col">
                      Mar
                    </th>
                    <th className="font-medium pb-2 text-center" scope="col">
                      Apr
                    </th>
                    <th className="font-medium pb-2 text-center" scope="col">
                      May
                    </th>
                    <th className="font-medium pb-2 text-center" scope="col">
                      Jun
                    </th>
                  </tr>
                </thead>
                <tbody className="align-middle">
                  <tr>
                    <td className="py-1 font-semibold whitespace-nowrap">Sales &amp; Revenue</td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-success-600)_92%,transparent)]">
                        92
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-success-600)_88%,transparent)]">
                        88
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-success-600)_95%,transparent)]">
                        95
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-success-600)_90%,transparent)]">
                        90
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-success-600)_96%,transparent)]">
                        96
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-success-600)_98%,transparent)]">
                        98
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 font-semibold whitespace-nowrap">بازاریابی</td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-info-600)_70%,transparent)]">
                        70
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-info-600)_76%,transparent)]">
                        76
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-info-600)_68%,transparent)]">
                        68
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-info-600)_81%,transparent)]">
                        81
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-info-600)_84%,transparent)]">
                        84
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-info-600)_79%,transparent)]">
                        79
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 font-semibold whitespace-nowrap">عملیات</td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold bg-[color-mix(in_oklab,var(--color-warning-500)_58%,transparent)]">
                        58
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold bg-[color-mix(in_oklab,var(--color-warning-500)_62%,transparent)]">
                        62
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-success-600)_71%,transparent)]">
                        71
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-success-600)_74%,transparent)]">
                        74
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-success-600)_77%,transparent)]">
                        77
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-success-600)_80%,transparent)]">
                        80
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 font-semibold whitespace-nowrap">Customer Success</td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-success-600)_83%,transparent)]">
                        83
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-success-600)_85%,transparent)]">
                        85
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-success-600)_87%,transparent)]">
                        87
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-success-600)_82%,transparent)]">
                        82
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-success-600)_89%,transparent)]">
                        89
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-success-600)_91%,transparent)]">
                        91
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 font-semibold whitespace-nowrap">مهندسی</td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold bg-[color-mix(in_oklab,var(--color-danger-500)_46%,transparent)]">
                        46
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold bg-[color-mix(in_oklab,var(--color-warning-500)_54%,transparent)]">
                        54
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold bg-[color-mix(in_oklab,var(--color-warning-500)_61%,transparent)]">
                        61
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold bg-[color-mix(in_oklab,var(--color-warning-500)_63%,transparent)]">
                        63
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-success-600)_70%,transparent)]">
                        70
                      </div>
                    </td>
                    <td className="py-1 px-0.5">
                      <div className="h-7 rounded grid place-items-center text-[10px] font-semibold text-white bg-[color-mix(in_oklab,var(--color-success-600)_73%,transparent)]">
                        73
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          {/* Forecast Cards */}
          <div className="col-span-12 lg:col-span-4 grid grid-cols-2 gap-3">
            <article className="surface-card is-interactive p-4 flex flex-col">
              <h2 className="text-[10.5px] uppercase tracking-wide text-tertiary">Q3 Forecast</h2>
              <p className="font-display font-bold text-[19px] mt-1 counter-up">$19.8M</p>
              <span className="badge-soft badge-success mt-2 self-start">
                <i className="icon-trending-up text-[9px]" />
                +6.5%
              </span>
              <p className="text-[10.5px] mt-2 text-tertiary">Confidence: 88%</p>
            </article>
            <article className="surface-card is-interactive p-4 flex flex-col">
              <h2 className="text-[10.5px] uppercase tracking-wide text-tertiary">Q4 Forecast</h2>
              <p className="font-display font-bold text-[19px] mt-1 counter-up">$22.1M</p>
              <span className="badge-soft badge-success mt-2 self-start">
                <i className="icon-trending-up text-[9px]" />
                +11.6%
              </span>
              <p className="text-[10.5px] mt-2 text-tertiary">Confidence: 74%</p>
            </article>
            <article className="surface-card is-interactive p-4 flex flex-col">
              <h2 className="text-[10.5px] uppercase tracking-wide text-tertiary">FY Close Est.</h2>
              <p className="font-display font-bold text-[19px] mt-1 counter-up">$76.4M</p>
              <span className="badge-soft badge-warning mt-2 self-start">
                <i className="icon-alert-triangle text-[9px]" />
                -2.1% vs plan
              </span>
              <p className="text-[10.5px] mt-2 text-tertiary">Confidence: 66%</p>
            </article>
            <article className="surface-card is-interactive p-4 flex flex-col">
              <h2 className="text-[10.5px] uppercase tracking-wide text-tertiary">Next FY Outlook</h2>
              <p className="font-display font-bold text-[19px] mt-1 counter-up">$84.9M</p>
              <span className="badge-soft badge-success mt-2 self-start">
                <i className="icon-trending-up text-[9px]" />
                +11.1%
              </span>
              <p className="text-[10.5px] mt-2 text-tertiary">Confidence: 58%</p>
            </article>
          </div>
          {/* Executive Timeline (vertical) */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4">Executive Timeline</h2>
            <ol className="relative ms-2 space-y-5 [border-inline-start:1px_solid_var(--border-subtle)]">
              <li className="ps-4 relative">
                <span className="absolute -start-[5px] top-1 size-2.5 rounded-full u-background-color-primary-600" />
                <p className="text-[11px] text-tertiary">Jul 22, 2026 · 09:00</p>
                <p className="text-[12.5px] font-semibold mt-0.5">Board pre-read circulated for Q3 review</p>
              </li>
              <li className="ps-4 relative">
                <span className="absolute -start-[5px] top-1 size-2.5 rounded-full bg-success-500" />
                <p className="text-[11px] text-tertiary">Jul 19, 2026 · 14:30</p>
                <p className="text-[12.5px] font-semibold mt-0.5">
                  Closed $1.4M enterprise deal — Solstice Retail Group
                </p>
              </li>
              <li className="ps-4 relative">
                <span className="absolute -start-[5px] top-1 size-2.5 rounded-full bg-warning-500" />
                <p className="text-[11px] text-tertiary">Jul 16, 2026 · 11:00</p>
                <p className="text-[12.5px] font-semibold mt-0.5">
                  Engineering flagged infra scaling risk for Q4 launch
                </p>
              </li>
              <li className="ps-4 relative">
                <span className="absolute -start-[5px] top-1 size-2.5 rounded-full bg-info-500" />
                <p className="text-[11px] text-tertiary">Jul 10, 2026 · 08:00</p>
                <p className="text-[12.5px] font-semibold mt-0.5">
                  FY2027 strategic planning kickoff with department heads
                </p>
              </li>
              <li className="ps-4 relative">
                <span className="absolute -start-[5px] top-1 size-2.5 rounded-full u-background-color-neutral-400" />
                <p className="text-[11px] text-tertiary">Jul 2, 2026 · 16:00</p>
                <p className="text-[12.5px] font-semibold mt-0.5">Q2 books closed — audited financials submitted</p>
              </li>
            </ol>
          </div>
          {/* Top Selling Products */}
          <div className="surface-card is-interactive col-span-12 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-9 rounded-lg badge-solid-primary">
                  <i className="icon-award text-[16px]" />
                </span>
                <div>
                  <h2 className="font-display font-bold text-[15px]">Top Selling Products</h2>
                  <p className="text-[11.5px] mt-0.5 text-tertiary">Ranked by units sold — Q3 to date</p>
                </div>
              </div>
              <Link
                to={all_routes.productsList}
                className="text-[11.5px] font-semibold shrink-0 flex items-center gap-1 text-primary-600"
              >
                View catalog
                <i className="icon-arrow-right text-[11px]" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              <div className="relative rounded-xl p-4 flex flex-col u-background-color-mix-in-oklab-color-primary-600-6-surface-su">
                <span className="absolute top-3 end-3 grid place-items-center size-6 rounded-lg font-display font-bold text-[11px] bg-primary-solid">
                  1
                </span>
                <span className="grid place-items-center size-11 rounded-lg u-background-color-mix-in-oklab-color-primary-600-14-transpare">
                  <i className="icon-headphones text-[18px]" />
                </span>
                <p className="text-[12.5px] font-semibold mt-3 truncate">Aria Wireless Earbuds Pro</p>
                <p className="text-[10.5px] text-tertiary truncate">Electronics · SKU AWE-102</p>
                <div className="mt-auto pt-3">
                  <p className="font-display font-bold text-[16px]">$412K</p>
                  <p className="text-[10px] font-semibold text-success-600 mt-0.5">6,840 units</p>
                  <div className="h-1.5 rounded-full overflow-hidden bg-raised mt-2">
                    <div className="h-full rounded-full u-width-100_background-color-primary-500" />
                  </div>
                </div>
              </div>
              <div className="relative rounded-xl p-4 flex flex-col bg-sunken">
                <span className="absolute top-3 end-3 grid place-items-center size-6 rounded-lg font-display font-bold text-[11px] text-tertiary u-background-surface-raised">
                  2
                </span>
                <span className="grid place-items-center size-11 rounded-lg bg-[color-mix(in_oklab,var(--color-info-500)_14%,transparent)] text-[var(--color-info-600,var(--color-info-500))]">
                  <i className="icon-briefcase text-[18px]" />
                </span>
                <p className="text-[12.5px] font-semibold mt-3 truncate">Everyday Carry Backpack</p>
                <p className="text-[10.5px] text-tertiary truncate">Bags &amp; Travel · SKU ECB-047</p>
                <div className="mt-auto pt-3">
                  <p className="font-display font-bold text-[16px]">$298K</p>
                  <p className="text-[10px] font-semibold text-success-600 mt-0.5">4,120 units</p>
                  <div className="h-1.5 rounded-full overflow-hidden bg-raised mt-2">
                    <div className="h-full rounded-full w-[72%] bg-[var(--color-info-500)]" />
                  </div>
                </div>
              </div>
              <div className="relative rounded-xl p-4 flex flex-col bg-sunken">
                <span className="absolute top-3 end-3 grid place-items-center size-6 rounded-lg font-display font-bold text-[11px] text-tertiary u-background-surface-raised">
                  3
                </span>
                <span className="grid place-items-center size-11 rounded-lg u-background-color-mix-in-oklab-color-accent-500-14-transparen">
                  <i className="icon-lamp text-[18px]" />
                </span>
                <p className="text-[12.5px] font-semibold mt-3 truncate">Lumen Smart Desk Lamp</p>
                <p className="text-[10.5px] text-tertiary truncate">Home &amp; Living · SKU LSL-019</p>
                <div className="mt-auto pt-3">
                  <p className="font-display font-bold text-[16px]">$176K</p>
                  <p className="text-[10px] font-semibold text-success-600 mt-0.5">3,305 units</p>
                  <div className="h-1.5 rounded-full overflow-hidden bg-raised mt-2">
                    <div className="h-full rounded-full w-[43%] bg-[var(--color-accent-500)]" />
                  </div>
                </div>
              </div>
              <div className="relative rounded-xl p-4 flex flex-col bg-sunken">
                <span className="absolute top-3 end-3 grid place-items-center size-6 rounded-lg font-display font-bold text-[11px] text-tertiary u-background-surface-raised">
                  4
                </span>
                <span className="grid place-items-center size-11 rounded-lg bg-[color-mix(in_oklab,var(--color-warning-500)_14%,transparent)] text-[var(--color-warning-600,var(--color-warning-500))]">
                  <i className="icon-footprints text-[18px]" />
                </span>
                <p className="text-[12.5px] font-semibold mt-3 truncate">Fusion Running Shoes</p>
                <p className="text-[10.5px] text-tertiary truncate">Footwear · SKU FRS-233</p>
                <div className="mt-auto pt-3">
                  <p className="font-display font-bold text-[16px]">$154K</p>
                  <p className="text-[10px] font-semibold text-success-600 mt-0.5">2,910 units</p>
                  <div className="h-1.5 rounded-full overflow-hidden bg-raised mt-2">
                    <div className="h-full rounded-full w-[37%] bg-[var(--color-warning-500)]" />
                  </div>
                </div>
              </div>
              <div className="relative rounded-xl p-4 flex flex-col bg-sunken">
                <span className="absolute top-3 end-3 grid place-items-center size-6 rounded-lg font-display font-bold text-[11px] text-tertiary u-background-surface-raised">
                  5
                </span>
                <span className="grid place-items-center size-11 rounded-lg bg-[color-mix(in_oklab,var(--color-neutral-400)_20%,transparent)] text-[var(--text-tertiary)]">
                  <i className="icon-coffee text-[18px]" />
                </span>
                <p className="text-[12.5px] font-semibold mt-3 truncate">Nomad Insulated Tumbler</p>
                <p className="text-[10.5px] text-tertiary truncate">Home &amp; Living · SKU NIT-088</p>
                <div className="mt-auto pt-3">
                  <p className="font-display font-bold text-[16px]">$118K</p>
                  <p className="text-[10px] font-semibold text-success-600 mt-0.5">2,240 units</p>
                  <div className="h-1.5 rounded-full overflow-hidden bg-raised mt-2">
                    <div className="h-full rounded-full u-width-28_background-color-neutral-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Operational Risks */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[15px]">Operational Risks</h2>
              <span className="badge-soft badge-danger">1 high · 2 medium</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="rounded-xl p-3 bg-[color-mix(in_oklab,var(--color-danger-500)_8%,var(--surface-sunken))] border border-solid border-[color-mix(in_oklab,var(--color-danger-500)_25%,transparent)]">
                <div className="flex items-center justify-between mb-2">
                  <span className="grid place-items-center size-8 rounded-lg badge-solid-danger">
                    <i className="icon-alert-octagon text-[14px]" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wide text-danger-500">زیاد</span>
                </div>
                <p className="text-[12px] font-semibold leading-snug">Single-vendor dependency</p>
                <p className="text-[10.5px] mt-0.5 text-tertiary">Cloud hosting</p>
              </div>
              <div className="rounded-xl p-3 u-background-color-mix-in-oklab-color-warning-500-8-surface-su-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="grid place-items-center size-8 rounded-lg badge-solid-warning">
                    <i className="icon-shield-alert text-[14px]" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wide text-warning-500">متوسط</span>
                </div>
                <p className="text-[12px] font-semibold leading-snug">Key personnel concentration</p>
                <p className="text-[10.5px] mt-0.5 text-tertiary">3 senior engineers</p>
              </div>
              <div className="rounded-xl p-3 u-background-color-mix-in-oklab-color-warning-500-8-surface-su-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="grid place-items-center size-8 rounded-lg badge-solid-warning">
                    <i className="icon-file-warning text-[14px]" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wide text-warning-500">متوسط</span>
                </div>
                <p className="text-[12px] font-semibold leading-snug">Regulatory change exposure</p>
                <p className="text-[10.5px] mt-0.5 text-tertiary">EU data residency</p>
              </div>
              <div className="rounded-xl p-3 bg-[color-mix(in_oklab,var(--color-success-500)_8%,var(--surface-sunken))] border border-solid border-[color-mix(in_oklab,var(--color-success-500)_25%,transparent)]">
                <div className="flex items-center justify-between mb-2">
                  <span className="grid place-items-center size-8 rounded-lg badge-solid-success">
                    <i className="icon-shield-check text-[14px]" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wide text-success-600">کم</span>
                </div>
                <p className="text-[12px] font-semibold leading-snug">Currency hedging coverage</p>
                <p className="text-[10.5px] mt-0.5 text-tertiary">FX exposure</p>
              </div>
            </div>
          </div>
          {/* Decision Tracker (kanban-lite) */}
          <div className="rounded-2xl overflow-hidden col-span-12 animate-rise-in border border-solid border-[var(--border-subtle)] bg-[var(--surface-raised)]">
            <div className="flex items-center justify-between gap-3 p-5 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-9 rounded-xl badge-solid-neutral">
                  <i className="icon-git-pull-request text-[15px]" />
                </span>
                <div>
                  <h2 className="font-display font-bold text-[15px]">Decision Tracker</h2>
                  <p className="text-[11.5px] mt-0.5 text-tertiary">Board &amp; leadership decisions in flight</p>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-outline !text-[12.5px]"
                aria-haspopup="dialog"
                onClick={() => setDecisionOpen(true)}
              >
                <i className="icon-panel-right text-[13px]" />
                Open Full Tracker
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 u-border-top-1px-solid-border-subtle">
              <div className="p-4 u-border-inline-end-1px-solid-border-subtle">
                <div className="flex items-center gap-2 mb-3">
                  <span className="size-1.5 rounded-full bg-neutral-400" />
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-tertiary">Proposed</p>
                  <span className="badge-soft ms-auto u-background-surface-sunken_color-text-tertiary">2</span>
                </div>
                <div className="space-y-2">
                  <div className="rounded-lg p-3 bg-sunken">
                    <p className="text-[12px] font-semibold">Sunset legacy on-prem SKU</p>
                    <p className="text-[10.5px] mt-1 text-tertiary">Owner: P. Delacroix</p>
                  </div>
                  <div className="rounded-lg p-3 bg-sunken">
                    <p className="text-[12px] font-semibold">Open Singapore regional office</p>
                    <p className="text-[10.5px] mt-1 text-tertiary">Owner: R. Alden</p>
                  </div>
                </div>
              </div>
              <div className="p-4 u-border-inline-end-1px-solid-border-subtle">
                <div className="flex items-center gap-2 mb-3">
                  <span className="size-1.5 rounded-full bg-warning-500" />
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-warning-500">In Review</p>
                  <span className="badge-soft badge-warning ms-auto">2</span>
                </div>
                <div className="space-y-2">
                  <div className="rounded-lg p-3 u-background-color-mix-in-oklab-color-warning-500-8-surface-su">
                    <p className="text-[12px] font-semibold">Enterprise tier pricing update</p>
                    <p className="text-[10.5px] mt-1 text-tertiary">Owner: Finance · Due Jul 25</p>
                  </div>
                  <div className="rounded-lg p-3 u-background-color-mix-in-oklab-color-warning-500-8-surface-su">
                    <p className="text-[12px] font-semibold">Vendor contract renegotiation</p>
                    <p className="text-[10.5px] mt-1 text-tertiary">Owner: Legal · Due Jul 30</p>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="size-1.5 rounded-full bg-success-500" />
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-success-600">تأییدشده</p>
                  <span className="badge-soft badge-success ms-auto">2</span>
                </div>
                <div className="space-y-2">
                  <div className="rounded-lg p-3 u-background-color-mix-in-oklab-color-success-500-8-surface-su">
                    <p className="text-[12px] font-semibold">Reliability team headcount +4</p>
                    <p className="text-[10.5px] mt-1 text-tertiary">Owner: M. Okoye · Jul 18</p>
                  </div>
                  <div className="rounded-lg p-3 u-background-color-mix-in-oklab-color-success-500-8-surface-su">
                    <p className="text-[12px] font-semibold">Q3 marketing budget reallocation</p>
                    <p className="text-[10.5px] mt-1 text-tertiary">Owner: CMO · Jul 18</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Smart Recommendations (AI-style) */}
          <div className="col-span-12 rounded-2xl p-5 lg:p-6 animate-rise-in u-background-linear-gradient-150deg-color-mix-in-oklab-color-p">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="grid place-items-center size-9 rounded-lg badge-solid-accent">
                <i className="icon-sparkle text-[16px]" />
              </span>
              <div>
                <h2 className="font-display font-bold text-[15px]">Smart Recommendations</h2>
                <p className="text-[11px] text-tertiary">
                  Generated from revenue, risk &amp; engagement signals across this dashboard
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl p-4 is-interactive bg-raised-bordered">
                <div className="flex items-center justify-between mb-2">
                  <span className="badge-soft badge-success">اثرگذاری بالا</span>
                  <i className="icon-trending-up text-[13px] text-success-500" />
                </div>
                <p className="text-[12.5px] font-medium leading-snug">
                  Reallocate 8% of Legacy Licensing budget into Cloud Platform — highest margin and fastest-growing
                  unit.
                </p>
                <button type="button" className="btn btn-outline w-full !py-1.5 !text-[11.5px] mt-3">
                  Model Scenario
                </button>
              </div>
              <div className="rounded-xl p-4 is-interactive bg-raised-bordered">
                <div className="flex items-center justify-between mb-2">
                  <span className="badge-soft badge-warning">نیازمند اقدام</span>
                  <i className="icon-alert-triangle text-[13px] text-warning-500" />
                </div>
                <p className="text-[12.5px] font-medium leading-snug">
                  EMEA pipeline coverage risk could miss Q3 target by <strong>$620K</strong> — escalate to regional VP
                  this week.
                </p>
                <button type="button" className="btn btn-outline w-full !py-1.5 !text-[11.5px] mt-3">
                  Escalate
                </button>
              </div>
              <div className="rounded-xl p-4 is-interactive bg-raised-bordered">
                <div className="flex items-center justify-between mb-2">
                  <span className="badge-soft badge-info">فرصت</span>
                  <i className="icon-heart text-[13px] u-color-color-info-500" />
                </div>
                <p className="text-[12.5px] font-medium leading-snug">
                  Expansion revenue up <strong>19%</strong> — 6 accounts show upsell signals worth an estimated{" "}
                  <strong>$410K</strong>.
                </p>
                <button type="button" className="btn btn-outline w-full !py-1.5 !text-[11.5px] mt-3">
                  View Accounts
                </button>
              </div>
            </div>
          </div>
        </div>
        </>}
      </main>
      <AnalyticsEcommerceModal
        decisionOpen={decisionOpen}
        onDecisionClose={() => setDecisionOpen(false)}
        reportOpen={reportOpen}
        onReportClose={() => setReportOpen(false)}
      />
    </>
  );
};

export default AnalyticsEcommerce;
