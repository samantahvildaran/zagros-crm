import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../components/image-with-base-path";
import { all_routes } from "../../routes/all_routes";
import SalesAnalyticsModal, { type RecentOrder } from "./modal/salesAnalyticsModal";

const statusBadge: Record<RecentOrder["status"], string> = {
  Paid: "badge-success",
  Invoiced: "badge-warning",
  Overdue: "badge-danger",
};

const recentOrders: RecentOrder[] = [
  {
    id: "#SO-48213",
    customer: "Acme Corporation",
    rep: "Jordan Meyers",
    region: "West Region",
    amount: "$142,000",
    date: "Jul 21, 2026",
    status: "Paid",
    stage: "Closed Won",
    note: "Signed on the enterprise tier with a 24-month term. Champion confirmed rollout starts Aug 1st across 3 business units.",
  },
  {
    id: "#SO-48209",
    customer: "Nexora Industries",
    rep: "Priya Sharma",
    region: "Central Region",
    amount: "$98,400",
    date: "Jul 20, 2026",
    status: "Invoiced",
    stage: "Invoiced",
    note: "Invoice sent on net-30 terms. Procurement expects approval before the end of the month.",
  },
  {
    id: "#SO-48198",
    customer: "Vertex Technologies",
    rep: "Daniel Kim",
    region: "East Region",
    amount: "$61,250",
    date: "Jul 19, 2026",
    status: "Paid",
    stage: "Closed Won",
    note: "Expansion of the existing analytics contract with two additional seats packs.",
  },
  {
    id: "#SO-48190",
    customer: "Brightharbor Retail",
    rep: "Rachel Moreno",
    region: "South Region",
    amount: "$27,800",
    date: "Jul 18, 2026",
    status: "Overdue",
    stage: "Collections",
    note: "Payment is 12 days overdue. Finance has scheduled a follow-up call with the account owner.",
  },
  {
    id: "#SO-48182",
    customer: "Quantum Freight Co.",
    rep: "Tunde Okafor",
    region: "West Region",
    amount: "$18,940",
    date: "Jul 18, 2026",
    status: "Paid",
    stage: "Closed Won",
    note: "Renewal closed a week early with a 3% multi-year discount.",
  },
];

