import { useState } from "react";
import { Link } from "react-router-dom";
import Drawer from "../../../components/drawer/Drawer";
import Chart from "react-apexcharts";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  couponUsageOptions,
  couponUsageSeries,
  discountRoiOptions,
  discountRoiSeries,
  revenueImpactOptions,
  revenueImpactSeries,
  segmentDonutOptions,
  segmentDonutSeries,
} from "./charts/discountCouponReportCharts";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";

const DiscountCouponReport = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const palette = useChartPalette();

  return (
    <>
  <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
    {/* ============ Page Title Area ============ */}
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="font-display font-bold text-[21px]">
          Discount &amp; Coupon Report
        </h1>
        <p className="text-[12.5px] mt-1 u-color-text-tertiary">
          11 active campaigns · 18,420 redemptions · $397.4K revenue attributed
          to discounts this period
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Link to={all_routes.campaignAdd} className="btn btn-outline !text-[12.5px]">
          <i className="icon-plus text-[13px]" />
          New Campaign
        </Link>
        <a href="#" className="btn btn-primary !text-[12.5px]">
          <i className="icon-download text-[13px]" />
          خروجی گزارش
        </a>
      </div>
    </div>
    {/* ============ Premium Toolbar ============ */}
    <div className="surface-card p-3 sticky top-2 z-30">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative flex-1 min-w-[220px]">
          <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
          <input
            type="text"
            placeholder="Search coupon code, campaign, or customer…"
            className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
          />
        </div>
        <button
          type="button"
          className="btn btn-outline !text-[12.5px]"
          onClick={() => setFilterOpen(true)}
        >
          <i className="icon-sliders-horizontal text-[13px]" />
          فیلترها
          <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">
            4
          </span>
        </button>
        <button
          type="button"
          className="header-icon-btn"
          title="تمام‌صفحه"
          data-fullscreen-toggle=""
          aria-label="باز کردن"
        >
          <i className="icon-maximize text-[15px]" />
        </button>
        <div className="hs-dropdown [--placement:bottom-end] relative">
          <button
            type="button"
            className="hs-dropdown-toggle header-icon-btn"
            aria-haspopup="menu"
            aria-expanded="false"
            aria-label="گزینه‌های بیشتر"
          >
            <i className="icon-more-vertical text-[15px]" />
          </button>
          <div
            className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-56 surface-card !p-1.5 z-50"
            role="menu"
            aria-orientation="vertical"
          >
            <p className="px-2.5 pt-1 pb-1.5 text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
              Export Center
            </p>
            <a
              href="#"
              data-report-action=""
              data-title="Export as PDF"
              data-message="The current report has been queued for PDF export. You'll get a notification when it's ready to download."
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-file-text text-[13px]" />
              Export as PDF
            </a>
            <a
              href="#"
              data-report-action=""
              data-title="Export as Excel"
              data-message="The current report has been queued for Excel export. You'll get a notification when it's ready to download."
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-sheet text-[13px]" />
              Export as Excel
            </a>
            <a
              href="#"
              data-report-action=""
              data-title="Export as CSV"
              data-message="The current report has been queued for CSV export. You'll get a notification when it's ready to download."
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-file-down text-[13px]" />
              Export as CSV
            </a>
            <a
              href="#"
              data-print-page=""
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-printer text-[13px]" />
              چاپ
            </a>
            <div className="h-px my-1 u-background-border-subtle" />
            <a
              href="#"
              data-report-action=""
              data-title="زمان‌بندی گزارش"
              data-message="This report will now be generated and emailed to you automatically every Monday at 8:00 AM."
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-clock text-[13px]" />
              زمان‌بندی گزارش
            </a>
            <a
              href="#"
              data-report-action=""
              data-title="اشتراک گزارش"
              data-message="A shareable link has been copied to your clipboard. Anyone with the link and access can view this report."
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-share-2 text-[13px]" />
              اشتراک گزارش
            </a>
            <a
              href="#"
              data-report-action=""
              data-title="نشان‌کردن گزارش"
              data-message="This report has been added to your bookmarks for quick access from the sidebar."
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-bookmark text-[13px]" />
              نشان‌کردن گزارش
            </a>
            <a
              href="#"
              data-report-action=""
              data-title="چیدمان چاپ"
              data-message="Switched to a print-optimized layout. Charts and tables will now paginate cleanly when printed."
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-layout text-[13px]" />
              چیدمان چاپ
            </a>
            <a
              href="#"
              data-report-action=""
              data-title="تغییر نمایش جزئیات"
              data-message="Drill-down mode enabled. Click any chart segment or table row to explore its underlying records."
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-layers text-[13px]" />
              Drill Down Toggle
            </a>
            <div className="h-px my-1 u-background-border-subtle" />
            <a
              href="#"
              data-report-action=""
              data-title="تاریخچه نسخه‌ها"
              data-message="Showing the version history for this report. The latest version was published just now."
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-history text-[13px]" />
              تاریخچه نسخه‌ها
            </a>
            <a
              href="#"
              data-report-action=""
              data-title="تاریخچه گزارش"
              data-message="Showing the access and generation history for this report."
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
            >
              <i className="icon-eye text-[13px]" />
              تاریخچه گزارش
            </a>
          </div>
        </div>
      </div>
    </div>
    {/* ============ 0. Discount Health Score (radial ring widget) ============ */}
    <div className="surface-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display font-bold text-[15px]">
            Discount Program Health
          </h2>
          <p className="text-[12px] mt-0.5 u-color-text-tertiary">
            Composite score blending margin protection, redemption efficiency
            &amp; fraud exposure
          </p>
        </div>
        <span className="badge-soft badge-success !text-[11px]">
          <i className="icon-trending-up text-[11px] me-1" />
          +4.1 pts vs last period
        </span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 items-center">
        {/* Primary radial ring */}
        <div className="flex items-center justify-center">
          <div className="relative size-[168px] rounded-full grid place-items-center discount-health-ring">
            <div className="absolute inset-[10px] rounded-full grid place-items-center text-center u-background-surface-base">
              <div>
                <p className="font-display font-bold text-[30px] leading-none">
                  78
                </p>
                <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                  Health Score
                </p>
                <span className="badge-soft badge-success !text-[10px] mt-1.5 inline-block">
                  خوب
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* Score breakdown + secondary metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-lg p-3 u-background-surface-sunken">
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-[11.5px] font-semibold flex items-center gap-1.5">
                <i className="icon-wallet text-[12px] leading-none u-color-color-primary-600" />
                Margin Protection
              </p>
              <span className="text-[12px] font-bold font-display">86/100</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-border-subtle">
              <div className="h-full rounded-full w-[86%] bg-[var(--color-primary-600)]" />
            </div>
            <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">
              Avg. discount depth 19.4% of order value · within target band
            </p>
          </div>
          <div className="rounded-lg p-3 u-background-surface-sunken">
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-[11.5px] font-semibold flex items-center gap-1.5">
                <i className="icon-target text-[12px] leading-none u-color-color-success-500" />
                Redemption Efficiency
              </p>
              <span className="text-[12px] font-bold font-display">74/100</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-border-subtle">
              <div className="h-full rounded-full w-[74%] bg-[var(--color-success-500)]" />
            </div>
            <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">
              43.2% view-to-purchase conversion · -1.8pts vs benchmark
            </p>
          </div>
          <div className="rounded-lg p-3 u-background-surface-sunken">
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-[11.5px] font-semibold flex items-center gap-1.5">
                <i className="icon-shield-alert text-[12px] leading-none u-color-color-danger-500" />
                Fraud Exposure
              </p>
              <span className="text-[12px] font-bold font-display">61/100</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-border-subtle">
              <div className="h-full rounded-full w-[61%] bg-[var(--color-danger-500)]" />
            </div>
            <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">
              3 active alerts · $4.2K estimated at-risk revenue this period
            </p>
          </div>
          <div className="rounded-lg p-3 u-background-surface-sunken">
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-[11.5px] font-semibold flex items-center gap-1.5">
                <i className="icon-gauge text-[12px] leading-none text-[var(--color-info-500)]" />
                Velocity Health
              </p>
              <span className="text-[12px] font-bold font-display">90/100</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-border-subtle">
              <div className="h-full rounded-full w-[90%] bg-[var(--color-info-500)]" />
            </div>
            <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">
              Redemption pacing on track for 11 of 11 live campaigns
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 pt-4 border-t u-border-color-border-subtle">
        <div className="flex items-center gap-1.5">
          <i className="icon-percent text-[13px] leading-none u-color-text-tertiary" />
          <span className="text-[12px]">
            <span className="font-semibold">19.4%</span>{" "}
            <span className="u-color-text-tertiary">avg. discount depth</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <i className="icon-activity text-[13px] leading-none u-color-text-tertiary" />
          <span className="text-[12px]">
            <span className="font-semibold">$21.62</span>{" "}
            <span className="u-color-text-tertiary">
              avg. discount cost per order
            </span>
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <i className="icon-trending-down text-[13px] leading-none u-color-color-danger-500" />
          <span className="text-[12px]">
            <span className="font-semibold">2.1%</span>{" "}
            <span className="u-color-text-tertiary">
              margin erosion vs non-discounted orders
            </span>
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <i className="icon-users text-[13px] leading-none u-color-text-tertiary" />
          <span className="text-[12px]">
            <span className="font-semibold">46%</span>{" "}
            <span className="u-color-text-tertiary">
              redemptions from returning customers
            </span>
          </span>
        </div>
      </div>
    </div>
    {/* ============ 1. Active Campaigns (visual anchor) ============ */}
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-display font-bold text-[15px]">Active Campaigns</h2>
        <span className="text-[12px] u-color-text-tertiary">
          11 running · sorted by usage
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="surface-card is-interactive p-4 animate-rise-in">
          <div className="flex items-center justify-between mb-2.5">
            <span className="icon-chip is-primary size-9">
              <i className="icon-badge-percent text-[16px]" />
            </span>
            <span className="badge-soft badge-success">زنده</span>
          </div>
          <p className="font-display font-bold text-[14px]">Summer Blowout</p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="font-mono text-[11px] px-1.5 py-0.5 rounded u-background-surface-sunken_border-1px-solid-border-subtle">
              SAVE20
            </span>
            <span className="text-[12px] font-semibold u-color-color-primary-600">
              20% off
            </span>
          </div>
          <div className="mt-3">
            <div className="flex items-center justify-between text-[11px] mb-1 u-color-text-tertiary">
              <span>4,210 / 5,000 used</span>
              <span>84%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-width-84_background-color-primary-600" />
            </div>
          </div>
          <p className="text-[11px] mt-2.5 u-color-text-tertiary">
            <i className="icon-clock text-[10px] me-1" />4 days remaining
          </p>
        </div>
        <div className="surface-card is-interactive p-4 animate-rise-in">
          <div className="flex items-center justify-between mb-2.5">
            <span className="icon-chip is-info size-9">
              <i className="icon-user-plus text-[16px]" />
            </span>
            <span className="badge-soft badge-success">زنده</span>
          </div>
          <p className="font-display font-bold text-[14px]">
            New Customer Welcome
          </p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="font-mono text-[11px] px-1.5 py-0.5 rounded u-background-surface-sunken_border-1px-solid-border-subtle">
              WELCOME10
            </span>
            <span className="text-[12px] font-semibold u-color-color-info-600-var-color-info-500">
              10% off
            </span>
          </div>
          <div className="mt-3">
            <div className="flex items-center justify-between text-[11px] mb-1 u-color-text-tertiary">
              <span>3,120 / 10,000 used</span>
              <span>31%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[31%] bg-[var(--color-info-500)]" />
            </div>
          </div>
          <p className="text-[11px] mt-2.5 u-color-text-tertiary">
            <i className="icon-clock text-[10px] me-1" />
            Evergreen · no expiry
          </p>
        </div>
        <div className="surface-card is-interactive p-4 animate-rise-in">
          <div className="flex items-center justify-between mb-2.5">
            <span className="icon-chip is-accent size-9">
              <i className="icon-zap text-[16px]" />
            </span>
            <span className="badge-soft badge-warning">Ending Soon</span>
          </div>
          <p className="font-display font-bold text-[14px]">
            Flash Weekend Sale
          </p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="font-mono text-[11px] px-1.5 py-0.5 rounded u-background-surface-sunken_border-1px-solid-border-subtle">
              FLASH25
            </span>
            <span className="text-[12px] font-semibold u-color-color-accent-600-var-color-accent-500">
              25% off
            </span>
          </div>
          <div className="mt-3">
            <div className="flex items-center justify-between text-[11px] mb-1 u-color-text-tertiary">
              <span>1,890 / 2,000 used</span>
              <span>95%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[95%] bg-[var(--color-accent-500)]" />
            </div>
          </div>
          <p className="text-[11px] mt-2.5 u-color-color-warning-600-var-color-warning-500">
            <i className="icon-alarm-clock text-[10px] me-1" />9 hours remaining
          </p>
        </div>
        <div className="surface-card is-interactive p-4 animate-rise-in">
          <div className="flex items-center justify-between mb-2.5">
            <span className="icon-chip is-success size-9">
              <i className="icon-crown text-[16px]" />
            </span>
            <span className="badge-soft badge-success">زنده</span>
          </div>
          <p className="font-display font-bold text-[14px]">
            VIP Loyalty Reward
          </p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="font-mono text-[11px] px-1.5 py-0.5 rounded u-background-surface-sunken_border-1px-solid-border-subtle">
              VIP15
            </span>
            <span className="text-[12px] font-semibold u-color-color-success-600-var-color-success-500">
              15% off
            </span>
          </div>
          <div className="mt-3">
            <div className="flex items-center justify-between text-[11px] mb-1 u-color-text-tertiary">
              <span>860 / 1,500 used</span>
              <span>57%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[57%] bg-[var(--color-success-500)]" />
            </div>
          </div>
          <p className="text-[11px] mt-2.5 u-color-text-tertiary">
            <i className="icon-clock text-[10px] me-1" />
            18 days remaining
          </p>
        </div>
        <div className="surface-card is-interactive p-4 animate-rise-in">
          <div className="flex items-center justify-between mb-2.5">
            <span className="icon-chip is-neutral size-9">
              <i className="icon-package-2 text-[16px]" />
            </span>
            <span className="badge-soft badge-success">زنده</span>
          </div>
          <p className="font-display font-bold text-[14px]">Bundle Saver</p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="font-mono text-[11px] px-1.5 py-0.5 rounded u-background-surface-sunken_border-1px-solid-border-subtle">
              BUNDLE5
            </span>
            <span className="text-[12px] font-semibold">$5 off</span>
          </div>
          <div className="mt-3">
            <div className="flex items-center justify-between text-[11px] mb-1 u-color-text-tertiary">
              <span>2,240 / 4,000 used</span>
              <span>56%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[56%] bg-[var(--color-neutral-400)]" />
            </div>
          </div>
          <p className="text-[11px] mt-2.5 u-color-text-tertiary">
            <i className="icon-clock text-[10px] me-1" />
            11 days remaining
          </p>
        </div>
        <div className="surface-card is-interactive p-4 animate-rise-in">
          <div className="flex items-center justify-between mb-2.5">
            <span className="icon-chip is-primary size-9">
              <i className="icon-truck text-[16px]" />
            </span>
            <span className="badge-soft badge-success">زنده</span>
          </div>
          <p className="font-display font-bold text-[14px]">
            Free Shipping Week
          </p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="font-mono text-[11px] px-1.5 py-0.5 rounded u-background-surface-sunken_border-1px-solid-border-subtle">
              SHIPFREE
            </span>
            <span className="text-[12px] font-semibold u-color-color-primary-600">
              Free shipping
            </span>
          </div>
          <div className="mt-3">
            <div className="flex items-center justify-between text-[11px] mb-1 u-color-text-tertiary">
              <span>1,410 / 3,000 used</span>
              <span>47%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[47%] bg-[var(--color-primary-600)]" />
            </div>
          </div>
          <p className="text-[11px] mt-2.5 u-color-text-tertiary">
            <i className="icon-clock text-[10px] me-1" />6 days remaining
          </p>
        </div>
        <div className="surface-card is-interactive p-4 animate-rise-in">
          <div className="flex items-center justify-between mb-2.5">
            <span className="icon-chip is-info size-9">
              <i className="icon-gift text-[16px]" />
            </span>
            <span className="badge-soft badge-warning">Ending Soon</span>
          </div>
          <p className="font-display font-bold text-[14px]">Referral Bonus</p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="font-mono text-[11px] px-1.5 py-0.5 rounded u-background-surface-sunken_border-1px-solid-border-subtle">
              REFER15
            </span>
            <span className="text-[12px] font-semibold u-color-color-info-600-var-color-info-500">
              15% off
            </span>
          </div>
          <div className="mt-3">
            <div className="flex items-center justify-between text-[11px] mb-1 u-color-text-tertiary">
              <span>640 / 800 used</span>
              <span>80%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[80%] bg-[var(--color-info-500)]" />
            </div>
          </div>
          <p className="text-[11px] mt-2.5 u-color-color-warning-600-var-color-warning-500">
            <i className="icon-alarm-clock text-[10px] me-1" />2 days remaining
          </p>
        </div>
        <div className="surface-card is-interactive p-4 animate-rise-in flex flex-col items-center justify-center text-center border-dashed [border:1.5px_dashed_var(--border-subtle)]">
          <span className="grid place-items-center size-9 rounded-lg mb-2.5 u-background-surface-sunken">
            <i className="icon-plus text-[16px] u-color-text-tertiary" />
          </span>
          <p className="text-[12.5px] font-semibold">View all 11 campaigns</p>
          <p className="text-[11px] mt-0.5 u-color-text-tertiary">
            Including 3 scheduled
          </p>
        </div>
      </div>
    </div>
    {/* ============ 2. Coupon Usage + 6. Customer Segments ============ */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="surface-card p-4 lg:col-span-2">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-display font-bold text-[14.5px]">
            Coupon Usage by Week
          </h3>
          <span className="badge-soft badge-neutral !text-[11px]">
            Last 7 weeks
          </span>
        </div>
        <Chart
          options={couponUsageOptions(palette)}
          series={couponUsageSeries}
          type="bar"
          height={300}
        />
      </div>
      <div className="surface-card p-4">
        <h3 className="font-display font-bold text-[14.5px] mb-1">
          بخش‌بندی مشتریان
        </h3>
        <p className="text-[11.5px] mb-2 u-color-text-tertiary">
          Who's redeeming discounts
        </p>
        <Chart
          options={segmentDonutOptions(palette)}
          series={segmentDonutSeries}
          type="donut"
          height={220}
        />
      </div>
    </div>
    {/* ============ 3. Redemption Funnel ============ */}
    <div className="surface-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-bold text-[15px]">
          Redemption Funnel
        </h2>
        <span className="text-[12px] u-color-text-tertiary">
          Coupon field → checkout conversion
        </span>
      </div>
      <div className="space-y-2.5">
        <div className="flex items-center gap-3">
          <div className="w-[100%] rounded-lg py-3 px-4 flex items-center justify-between bg-[color-mix(in_srgb,var(--color-primary-600)_90%,transparent)] text-white">
            <span className="text-[12.5px] font-semibold flex items-center gap-2">
              <i className="icon-eye text-[13px]" />
              Viewed Coupon Field
            </span>
            <span className="text-[13px] font-bold">42,600</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-[82%] rounded-lg py-3 px-4 flex items-center justify-between bg-[color-mix(in_srgb,var(--color-primary-600)_74%,transparent)] text-white">
            <span className="text-[12.5px] font-semibold flex items-center gap-2">
              <i className="icon-shopping-cart text-[13px]" />
              Added to Cart
            </span>
            <span className="text-[13px] font-bold">34,930</span>
          </div>
          <span className="badge-soft badge-danger !text-[10.5px] shrink-0">
            -18% drop
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-[63%] rounded-lg py-3 px-4 flex items-center justify-between bg-[color-mix(in_srgb,var(--color-primary-600)_58%,transparent)] text-white">
            <span className="text-[12.5px] font-semibold flex items-center gap-2">
              <i className="icon-ticket text-[13px]" />
              Applied Coupon
            </span>
            <span className="text-[13px] font-bold">26,838</span>
          </div>
          <span className="badge-soft badge-warning !text-[10.5px] shrink-0">
            -23% drop
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-[43%] rounded-lg py-3 px-4 flex items-center justify-between bg-[color-mix(in_srgb,var(--color-success-500)_88%,transparent)] text-white">
            <span className="text-[12.5px] font-semibold flex items-center gap-2">
              <i className="icon-check-circle-2 text-[13px]" />
              Purchased
            </span>
            <span className="text-[13px] font-bold">18,420</span>
          </div>
          <span className="badge-soft badge-warning !text-[10.5px] shrink-0">
            -31% drop
          </span>
        </div>
      </div>
      <p className="text-[11.5px] mt-3.5 u-color-text-tertiary">
        Overall funnel conversion:{" "}
        <span className="font-semibold u-color-text-primary">43.2%</span> from
        view to purchase · biggest leak is applied → purchased (payment/shipping
        cost objections).
      </p>
    </div>
    {/* ============ 4. Discount ROI ============ */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="surface-card p-4 lg:col-span-2">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-display font-bold text-[14.5px]">
            Discount ROI — Revenue vs Cost
          </h3>
        </div>
        <Chart
          options={discountRoiOptions(palette)}
          series={discountRoiSeries}
          type="bar"
          height={280}
        />
      </div>
      <div className="space-y-3">
        <div className="surface-card p-3.5 flex items-center justify-between">
          <div>
            <p className="text-[12px] font-semibold">SAVE20</p>
            <p className="text-[10.5px] u-color-text-tertiary">
              $128K rev / $26K cost
            </p>
          </div>
          <span className="badge-soft badge-success !text-[12px] font-bold">
            492% ROI
          </span>
        </div>
        <div className="surface-card p-3.5 flex items-center justify-between">
          <div>
            <p className="text-[12px] font-semibold">WELCOME10</p>
            <p className="text-[10.5px] u-color-text-tertiary">
              $96K rev / $19K cost
            </p>
          </div>
          <span className="badge-soft badge-success !text-[12px] font-bold">
            405% ROI
          </span>
        </div>
        <div className="surface-card p-3.5 flex items-center justify-between">
          <div>
            <p className="text-[12px] font-semibold">FLASH25</p>
            <p className="text-[10.5px] u-color-text-tertiary">
              $74K rev / $22K cost
            </p>
          </div>
          <span className="badge-soft badge-warning !text-[12px] font-bold">
            236% ROI
          </span>
        </div>
      </div>
    </div>
    {/* ============ 7. Promotion Timeline (Gantt) + 8. Fraud Detection ============ */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="surface-card p-4 lg:col-span-2">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-bold text-[14.5px]">
            Promotion Timeline
          </h3>
          <span className="text-[11px] u-color-text-tertiary">
            Jul 1 – Aug 10, 2026
          </span>
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-[110px_1fr] items-center gap-2.5">
            <span className="text-[11.5px] font-medium truncate">
              Summer Blowout
            </span>
            <div className="relative h-6 rounded-full u-background-surface-sunken">
              <div className="absolute inset-y-0 rounded-full flex items-center px-2 left-[0%] w-[24%] bg-[var(--color-primary-600)]">
                <span className="text-[9.5px] font-semibold text-white truncate">
                  Jul 1 – Jul 24
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-[110px_1fr] items-center gap-2.5">
            <span className="text-[11.5px] font-medium truncate">
              Welcome10
            </span>
            <div className="relative h-6 rounded-full u-background-surface-sunken">
              <div className="absolute inset-y-0 rounded-full flex items-center px-2 left-[0%] w-[100%] bg-[var(--color-info-500)]">
                <span className="text-[9.5px] font-semibold text-white truncate">
                  Evergreen
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-[110px_1fr] items-center gap-2.5">
            <span className="text-[11.5px] font-medium truncate">
              Flash Weekend
            </span>
            <div className="relative h-6 rounded-full u-background-surface-sunken">
              <div className="absolute inset-y-0 rounded-full flex items-center px-2 left-[18%] w-[6%] bg-[var(--color-accent-500)]">
                <span className="text-[9.5px] font-semibold text-white truncate" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-[110px_1fr] items-center gap-2.5">
            <span className="text-[11.5px] font-medium truncate">
              VIP Loyalty
            </span>
            <div className="relative h-6 rounded-full u-background-surface-sunken">
              <div className="absolute inset-y-0 rounded-full flex items-center px-2 left-[10%] w-[45%] bg-[var(--color-success-500)]">
                <span className="text-[9.5px] font-semibold text-white truncate">
                  Jul 4 – Jul 27
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-[110px_1fr] items-center gap-2.5">
            <span className="text-[11.5px] font-medium truncate">
              Bundle Saver
            </span>
            <div className="relative h-6 rounded-full u-background-surface-sunken">
              <div className="absolute inset-y-0 rounded-full flex items-center px-2 left-[22%] w-[30%] bg-[var(--color-neutral-400)]">
                <span className="text-[9.5px] font-semibold text-white truncate">
                  Jul 7 – Jul 22
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-[110px_1fr] items-center gap-2.5">
            <span className="text-[11.5px] font-medium truncate">
              Referral Bonus
            </span>
            <div className="relative h-6 rounded-full u-background-surface-sunken">
              <div className="absolute inset-y-0 rounded-full flex items-center px-2 left-[30%] w-[20%] bg-[var(--color-warning-500)]">
                <span className="text-[9.5px] font-semibold text-white truncate">
                  Jul 12 – Jul 22
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="surface-card p-4">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-display font-bold text-[14.5px]">
            Fraud Detection
          </h3>
          <span className="badge-soft badge-danger !text-[10.5px]">
            3 alerts
          </span>
        </div>
        <div className="space-y-2.5 mt-2.5">
          <div className="rounded-lg p-3 fraud-alert-card-danger">
            <div className="flex items-start justify-between gap-2">
              <p className="text-[12px] font-semibold flex items-center gap-1.5">
                <i className="icon-shield-alert text-[13px] u-color-color-danger-500" />
                WELCOME10
              </p>
              <span className="badge-soft badge-danger !text-[10px]">
                ریسک بالا
              </span>
            </div>
            <p className="text-[11px] mt-1 u-color-text-tertiary">
              Used 40 times from same IP range (single-use code intended per
              account).
            </p>
            <button
              type="button"
              className="btn btn-outline !text-[11px] !py-1 mt-2"
            >
              Investigate
            </button>
          </div>
          <div className="rounded-lg p-3 u-background-color-mix-in-srgb-color-warning-500-8-surface-rai">
            <div className="flex items-start justify-between gap-2">
              <p className="text-[12px] font-semibold flex items-center gap-1.5">
                <i className="icon-shield-alert text-[13px] u-color-color-warning-500" />
                REFER15
              </p>
              <span className="badge-soft badge-warning !text-[10px]">
                Medium Risk
              </span>
            </div>
            <p className="text-[11px] mt-1 u-color-text-tertiary">
              17 referral signups traced to disposable email domains.
            </p>
            <button
              type="button"
              className="btn btn-outline !text-[11px] !py-1 mt-2"
            >
              Investigate
            </button>
          </div>
          <div className="rounded-lg p-3 u-background-color-mix-in-srgb-color-warning-500-8-surface-rai">
            <div className="flex items-start justify-between gap-2">
              <p className="text-[12px] font-semibold flex items-center gap-1.5">
                <i className="icon-shield-alert text-[13px] u-color-color-warning-500" />
                FLASH25
              </p>
              <span className="badge-soft badge-warning !text-[10px]">
                Medium Risk
              </span>
            </div>
            <p className="text-[11px] mt-1 u-color-text-tertiary">
              Abnormal velocity: 210 redemptions in an 8-minute window.
            </p>
            <button
              type="button"
              className="btn btn-outline !text-[11px] !py-1 mt-2"
            >
              Investigate
            </button>
          </div>
        </div>
      </div>
    </div>
    {/* ============ 9. Revenue Impact ============ */}
    <div className="surface-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
        <div>
          <h3 className="font-display font-bold text-[14.5px]">
            Revenue Impact — Discount-Attributed vs Organic
          </h3>
          <p className="text-[11.5px] u-color-text-tertiary">
            Cumulative, current period
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-end">
            <p className="text-[18px] font-display font-bold leading-none">
              $356K
            </p>
            <p className="text-[10.5px] u-color-text-tertiary">
              Incremental Revenue
            </p>
          </div>
          <div className="text-end">
            <p className="text-[18px] font-display font-bold leading-none">
              40.9%
            </p>
            <p className="text-[10.5px] u-color-text-tertiary">
              Share of Total Revenue
            </p>
          </div>
        </div>
      </div>
      <Chart
        options={revenueImpactOptions(palette)}
        series={revenueImpactSeries}
        type="area"
        height={260}
      />
    </div>
    {/* ============ 5. Expired Coupons ============ */}
    <div className="surface-card !p-0 overflow-hidden">
      <div className="flex items-center justify-between p-4 pb-2">
        <h3 className="font-display font-bold text-[14.5px]">
          Expired Coupons
        </h3>
        <span className="text-[11.5px] u-color-text-tertiary">
          Final usage snapshot
        </span>
      </div>
      <div className="overflow-x-auto scroll-thin opacity-70">
        <table className="data-table w-full min-w-[860px]">
          <thead>
            <tr>
              <th scope="col">Code</th>
              <th scope="col">Campaign</th>
              <th scope="col">Discount</th>
              <th scope="col">Final Usage</th>
              <th scope="col">درآمد</th>
              <th scope="col">منقضی‌شده</th>
              <th scope="col">وضعیت</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <span className="font-mono text-[11.5px] u-color-text-tertiary">
                  SPRING15
                </span>
              </td>
              <td className="u-color-text-tertiary">Spring Refresh</td>
              <td className="u-color-text-tertiary">15% off</td>
              <td className="u-color-text-tertiary">3,840 / 4,000</td>
              <td className="u-color-text-tertiary">$61.2K</td>
              <td className="u-color-text-tertiary">Jun 30, 2026</td>
              <td>
                <span className="badge-soft badge-neutral">منقضی‌شده</span>
              </td>
            </tr>
            <tr>
              <td>
                <span className="font-mono text-[11.5px] u-color-text-tertiary">
                  MAY10
                </span>
              </td>
              <td className="u-color-text-tertiary">May Mid-Month Sale</td>
              <td className="u-color-text-tertiary">10% off</td>
              <td className="u-color-text-tertiary">2,210 / 2,500</td>
              <td className="u-color-text-tertiary">$34.8K</td>
              <td className="u-color-text-tertiary">May 31, 2026</td>
              <td>
                <span className="badge-soft badge-neutral">منقضی‌شده</span>
              </td>
            </tr>
            <tr>
              <td>
                <span className="font-mono text-[11.5px] u-color-text-tertiary">
                  EASTER20
                </span>
              </td>
              <td className="u-color-text-tertiary">Easter Weekend</td>
              <td className="u-color-text-tertiary">20% off</td>
              <td className="u-color-text-tertiary">980 / 1,000</td>
              <td className="u-color-text-tertiary">$18.4K</td>
              <td className="u-color-text-tertiary">Apr 21, 2026</td>
              <td>
                <span className="badge-soft badge-neutral">منقضی‌شده</span>
              </td>
            </tr>
            <tr>
              <td>
                <span className="font-mono text-[11.5px] u-color-text-tertiary">
                  CLEAR30
                </span>
              </td>
              <td className="u-color-text-tertiary">Clearance Blitz</td>
              <td className="u-color-text-tertiary">30% off</td>
              <td className="u-color-text-tertiary">1,560 / 1,600</td>
              <td className="u-color-text-tertiary">$22.9K</td>
              <td className="u-color-text-tertiary">Mar 15, 2026</td>
              <td>
                <span className="badge-soft badge-neutral">منقضی‌شده</span>
              </td>
            </tr>
            <tr>
              <td>
                <span className="font-mono text-[11.5px] u-color-text-tertiary">
                  WINTER25
                </span>
              </td>
              <td className="u-color-text-tertiary">Winter Warmup</td>
              <td className="u-color-text-tertiary">25% off</td>
              <td className="u-color-text-tertiary">2,940 / 3,000</td>
              <td className="u-color-text-tertiary">$48.6K</td>
              <td className="u-color-text-tertiary">Feb 14, 2026</td>
              <td>
                <span className="badge-soft badge-neutral">منقضی‌شده</span>
              </td>
            </tr>
            <tr>
              <td>
                <span className="font-mono text-[11.5px] u-color-text-tertiary">
                  NEWYEAR10
                </span>
              </td>
              <td className="u-color-text-tertiary">New Year Kickoff</td>
              <td className="u-color-text-tertiary">10% off</td>
              <td className="u-color-text-tertiary">4,120 / 5,000</td>
              <td className="u-color-text-tertiary">$59.4K</td>
              <td className="u-color-text-tertiary">Jan 07, 2026</td>
              <td>
                <span className="badge-soft badge-neutral">منقضی‌شده</span>
              </td>
            </tr>
            <tr>
              <td>
                <span className="font-mono text-[11.5px] u-color-text-tertiary">
                  HOLIDAY35
                </span>
              </td>
              <td className="u-color-text-tertiary">Holiday Mega Sale</td>
              <td className="u-color-text-tertiary">35% off</td>
              <td className="u-color-text-tertiary">6,780 / 7,000</td>
              <td className="u-color-text-tertiary">$102.3K</td>
              <td className="u-color-text-tertiary">Dec 26, 2025</td>
              <td>
                <span className="badge-soft badge-neutral">منقضی‌شده</span>
              </td>
            </tr>
            <tr>
              <td>
                <span className="font-mono text-[11.5px] u-color-text-tertiary">
                  BLACKFRI40
                </span>
              </td>
              <td className="u-color-text-tertiary">Black Friday Blowout</td>
              <td className="u-color-text-tertiary">40% off</td>
              <td className="u-color-text-tertiary">8,910 / 9,000</td>
              <td className="u-color-text-tertiary">$146.7K</td>
              <td className="u-color-text-tertiary">Nov 29, 2025</td>
              <td>
                <span className="badge-soft badge-neutral">منقضی‌شده</span>
              </td>
            </tr>
            <tr>
              <td>
                <span className="font-mono text-[11.5px] u-color-text-tertiary">
                  FALL15
                </span>
              </td>
              <td className="u-color-text-tertiary">Fall Essentials</td>
              <td className="u-color-text-tertiary">15% off</td>
              <td className="u-color-text-tertiary">1,730 / 2,000</td>
              <td className="u-color-text-tertiary">$27.1K</td>
              <td className="u-color-text-tertiary">Oct 18, 2025</td>
              <td>
                <span className="badge-soft badge-neutral">منقضی‌شده</span>
              </td>
            </tr>
            <tr>
              <td>
                <span className="font-mono text-[11.5px] u-color-text-tertiary">
                  BACKTOSCHOOL20
                </span>
              </td>
              <td className="u-color-text-tertiary">Back to School</td>
              <td className="u-color-text-tertiary">20% off</td>
              <td className="u-color-text-tertiary">2,650 / 3,000</td>
              <td className="u-color-text-tertiary">$39.8K</td>
              <td className="u-color-text-tertiary">Sep 05, 2025</td>
              <td>
                <span className="badge-soft badge-neutral">منقضی‌شده</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="p-3.5 border-t u-border-color-border-subtle">
        <a
          href="#"
          className="text-[12px] font-semibold u-color-color-primary-600"
        >
          View all 26 expired coupons →
        </a>
      </div>
    </div>
  </main>
  {/* ============ Filter Drawer (Offcanvas) ============ */}
  <Drawer
    open={filterOpen}
    onClose={() => setFilterOpen(false)}
    className="flex flex-col u-background-surface-base"
    aria-label="فیلترهای پیشرفته"
  >
    <div className="flex items-center justify-between p-4 border-b u-border-color-border-subtle">
      <h2 className="font-display font-bold text-[15px]">فیلترهای پیشرفته</h2>
      <button
        type="button"
        className="header-icon-btn"
        onClick={() => setFilterOpen(false)}
        aria-label="بستن"
      >
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div className="flex-1 overflow-y-auto scroll-thin p-4 space-y-5">
      <div>
        <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
          Group By
        </p>
        <Select
          inputId="salesecommerce_discountCouponReport_1"
          options={[
            { value: "Campaign", label: "Campaign" },
            { value: "Coupon Code", label: "Coupon Code" },
            { value: "Customer Segment", label: "Customer Segment" },
            { value: "Week", label: "Week" },
            { value: "Status", label: "Status" },
          ]}
          defaultValue="Campaign"
        />
      </div>
      <div>
        <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
          وضعیت
        </p>
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-[12.5px]">
            <input
              type="checkbox"
              defaultChecked
              className="size-4 rounded u-accent-color-color-primary-600"
            />
            فعال
          </label>
          <label className="flex items-center gap-2 text-[12.5px]">
            <input
              type="checkbox"
              className="size-4 rounded u-accent-color-color-primary-600"
            />
            زمان‌بندی‌شده
          </label>
          <label className="flex items-center gap-2 text-[12.5px]">
            <input
              type="checkbox"
              defaultChecked
              className="size-4 rounded u-accent-color-color-primary-600"
            />
            Ending Soon
          </label>
          <label className="flex items-center gap-2 text-[12.5px]">
            <input
              type="checkbox"
              className="size-4 rounded u-accent-color-color-primary-600"
            />
            منقضی‌شده
          </label>
        </div>
      </div>
      <div>
        <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
          Saved Views
        </p>
        <div className="flex flex-wrap gap-1.5">
          <span className="badge-soft badge-primary !text-[11px]">
            My Q3 View
          </span>
          <span className="badge-soft badge-neutral !text-[11px]">پیش‌فرض</span>
          <span className="badge-soft badge-neutral !text-[11px]">
            High Risk Only
          </span>
          <button
            type="button"
            className="badge-soft badge-neutral !text-[11px]"
            data-save-current-view=""
          >
            <i className="icon-plus text-[9px]" />
            Save current as new view
          </button>
        </div>
      </div>
      <div>
        <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
          Pivot View
        </p>
        <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
          <span className="text-[12px]">Enable pivot table layout</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" />
            <span className="block w-9 h-5 rounded-full peer-checked:bg-[var(--color-primary-600)] transition-colors u-background-border-subtle" />
            <span className="block absolute left-0.5 top-0.5 size-4 rounded-full bg-white transition-transform peer-checked:translate-x-4" />
          </label>
        </div>
      </div>
    </div>
    <div className="flex items-center gap-2 p-4 border-t u-border-color-border-subtle">
      <button type="button" className="btn btn-outline !text-[12.5px] flex-1">
        <i className="icon-rotate-ccw text-[13px]" />
        بازنشانی
      </button>
      <button
        type="button"
        className="btn btn-primary !text-[12.5px] flex-1"
        onClick={() => setFilterOpen(false)}
      >
        Apply Filters
      </button>
    </div>
    </Drawer>

</>

  );
};

export default DiscountCouponReport;