const SalesAnalytics = () => {
  const [selectedDeal, setSelectedDeal] = useState<RecentOrder | null>(null);

  return (
    <>
      <Breadcrumb title="تحلیل فروش" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Header: Revenue Intelligence (clean light card) ============ */}
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="flex flex-wrap items-start justify-between gap-4 px-5 py-5 lg:px-7 lg:py-6">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-9 rounded-xl shrink-0 u-background-color-primary-50_color-color-primary-600">
                  <i className="icon-trending-up text-[16px]" />
                </span>
                <h1 className="font-display font-bold text-[21px]">Revenue Intelligence</h1>
                <span className="badge-soft badge-success">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping u-background-currentcolor" />
                    <span className="relative inline-flex rounded-full size-1.5 u-background-currentcolor" />
                  </span>
                  Live · Q3 Pipeline
                </span>
              </div>
              <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
                Sales floor overview — revenue, pipeline &amp; rep performance across all territories
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1">
              <button type="button" className="btn btn-ghost !text-[12.5px]">
                <i className="icon-download text-[13px]" />
                خروجی
              </button>
              <div className="w-px h-5 u-background-border-subtle" />
              <Link
                to={all_routes.deals}
                className="btn !text-[12.5px] gap-1.5 u-background-color-primary-600_color-color-neutral-0"
              >
                <i className="icon-plus text-[13px]" />
                New Deal
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 u-border-top-1px-solid-border-subtle">
            <div className="px-5 py-3.5 lg:px-7 u-border-inline-end-1px-solid-border-subtle">
              <p className="text-[10.5px] uppercase tracking-wide u-color-text-tertiary">Closed-Won (MTD)</p>
              <p className="font-display font-bold text-[16px] mt-0.5 counter-up">$4.62M</p>
            </div>
            <div className="px-5 py-3.5 lg:px-7 u-border-inline-end-1px-solid-border-subtle">
              <p className="text-[10.5px] uppercase tracking-wide u-color-text-tertiary">Quota Attained</p>
              <p className="font-display font-bold text-[16px] mt-0.5 counter-up">84%</p>
            </div>
            <div className="px-5 py-3.5 lg:px-7 u-border-inline-end-1px-solid-border-subtle">
              <p className="text-[10.5px] uppercase tracking-wide u-color-text-tertiary">نرخ موفقیت</p>
              <p className="font-display font-bold text-[16px] mt-0.5 counter-up">68%</p>
            </div>
            <div className="px-5 py-3.5 lg:px-7">
              <p className="text-[10.5px] uppercase tracking-wide u-color-text-tertiary">Open Pipeline</p>
              <p className="font-display font-bold text-[16px] mt-0.5 counter-up">$9.14M</p>
            </div>
          </div>
        </div>
        {/* ============ Row 1: Revenue Performance Bar ============ */}
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
            {/* Closed-Won Revenue */}
            <div className="p-5 u-border-bottom-1px-solid-border-subtle">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  Closed-Won Revenue (MTD)
                </p>
                <span className="badge-soft badge-success">
                  <i className="icon-arrow-up-right text-[9px]" />
                  21.4% MoM
                </span>
              </div>
              <div className="flex items-end justify-between gap-4 mt-2">
                <h2 className="font-display font-extrabold text-[30px] leading-none counter-up">$4.62M</h2>
                <div className="flex items-end gap-0.5 h-9 pb-0.5">
                  <div className="w-1.5 rounded-t-sm h-[40%] bg-[var(--color-primary-200,var(--color-primary-300))]" />
                  <div className="w-1.5 rounded-t-sm h-[55%] bg-[var(--color-primary-300,var(--color-primary-400))]" />
                  <div className="w-1.5 rounded-t-sm h-[48%] bg-[var(--color-primary-300,var(--color-primary-400))]" />
                  <div className="w-1.5 rounded-t-sm h-[68%] bg-[var(--color-primary-400)]" />
                  <div className="w-1.5 rounded-t-sm u-height-80_background-color-primary-500" />
                  <div className="w-1.5 rounded-t-sm h-[92%] bg-[var(--color-primary-600)]" />
                  <div className="w-1.5 rounded-t-sm h-[100%] bg-[linear-gradient(180deg,var(--color-primary-600),var(--color-primary-700))]" />
                </div>
              </div>
              <div className="w-full h-1.5 rounded-full overflow-hidden mt-3 u-background-surface-sunken">
                <div className="h-full rounded-full w-[84%] bg-[linear-gradient(90deg,var(--color-primary-500),var(--color-primary-700))]" />
              </div>
              <div className="flex items-center justify-between mt-1.5 text-[11px] u-color-text-tertiary">
                <span>Quota: $5.5M</span>
                <span className="font-semibold u-color-text-secondary">84% attained</span>
              </div>
            </div>
            {/* Sales Velocity */}
            <div className="p-5 flex items-center gap-3 u-border-bottom-1px-solid-border-subtle_border-inline-start-1p">
              <span className="grid place-items-center size-10 rounded-xl shrink-0 u-background-color-info-50_color-color-info-600">
                <i className="icon-gauge text-[17px]" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] u-color-text-tertiary">Sales Velocity</p>
                <h3 className="font-display font-bold text-[18px] leading-none mt-1 counter-up">
                  $18.4K
                  <span className="text-[10.5px] font-medium u-color-text-tertiary">/day</span>
                </h3>
                <p className="text-[10.5px] mt-1.5 u-color-color-success-600">
                  <i className="icon-arrow-up-right text-[9px]" /> +12.8% vs last qtr
                </p>
              </div>
            </div>
            {/* Avg Deal Cycle */}
            <div className="p-5 flex items-center gap-3 u-border-bottom-1px-solid-border-subtle_border-inline-start-1p">
              <span className="grid place-items-center size-10 rounded-xl shrink-0 u-background-color-accent-50_color-color-accent-600">
                <i className="icon-timer text-[17px]" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] u-color-text-tertiary">Avg. Deal Cycle</p>
                <h3 className="font-display font-bold text-[18px] leading-none mt-1 counter-up">
                  23.6
                  <span className="text-[10.5px] font-medium u-color-text-tertiary"> روز</span>
                </h3>
                <p className="text-[10.5px] mt-1.5 u-color-color-success-600">
                  <i className="icon-arrow-down-right text-[9px]" /> -3.1 days faster
                </p>
              </div>
            </div>
            {/* Open Pipeline */}
            <div className="p-5 flex items-center gap-3 u-border-bottom-1px-solid-border-subtle_border-inline-start-1p">
              <span className="grid place-items-center size-10 rounded-xl shrink-0 u-background-color-warning-50_color-color-warning-600">
                <i className="icon-git-branch text-[17px]" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] u-color-text-tertiary">Open Pipeline</p>
                <h3 className="font-display font-bold text-[18px] leading-none mt-1 counter-up">$9.14M</h3>
                <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">312 active opportunities</p>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Row 2: Sales Funnel (wide) + Forecast ============ */}
        <div className="grid grid-cols-12 gap-4">
          <div className="surface-card is-interactive col-span-12 lg:col-span-8 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h2 className="font-display font-bold text-[15px]">Sales Funnel — Lead to Close</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Rolling 90-day cohort, all territories</p>
              </div>
              <span className="badge-soft badge-info">6,840 leads in</span>
            </div>
            <div className="funnel-wrap">
              <div className="funnel-row">
                <div className="funnel-bar w-[100%] bg-[linear-gradient(90deg,var(--color-primary-700),var(--color-primary-500))]">
                  <span className="funnel-bar-label">
                    <i className="icon-users text-[13px]" />
                    Leads Captured
                  </span>
                  <span className="funnel-bar-value">6,840</span>
                </div>
                <div className="funnel-meta">
                  <span className="font-semibold u-color-text-secondary">100%</span>
                </div>
              </div>
              <div className="funnel-drop">
                ↓ <span className="u-color-color-danger-500">32.1% drop</span>
              </div>
              <div className="funnel-row">
                <div className="funnel-bar w-[82%] bg-[linear-gradient(90deg,var(--color-primary-600),var(--color-primary-400))]">
                  <span className="funnel-bar-label">
                    <i className="icon-phone-call text-[13px]" />
                    Qualified (SQL)
                  </span>
                  <span className="funnel-bar-value">4,644</span>
                </div>
                <div className="funnel-meta">
                  <span className="font-semibold u-color-text-secondary">67.9%</span>
                </div>
              </div>
              <div className="funnel-drop">
                ↓ <span className="u-color-color-danger-500">39.4% drop</span>
              </div>
              <div className="funnel-row">
                <div className="funnel-bar w-[56%] bg-[linear-gradient(90deg,var(--color-accent-600),var(--color-accent-400))]">
                  <span className="funnel-bar-label">
                    <i className="icon-presentation text-[13px]" />
                    Demo Scheduled
                  </span>
                  <span className="funnel-bar-value">2,814</span>
                </div>
                <div className="funnel-meta">
                  <span className="font-semibold u-color-text-secondary">41.1%</span>
                </div>
              </div>
              <div className="funnel-drop">
                ↓ <span className="u-color-color-danger-500">28.7% drop</span>
              </div>
              <div className="funnel-row">
                <div className="funnel-bar w-[36%] bg-[linear-gradient(90deg,var(--color-info-600),var(--color-info-400,var(--color-info-500)))]">
                  <span className="funnel-bar-label">
                    <i className="icon-file-text text-[13px]" />
                    پیشنهاد ارسال‌شده
                  </span>
                  <span className="funnel-bar-value">2,007</span>
                </div>
                <div className="funnel-meta">
                  <span className="font-semibold u-color-text-secondary">29.3%</span>
                </div>
              </div>
              <div className="funnel-drop">
                ↓ <span className="u-color-color-danger-500">41.2% drop</span>
              </div>
              <div className="funnel-row">
                <div className="funnel-bar w-[22%] bg-[linear-gradient(90deg,var(--color-success-600),var(--color-success-500))]">
                  <span className="funnel-bar-label">
                    <i className="icon-check-circle text-[13px]" />
                    Closed Won
                  </span>
                  <span className="funnel-bar-value">1,180</span>
                </div>
                <div className="funnel-meta">
                  <span className="font-semibold u-color-text-secondary">17.2%</span>
                </div>
              </div>
            </div>
          </div>
          {/* Forecast with confidence band */}
          <div className="glass-panel rounded-2xl col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-1">Q3 Revenue Forecast</h2>
            <p className="text-[11.5px] mb-4 u-color-text-tertiary">AI-projected close vs quota, ±confidence band</p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[10.5px] u-color-text-tertiary">Projected Close</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">$14.9M</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[10.5px] u-color-text-tertiary">اطمینان</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">±6.2%</p>
              </div>
            </div>
            <ul className="space-y-2.5 mt-4">
              <li className="flex items-center justify-between text-[12px] py-2">
                <span className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full shrink-0 u-background-color-success-500" />
                  July (actual)
                </span>
                <span className="font-semibold">$4.62M</span>
              </li>
              <li className="flex items-center justify-between text-[12px] py-2">
                <span className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full shrink-0 u-background-color-primary-500" />
                  August (projected)
                </span>
                <span className="font-semibold">$5.10M</span>
              </li>
              <li className="flex items-center justify-between text-[12px] py-2">
                <span className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full shrink-0 u-background-color-accent-500" />
                  September (projected)
                </span>
                <span className="font-semibold">$5.18M</span>
              </li>
            </ul>
            <div className="ai-callout rounded-xl p-3 mt-4">
              <p className="text-[12px] leading-snug font-medium">
                At current velocity, Q3 lands <strong>96.4%</strong> of quota. Closing{" "}
                <strong>3 stalled enterprise deals</strong> ($1.1M combined) would push it past target.
              </p>
            </div>
            <button type="button" className="btn btn-outline w-full !text-[12px] mt-4">
              <i className="icon-file-bar-chart text-[13px]" />
              View Full Forecast Model
            </button>
          </div>
        </div>
        {/* ============ Row 4: Sales Activity Heatmap + Customer Segments ============ */}
        <div className="grid grid-cols-12 gap-4">
          <div className="surface-card is-interactive col-span-12 lg:col-span-8 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-9 rounded-full shrink-0 u-background-color-primary-50_border-1-5px-dashed-color-primar">
                  <i className="icon-activity text-[16px] u-color-color-primary-600" />
                </span>
                <div>
                  <h2 className="font-display font-bold text-[15px]">Sales Activity Heatmap</h2>
                  <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                    Deal touches by day &amp; hour, last 4 weeks
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[10.5px] u-color-text-tertiary">
                <span>کم</span>
                <span className="size-3 rounded-sm u-background-color-mix-in-oklab-color-primary-500-15-surface-s" />
                <span className="size-3 rounded-sm u-background-color-mix-in-oklab-color-primary-500-40-surface-s" />
                <span className="size-3 rounded-sm bg-[color-mix(in_oklab,var(--color-primary-500)_65%,var(--surface-sunken))]" />
                <span className="size-3 rounded-sm u-background-color-primary-500" />
                <span className="size-3 rounded-sm u-background-color-primary-700" />
                <span>زیاد</span>
              </div>
            </div>
            <div className="overflow-x-auto scroll-thin">
              <div className="min-w-[640px]">
                <div className="grid gap-1 u-grid-template-columns-40px-repeat-12-1fr">
                  <span />
                  <span className="text-[9.5px] text-center u-color-text-tertiary">8a</span>
                  <span className="text-[9.5px] text-center u-color-text-tertiary">9a</span>
                  <span className="text-[9.5px] text-center u-color-text-tertiary">10a</span>
                  <span className="text-[9.5px] text-center u-color-text-tertiary">11a</span>
                  <span className="text-[9.5px] text-center u-color-text-tertiary">12p</span>
                  <span className="text-[9.5px] text-center u-color-text-tertiary">1p</span>
                  <span className="text-[9.5px] text-center u-color-text-tertiary">2p</span>
                  <span className="text-[9.5px] text-center u-color-text-tertiary">3p</span>
                  <span className="text-[9.5px] text-center u-color-text-tertiary">4p</span>
                  <span className="text-[9.5px] text-center u-color-text-tertiary">5p</span>
                  <span className="text-[9.5px] text-center u-color-text-tertiary">6p</span>
                  <span className="text-[9.5px] text-center u-color-text-tertiary">7p</span>
                </div>
                <div className="grid gap-1 mt-1 u-grid-template-columns-40px-repeat-12-1fr">
                  <span className="text-[10px] self-center u-color-text-tertiary">دوشنبه</span>
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-20-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-45-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-primary-500" />
                  <span className="h-5 rounded-sm u-background-color-primary-700" />
                  <span className="h-5 rounded-sm u-background-color-primary-600" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-30-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-60-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-primary-600" />
                  <span className="h-5 rounded-sm u-background-color-primary-500" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-35-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-15-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-10-surface-s" />
                </div>
                <div className="grid gap-1 mt-1 u-grid-template-columns-40px-repeat-12-1fr">
                  <span className="text-[10px] self-center u-color-text-tertiary">سه‌شنبه</span>
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-30-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-primary-600" />
                  <span className="h-5 rounded-sm u-background-color-primary-700" />
                  <span className="h-5 rounded-sm u-background-color-primary-700" />
                  <span className="h-5 rounded-sm u-background-color-primary-500" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-25-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-50-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-primary-600" />
                  <span className="h-5 rounded-sm u-background-color-primary-600" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-40-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-20-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-10-surface-s" />
                </div>
                <div className="grid gap-1 mt-1 u-grid-template-columns-40px-repeat-12-1fr">
                  <span className="text-[10px] self-center u-color-text-tertiary">چهارشنبه</span>
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-25-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-primary-500" />
                  <span className="h-5 rounded-sm u-background-color-primary-600" />
                  <span className="h-5 rounded-sm u-background-color-primary-500" />
                  <span className="h-5 rounded-sm u-background-color-primary-600" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-35-surface-s" />
                  <span className="h-5 rounded-sm bg-[color-mix(in_oklab,var(--color-primary-500)_55%,var(--surface-sunken))]" />
                  <span className="h-5 rounded-sm u-background-color-primary-700" />
                  <span className="h-5 rounded-sm u-background-color-primary-700" />
                  <span className="h-5 rounded-sm u-background-color-primary-500" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-30-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-15-surface-s" />
                </div>
                <div className="grid gap-1 mt-1 u-grid-template-columns-40px-repeat-12-1fr">
                  <span className="text-[10px] self-center u-color-text-tertiary">پنجشنبه</span>
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-20-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-45-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-primary-600" />
                  <span className="h-5 rounded-sm u-background-color-primary-700" />
                  <span className="h-5 rounded-sm u-background-color-primary-600" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-30-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-60-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-primary-500" />
                  <span className="h-5 rounded-sm u-background-color-primary-600" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-40-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-20-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-10-surface-s" />
                </div>
                <div className="grid gap-1 mt-1 u-grid-template-columns-40px-repeat-12-1fr">
                  <span className="text-[10px] self-center u-color-text-tertiary">جمعه</span>
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-30-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-primary-600" />
                  <span className="h-5 rounded-sm u-background-color-primary-700" />
                  <span className="h-5 rounded-sm u-background-color-primary-600" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-50-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-20-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-15-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-25-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-20-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-10-surface-s" />
                  <span className="h-5 rounded-sm u-background-color-mix-in-oklab-color-primary-500-8-surface-su" />
                  <span className="h-5 rounded-sm bg-[color-mix(in_oklab,var(--color-primary-500)_5%,var(--surface-sunken))]" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-4 pt-4 u-border-top-1px-dashed-border-subtle">
              <div>
                <p className="text-[10.5px] u-color-text-tertiary">Peak Window</p>
                <p className="font-display font-bold text-[14px] mt-0.5">Tue–Wed, 10a–12p</p>
              </div>
              <div>
                <p className="text-[10.5px] u-color-text-tertiary">Busiest Rep</p>
                <p className="font-display font-bold text-[14px] mt-0.5">Jordan Meyers</p>
              </div>
              <div>
                <p className="text-[10.5px] u-color-text-tertiary">Touches / Week</p>
                <p className="font-display font-bold text-[14px] mt-0.5">1,240 avg</p>
              </div>
            </div>
          </div>
          {/* Customer Segments donut */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="grid place-items-center size-9 rounded-full shrink-0 bg-[var(--color-accent-50)] [border:1.5px_dashed_var(--color-accent-300)]">
                <i className="icon-pie-chart text-[16px] u-color-color-accent-600" />
              </span>
              <h2 className="font-display font-bold text-[15px]">بخش‌بندی مشتریان</h2>
            </div>
            <div className="flex items-center gap-5">
              <div className="rounded-full grid place-items-center shrink-0 w-[96px] h-[96px] bg-[conic-gradient(var(--color-primary-600)_0%_38%,var(--color-info-500)_38%_63%,var(--color-accent-500)_63%_82%,var(--color-neutral-400)_82%_100%)]">
                <div className="rounded-full grid place-items-center w-[66px] h-[66px] bg-[var(--surface-raised)]">
                  <span className="text-[11px] font-bold text-center leading-tight">
                    2,940
                    <br />
                    <span className="font-normal text-[9px] u-color-text-tertiary">accounts</span>
                  </span>
                </div>
              </div>
              <ul className="space-y-2 text-[12px]">
                <li className="flex items-center gap-2 py-2">
                  <span className="size-2 rounded-full shrink-0 u-background-color-primary-600" />
                  <span className="flex-1">سازمانی</span>
                  <span className="font-semibold">38%</span>
                </li>
                <li className="flex items-center gap-2 py-2">
                  <span className="size-2 rounded-full shrink-0 u-background-color-info-500" />
                  <span className="flex-1">Mid-Market</span>
                  <span className="font-semibold">25%</span>
                </li>
                <li className="flex items-center gap-2 py-2">
                  <span className="size-2 rounded-full shrink-0 u-background-color-accent-500" />
                  <span className="flex-1">SMB</span>
                  <span className="font-semibold">19%</span>
                </li>
                <li className="flex items-center gap-2 py-2">
                  <span className="size-2 rounded-full shrink-0 u-background-color-neutral-400" />
                  <span className="flex-1">Startup</span>
                  <span className="font-semibold">18%</span>
                </li>
              </ul>
            </div>
            <div className="rounded-xl p-3 mt-4 u-background-surface-sunken">
              <p className="text-[12px] leading-snug u-color-text-secondary">
                Enterprise accounts carry <strong>61%</strong> of total ARR despite being <strong>38%</strong> of the
                book.
              </p>
            </div>
          </div>
        </div>
        {/* ============ Row 6: Top Sales People (Leaderboard) + Sales Risks ============ */}
        <div className="grid grid-cols-12 gap-4">
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-7 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-9 rounded-full shrink-0 bg-[var(--color-warning-50)] [border:1.5px_dashed_var(--color-warning-300)]">
                  <i className="icon-award text-[16px] u-color-color-warning-600" />
                </span>
                <h2 className="font-display font-bold text-[15px]">Sales Leaderboard</h2>
              </div>
              <span className="badge-soft badge-info">Q3 rankings</span>
            </div>
            <div className="flex items-end justify-center gap-3 mb-5 pb-5 border-b u-border-color-surface-sunken">
              {/* #2 */}
              <div className="flex flex-col items-center text-center w-1/3">
                <div className="relative mb-2">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-06.jpg"
                    className="size-12 rounded-full ring-2 ring-[var(--color-neutral-400)] shrink-0"
                    alt="Priya Sharma, sales rep"
                  />
                  <span className="absolute -bottom-1 -right-1 grid place-items-center size-5 rounded-full text-[10px] font-bold shrink-0 bg-[var(--color-neutral-400)] text-white shadow-sm">
                    2
                  </span>
                </div>
                <p className="text-[11.5px] font-semibold truncate max-w-full">Priya Sharma</p>
                <p className="text-[9.5px] u-color-text-tertiary mb-1">East Region</p>
                <p className="font-display font-bold text-[13px]">$1.28M</p>
                <div className="w-full h-9 mt-2 rounded-t-lg bg-[color-mix(in_oklab,var(--color-neutral-400)_16%,transparent)]" />
              </div>
              {/* #1 */}
              <div className="flex flex-col items-center text-center w-1/3">
                <i className="icon-award text-[16px] u-color-color-warning-500 mb-1" />
                <div className="relative mb-2">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-02.jpg"
                    className="size-16 rounded-full ring-2 ring-[var(--color-warning-500)] shrink-0"
                    alt="Jordan Meyers, top sales rep"
                  />
                  <span className="absolute -bottom-1 -right-1 grid place-items-center size-6 rounded-full text-[11px] font-bold shrink-0 bg-[var(--color-warning-500)] text-white shadow-sm">
                    1
                  </span>
                </div>
                <p className="text-[12.5px] font-bold truncate max-w-full">Jordan Meyers</p>
                <p className="text-[9.5px] u-color-text-tertiary mb-1">West Region</p>
                <p className="font-display font-bold text-[15px] u-color-color-warning-600">$1.42M</p>
                <div className="w-full h-14 mt-2 rounded-t-lg bg-[color-mix(in_oklab,var(--color-warning-500)_16%,transparent)]" />
              </div>
              {/* #3 */}
              <div className="flex flex-col items-center text-center w-1/3">
                <div className="relative mb-2">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-10.jpg"
                    className="size-12 rounded-full ring-2 ring-[var(--color-accent-500)] shrink-0"
                    alt="Daniel Kim, sales rep"
                  />
                  <span className="absolute -bottom-1 -right-1 grid place-items-center size-5 rounded-full text-[10px] font-bold shrink-0 bg-[var(--color-accent-500)] text-white shadow-sm">
                    3
                  </span>
                </div>
                <p className="text-[11.5px] font-semibold truncate max-w-full">Daniel Kim</p>
                <p className="text-[9.5px] u-color-text-tertiary mb-1">APAC</p>
                <p className="font-display font-bold text-[13px]">$1.05M</p>
                <div className="w-full h-6 mt-2 rounded-t-lg bg-[color-mix(in_oklab,var(--color-accent-500)_16%,transparent)]" />
              </div>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-6 rounded-full text-[11px] font-bold shrink-0 u-background-surface-sunken_color-text-tertiary">
                  4
                </span>
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-15.jpg"
                  className="size-9 rounded-full shrink-0"
                  alt="Rachel Moreno, sales rep"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Rachel Moreno</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">EMEA · 27 deals closed</span>
                </span>
                <span className="font-display font-bold text-[14px] shrink-0">$892K</span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-6 rounded-full text-[11px] font-bold shrink-0 u-background-surface-sunken_color-text-tertiary">
                  5
                </span>
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-19.jpg"
                  className="size-9 rounded-full shrink-0"
                  alt="Tunde Okafor, sales rep"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Tunde Okafor</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">LATAM · 22 deals closed</span>
                </span>
                <span className="font-display font-bold text-[14px] shrink-0">$714K</span>
              </li>
            </ul>
          </div>
          {/* Sales Risks */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-display font-bold text-[15px]">At-Risk Deals</h2>
              <span className="badge-soft badge-danger">
                <i className="icon-alert-triangle text-[9px]" />5 flagged
              </span>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                <span className="grid place-items-center size-8 shrink-0 badge-solid-danger">
                  <i className="icon-clock text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Stellar Logistics — $284K</span>
                  <span className="block text-[11px] u-color-text-tertiary">
                    No activity in 19 days · Negotiation stage
                  </span>
                </span>
                <span className="badge-soft badge-danger shrink-0">زیاد</span>
              </li>
              <li className="flex items-start gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                <span className="grid place-items-center size-8 shrink-0 badge-solid-warning">
                  <i className="icon-user-x text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Pinecrest Retail — $156K</span>
                  <span className="block text-[11px] u-color-text-tertiary">
                    Champion left company · Proposal stage
                  </span>
                </span>
                <span className="badge-soft badge-warning shrink-0">متوسط</span>
              </li>
              <li className="flex items-start gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                <span className="grid place-items-center size-8 shrink-0 badge-solid-warning">
                  <i className="icon-trending-down text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Orbit Manufacturing — $98K</span>
                  <span className="block text-[11px] u-color-text-tertiary">Budget frozen this quarter</span>
                </span>
                <span className="badge-soft badge-warning shrink-0">متوسط</span>
              </li>
              <li className="flex items-start gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                <span className="grid place-items-center size-8 shrink-0 badge-solid-danger">
                  <i className="icon-users text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Harbor Point Bank — $412K</span>
                  <span className="block text-[11px] u-color-text-tertiary">Competitor evaluation in progress</span>
                </span>
                <span className="badge-soft badge-danger shrink-0">زیاد</span>
              </li>
              <li className="flex items-start gap-3 p-2.5 rounded-lg py-2 u-background-surface-sunken">
                <span className="grid place-items-center size-8 shrink-0 badge-solid-warning">
                  <i className="icon-file-x text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Silverline Media — $131K</span>
                  <span className="block text-[11px] u-color-text-tertiary">
                    Contract redlines stuck with legal · Proposal stage
                  </span>
                </span>
                <span className="badge-soft badge-warning shrink-0">متوسط</span>
              </li>
            </ul>
            <button type="button" className="btn btn-outline w-full !text-[12px] mt-4">
              <i className="icon-life-buoy text-[13px]" />
              Open Save-the-Deal Playbook
            </button>
          </div>
        </div>
        {/* ============ Row 7: Conversion Journey (chevron funnel chain) ============ */}
        <div className="surface-card is-interactive p-5 lg:p-6 animate-rise-in">
          <div className="flex items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center size-9 rounded-full shrink-0 u-background-color-primary-50_border-1-5px-dashed-color-primar">
                <i className="icon-git-commit text-[16px] u-color-color-primary-600" />
              </span>
              <div>
                <h2 className="font-display font-bold text-[15px]">Conversion Journey</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                  Average path from first touch to expansion revenue
                </p>
              </div>
            </div>
            <span className="badge-soft badge-success">17.2% overall conversion</span>
          </div>
          <div className="flex items-stretch overflow-x-auto scroll-thin -mx-1 px-1">
            <div className="flex-1 min-w-[130px] relative text-center pb-3 bg-[color-mix(in_oklab,var(--color-info-500)_12%,transparent)] [clip-path:polygon(0_0,100%_0,92%_100%,0%_100%)]">
              <div className="pt-3.5 px-3">
                <i className="icon-radio text-[15px] u-color-color-info-600" />
                <p className="text-[11.5px] font-semibold mt-1.5">First Touch</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">6,840</p>
              </div>
            </div>
            <div className="flex-1 min-w-[130px] relative text-center pb-3 bg-[color-mix(in_oklab,var(--color-primary-500)_16%,transparent)] [clip-path:polygon(8%_0,100%_0,92%_100%,0%_100%)] [margin-inline-start:-14px]">
              <div className="pt-3.5 px-3">
                <i className="icon-phone-call text-[15px] u-color-color-primary-600" />
                <p className="text-[11.5px] font-semibold mt-1.5">Contacted</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">4,644</p>
                <p className="text-[10px] u-color-text-tertiary">68% of prior</p>
              </div>
            </div>
            <div className="flex-1 min-w-[130px] relative text-center pb-3 bg-[color-mix(in_oklab,var(--color-accent-500)_20%,transparent)] [clip-path:polygon(8%_0,100%_0,92%_100%,0%_100%)] [margin-inline-start:-14px]">
              <div className="pt-3.5 px-3">
                <i className="icon-presentation text-[15px] u-color-color-accent-600" />
                <p className="text-[11.5px] font-semibold mt-1.5">Demoed</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">2,814</p>
                <p className="text-[10px] u-color-text-tertiary">61% of prior</p>
              </div>
            </div>
            <div className="flex-1 min-w-[130px] relative text-center pb-3 bg-[color-mix(in_oklab,var(--color-warning-500)_24%,transparent)] [clip-path:polygon(8%_0,100%_0,92%_100%,0%_100%)] [margin-inline-start:-14px]">
              <div className="pt-3.5 px-3">
                <i className="icon-file-signature text-[15px] u-color-color-warning-600" />
                <p className="text-[11.5px] font-semibold mt-1.5">Negotiated</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">1,412</p>
                <p className="text-[10px] u-color-text-tertiary">50% of prior</p>
              </div>
            </div>
            <div className="flex-1 min-w-[130px] relative text-center pb-3 bg-[color-mix(in_oklab,var(--color-success-500)_30%,transparent)] [clip-path:polygon(8%_0,100%_0,92%_100%,0%_100%)] [margin-inline-start:-14px]">
              <div className="pt-3.5 px-3">
                <i className="icon-check-circle text-[15px] u-color-color-success-600" />
                <p className="text-[11.5px] font-semibold mt-1.5">برنده‌شده</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">1,180</p>
                <p className="text-[10px] u-color-text-tertiary">84% of prior</p>
              </div>
            </div>
            <div className="flex-1 min-w-[130px] relative text-center pb-3 bg-[var(--surface-sunken)] [clip-path:polygon(8%_0,100%_0,100%_100%,0%_100%)] [margin-inline-start:-14px]">
              <div className="pt-3.5 px-3">
                <i className="icon-repeat text-[15px] u-color-text-secondary" />
                <p className="text-[11.5px] font-semibold mt-1.5">Expanded</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">406</p>
                <p className="text-[10px] u-color-text-tertiary">34% of prior</p>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Row 8: Recent Orders table + Deal Timeline ============ */}
        <div className="grid grid-cols-12 gap-4">
          <div className="surface-card is-interactive col-span-12 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-9 rounded-full shrink-0 bg-[var(--color-neutral-50)] [border:1.5px_dashed_var(--color-neutral-300)]">
                  <i className="icon-shopping-cart text-[16px] u-color-color-neutral-600" />
                </span>
                <h2 className="font-display font-bold text-[15px]">Recent Orders</h2>
              </div>
              <Link to={all_routes.orders} className="text-[11.5px] font-semibold u-color-color-primary-600">
                View all orders
              </Link>
            </div>
            <div className="overflow-x-auto scroll-thin -mx-1">
              <table className="data-table w-full min-w-[720px]">
                <thead>
                  <tr>
                    <th scope="col">Order</th>
                    <th scope="col">مشتری</th>
                    <th scope="col">Rep</th>
                    <th scope="col">مبلغ</th>
                    <th scope="col">تاریخ</th>
                    <th scope="col">وضعیت</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="cursor-pointer"
                      tabIndex={0}
                      aria-label={`View deal ${order.id}`}
                      onClick={() => setSelectedDeal(order)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setSelectedDeal(order);
                        }
                      }}
                    >
                      <td className="font-semibold">{order.id}</td>
                      <td>{order.customer}</td>
                      <td>{order.rep}</td>
                      <td className="font-semibold">{order.amount}</td>
                      <td className="u-color-text-tertiary">{order.date}</td>
                      <td>
                        <span className={`badge-soft ${statusBadge[order.status]}`}>{order.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        {/* ============ Row 9: Revenue Streams + Opportunities + Smart Recommendations ============ */}
        <div className="grid grid-cols-12 gap-4">
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 flex flex-col p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center gap-2.5 mb-1">
              <span className="grid place-items-center size-9 rounded-full shrink-0 u-background-color-primary-50_border-1-5px-dashed-color-primar">
                <i className="icon-layers text-[16px] u-color-color-primary-600" />
              </span>
              <h2 className="font-display font-bold text-[15px]">Revenue Streams</h2>
            </div>
            <p className="text-[11.5px] mb-4 ml-[42px] u-color-text-tertiary">
              New business vs expansion vs renewal · $4.61M total
            </p>
            <div className="h-3.5 rounded-full overflow-hidden flex gap-px u-background-surface-sunken">
              <div className="rounded-l-full w-[54%] bg-[linear-gradient(90deg,var(--color-primary-600),var(--color-primary-400))]" />
              <div className="w-[28%] bg-[linear-gradient(90deg,var(--color-info-600),var(--color-info-400,var(--color-info-500)))]" />
              <div className="rounded-r-full w-[18%] bg-[linear-gradient(90deg,var(--color-accent-600),var(--color-accent-400))]" />
            </div>
            <ul className="space-y-2.5 mt-4 text-[12px]">
              <li className="flex items-center justify-between p-2 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2">
                  <span className="size-2 rounded-full shrink-0 u-background-color-primary-500" />
                  New Business
                </span>
                <span className="font-semibold">$2.49M · 54%</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2">
                  <span className="size-2 rounded-full shrink-0 u-background-color-info-500" />
                  Expansion
                </span>
                <span className="font-semibold">$1.29M · 28%</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2">
                  <span className="size-2 rounded-full shrink-0 u-background-color-accent-500" />
                  Renewals
                </span>
                <span className="font-semibold">$0.83M · 18%</span>
              </li>
            </ul>
            <div className="rounded-xl p-2.5 mt-3.5 flex items-center gap-2 u-background-color-mix-in-oklab-color-success-500-10-transpare">
              <i className="icon-arrow-up-right text-[12px] u-color-color-success-600" />
              <p className="text-[11px] leading-snug u-color-text-secondary">
                New business up <strong>9pts YoY</strong> as share of total revenue.
              </p>
            </div>
            <div className="rounded-xl p-2.5 mt-2.5 flex items-center gap-2 flex-1 u-background-surface-sunken">
              <i className="icon-info text-[12px] shrink-0 u-color-text-tertiary" />
              <p className="text-[11px] leading-snug u-color-text-secondary">
                Renewals mix is expected to grow to <strong>24%</strong> next quarter as the FY24 cohort matures.
              </p>
            </div>
          </div>
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="grid place-items-center size-9 rounded-full shrink-0 bg-[var(--color-danger-50)] [border:1.5px_dashed_var(--color-danger-300)]">
                <i className="icon-flame text-[16px] u-color-color-danger-600" />
              </span>
              <h2 className="font-display font-bold text-[15px]">Hot Opportunities</h2>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center gap-3 p-2.5 rounded-xl u-background-surface-sunken">
                <div className="rounded-full grid place-items-center shrink-0 w-[40px] h-[40px] bg-[conic-gradient(var(--color-success-500)_0%_92%,var(--surface-sunken)_92%_100%)]">
                  <div className="rounded-full grid place-items-center u-width-30px_height-30px_background-surface-raised">
                    <span className="text-[9.5px] font-bold u-color-color-success-600">92%</span>
                  </div>
                </div>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Meridian Health Systems</span>
                  <span className="badge-soft badge-success !text-[9.5px] !py-0.5 mt-1 inline-block">مذاکره</span>
                </span>
                <span className="font-semibold text-[13px] shrink-0">$326K</span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl u-background-surface-sunken">
                <div className="rounded-full grid place-items-center shrink-0 w-[40px] h-[40px] bg-[conic-gradient(var(--color-success-500)_0%_88%,var(--surface-sunken)_88%_100%)]">
                  <div className="rounded-full grid place-items-center u-width-30px_height-30px_background-surface-raised">
                    <span className="text-[9.5px] font-bold u-color-color-success-600">88%</span>
                  </div>
                </div>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Falcon Aerospace</span>
                  <span className="badge-soft badge-info !text-[9.5px] !py-0.5 mt-1 inline-block">Contract review</span>
                </span>
                <span className="font-semibold text-[13px] shrink-0">$214K</span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl u-background-surface-sunken">
                <div className="rounded-full grid place-items-center shrink-0 w-[40px] h-[40px] bg-[conic-gradient(var(--color-warning-500)_0%_75%,var(--surface-sunken)_75%_100%)]">
                  <div className="rounded-full grid place-items-center u-width-30px_height-30px_background-surface-raised">
                    <span className="text-[9.5px] font-bold u-color-color-warning-600">75%</span>
                  </div>
                </div>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Coastal Grid Energy</span>
                  <span className="badge-soft badge-warning !text-[9.5px] !py-0.5 mt-1 inline-block">
                    Verbal commit
                  </span>
                </span>
                <span className="font-semibold text-[13px] shrink-0">$189K</span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl u-background-surface-sunken">
                <div className="rounded-full grid place-items-center shrink-0 w-[40px] h-[40px] bg-[conic-gradient(var(--color-warning-500)_0%_70%,var(--surface-sunken)_70%_100%)]">
                  <div className="rounded-full grid place-items-center u-width-30px_height-30px_background-surface-raised">
                    <span className="text-[9.5px] font-bold u-color-color-warning-600">70%</span>
                  </div>
                </div>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Ridgeline Logistics</span>
                  <span className="badge-soft badge-warning !text-[9.5px] !py-0.5 mt-1 inline-block">Legal review</span>
                </span>
                <span className="font-semibold text-[13px] shrink-0">$142K</span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl u-background-surface-sunken">
                <div className="rounded-full grid place-items-center shrink-0 w-[40px] h-[40px] bg-[conic-gradient(var(--color-danger-500)_0%_58%,var(--surface-sunken)_58%_100%)]">
                  <div className="rounded-full grid place-items-center u-width-30px_height-30px_background-surface-raised">
                    <span className="text-[9.5px] font-bold u-color-color-danger-600">58%</span>
                  </div>
                </div>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Brightwave Analytics</span>
                  <span className="badge-soft badge-danger !text-[9.5px] !py-0.5 mt-1 inline-block">
                    Early discovery
                  </span>
                </span>
                <span className="font-semibold text-[13px] shrink-0">$97K</span>
              </li>
            </ul>
          </div>
          <div className="glass-panel rounded-2xl col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="grid place-items-center size-9 rounded-full shrink-0 u-background-color-primary-50_border-1-5px-dashed-color-primar">
                <i className="icon-cpu text-[16px] u-color-color-primary-600" />
              </span>
              <h2 className="font-display font-bold text-[15px]">Smart Recommendations</h2>
            </div>
            <div className="space-y-3">
              <div className="ai-callout rounded-xl p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="badge-soft badge-success">اثرگذاری بالا</span>
                  <i className="icon-target text-[13px] u-color-color-success-500" />
                </div>
                <p className="text-[12px] font-medium leading-snug">
                  Reps who follow up within 1 hour of a demo close <strong>2.4x</strong> more often — auto-schedule
                  follow-ups.
                </p>
              </div>
              <div className="ai-callout rounded-xl p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="badge-soft badge-warning">نیازمند اقدام</span>
                  <i className="icon-alert-triangle text-[13px] u-color-color-warning-500" />
                </div>
                <p className="text-[12px] font-medium leading-snug">
                  <strong>37 deals</strong> have sat in Negotiation for 14+ days — flag for manager review.
                </p>
              </div>
              <div className="ai-callout rounded-xl p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="badge-soft badge-info">فرصت</span>
                  <i className="icon-users text-[13px] u-color-color-info-500" />
                </div>
                <p className="text-[12px] font-medium leading-snug">
                  Enterprise accounts with <strong>2+ product lines</strong> renew at <strong>94%</strong> — bundle
                  SecureShield Pro into upcoming renewals.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Row 10: Win/Loss Reasons + Renewal Watchlist ============ */}
        <div className="grid grid-cols-12 gap-4">
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-9 rounded-full shrink-0 bg-[var(--color-success-50)] [border:1.5px_dashed_var(--color-success-300)]">
                  <i className="icon-crosshair text-[16px] u-color-color-success-600" />
                </span>
                <div>
                  <h2 className="font-display font-bold text-[15px]">Competitive Win/Loss Report</h2>
                  <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Top cited reasons, last 120 closed deals</p>
                </div>
              </div>
              <span className="badge-soft badge-info">146 decisions</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <p className="text-[10.5px] u-color-text-tertiary">نرخ موفقیت</p>
                <p className="font-display font-bold text-[18px] mt-0.5 u-color-color-success-600 counter-up">68%</p>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <p className="text-[10.5px] u-color-text-tertiary">vs. Top Rival</p>
                <p className="font-display font-bold text-[18px] mt-0.5 counter-up">54%</p>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <p className="text-[10.5px] u-color-text-tertiary">Avg. Win Size</p>
                <p className="font-display font-bold text-[18px] mt-0.5 counter-up">$68.4K</p>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <p className="text-[10.5px] u-color-text-tertiary">Avg. Loss Size</p>
                <p className="font-display font-bold text-[18px] mt-0.5 counter-up">$41.2K</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <p className="text-[11.5px] font-semibold mb-2.5 flex items-center gap-1.5 u-color-color-success-600">
                  <i className="icon-trophy text-[12px]" />
                  Top Reasons We Win
                </p>
                <ul className="space-y-4">
                  <li className="py-2">
                    <div className="flex items-center justify-between text-[12px] mb-1.5">
                      <span className="font-medium">Product breadth &amp; integrations</span>
                      <span className="u-color-text-tertiary">34%</span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                      <div className="h-full rounded-full u-width-100_background-color-success-500" />
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="flex items-center justify-between text-[12px] mb-1.5">
                      <span className="font-medium">Onboarding &amp; support quality</span>
                      <span className="u-color-text-tertiary">27%</span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                      <div className="h-full rounded-full w-[79%] bg-[var(--color-success-500)]" />
                    </div>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-[11.5px] font-semibold mb-2.5 flex items-center gap-1.5 u-color-color-danger-600">
                  <i className="icon-thumbs-down text-[12px]" />
                  Top Reasons We Lose
                </p>
                <ul className="space-y-4">
                  <li className="py-2">
                    <div className="flex items-center justify-between text-[12px] mb-1.5">
                      <span className="font-medium">Missing enterprise SSO/SCIM</span>
                      <span className="u-color-text-tertiary">29%</span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                      <div className="h-full rounded-full u-width-100_background-color-danger-500" />
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="flex items-center justify-between text-[12px] mb-1.5">
                      <span className="font-medium">Slower implementation timeline</span>
                      <span className="u-color-text-tertiary">24%</span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                      <div className="h-full rounded-full w-[83%] bg-[var(--color-danger-500)]" />
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* Upcoming Renewals */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-9 rounded-full shrink-0 bg-[var(--color-info-50)] [border:1.5px_dashed_var(--color-info-300)]">
                  <i className="icon-refresh-cw text-[16px] u-color-color-info-600" />
                </span>
                <h2 className="font-display font-bold text-[15px]">Upcoming Renewals</h2>
              </div>
              <span className="badge-soft badge-warning">
                <i className="icon-alert-circle text-[9px]" />2 at risk
              </span>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-05.jpg"
                  alt="Harbor Point Bank"
                  className="size-9 rounded-full shrink-0 object-cover"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Harbor Point Bank</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Renews Aug 3 · $412K ARR</span>
                </span>
                <span className="badge-soft badge-danger shrink-0">در معرض خطر</span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-18.jpg"
                  alt="Meridian Health Systems"
                  className="size-9 rounded-full shrink-0 object-cover"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Meridian Health Systems</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Renews Aug 9 · $286K ARR</span>
                </span>
                <span className="badge-soft badge-success shrink-0">طبق برنامه</span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-24.jpg"
                  alt="Falcon Aerospace"
                  className="size-9 rounded-full shrink-0 object-cover"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Falcon Aerospace</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Renews Aug 14 · $198K ARR</span>
                </span>
                <span className="badge-soft badge-success shrink-0">طبق برنامه</span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-27.jpg"
                  alt="Coastal Grid Energy"
                  className="size-9 rounded-full shrink-0 object-cover"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Coastal Grid Energy</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Renews Aug 22 · $154K ARR</span>
                </span>
                <span className="badge-soft badge-warning shrink-0">در معرض خطر</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
      <SalesAnalyticsModal deal={selectedDeal} onDealClose={() => setSelectedDeal(null)} />
    </>
  );
};

export default SalesAnalytics;
