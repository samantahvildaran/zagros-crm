import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import Select from "../../../components/select/Select";
import Drawer from "../../../components/drawer/Drawer";
import Chart from "react-apexcharts";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  browserBarOptions,
  browserBarSeries,
  deviceDonutOptions,
  deviceDonutSeries,
  lostRevenueOptions,
  lostRevenueSeries,
  recoveryTrendOptions,
  recoveryTrendSeries,
} from "./charts/cartAbandonmentReportCharts";

const CartAbandonmentReport = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [infoTab, setInfoTab] = useState("summary");
  const palette = useChartPalette();

  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title Area ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">
              Cart Abandonment Report
            </h1>
            <p className="text-[12.5px] mt-1 text-tertiary">
              18,420 abandoned carts · $612.4K lost revenue · Jul 1–20, 2026
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]">
              <i className="icon-mail text-[13px]" />
              Launch Recovery Campaign
            </button>
            <a href="#" className="btn btn-primary !text-[12.5px]">
              <i className="icon-file-down text-[13px]" />
              خروجی گزارش
            </a>
          </div>
        </div>
        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3 sticky top-2 z-30">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[220px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] text-tertiary" />
              <input
                type="text"
                placeholder="Search sessions, pages, or SKUs…"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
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
            <div className="hs-dropdown [--placement:bottom-end] relative ms-auto">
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
                className="hidden mt-1 w-56 surface-card !p-1.5 z-50 hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration"
                role="menu"
                aria-orientation="vertical"
              >
                <p className="px-2.5 pt-1 pb-1.5 text-[10.5px] font-semibold uppercase tracking-wide text-tertiary">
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
                  <i className="icon-file-spreadsheet text-[13px]" />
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
                <div className="h-px my-1 bg-border-subtle" />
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
                  <i className="icon-layout-template text-[13px]" />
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
        {/* ============ Recovery Goal Milestone Progress ============ */}
        <div className="surface-card p-5">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <span className="icon-chip is-success size-11 shrink-0">
                <i className="icon-target text-[18px] leading-none" />
              </span>
              <div>
                <h2 className="font-display font-bold text-[15px]">
                  Quarterly Recovery Rate Goal
                </h2>
                <p className="text-[11.5px] text-tertiary">
                  Target:{" "}
                  <span className="font-semibold text-secondary">35.0%</span>{" "}
                  recovery rate by Sep 30, 2026 · currently tracking{" "}
                  <span className="font-semibold text-success-600">
                    7.2 pts ahead
                  </span>{" "}
                  of benchmark
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-right">
              <div>
                <p className="text-[22px] font-display font-bold leading-tight">
                  28.6%
                </p>
                <p className="text-[10.5px] text-tertiary">Current rate</p>
              </div>
              <div className="w-px h-9 bg-border-subtle" />
              <div>
                <p className="text-[22px] font-display font-bold leading-tight text-success-600">
                  81.7%
                </p>
                <p className="text-[10.5px] text-tertiary">Of goal reached</p>
              </div>
            </div>
          </div>
          {/* Milestone progress bar */}
          <div className="relative pt-1 pb-1">
            <div className="relative h-2.5 rounded-full overflow-hidden bg-sunken">
              <div className="h-full rounded-full w-[81.7%] bg-[linear-gradient(90deg,var(--color-success-500),var(--color-success-600))]" />
            </div>
            {/* Dot markers at 25/50/75% */}
            <div className="absolute top-1/2 -translate-y-1/2 left-[25%]">
              <span className="block size-3 rounded-full border-2 bg-[var(--surface-base)] border-[var(--color-success-600)] [transform:translateX(-50%)]" />
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 left-[50%]">
              <span className="block size-3 rounded-full border-2 bg-[var(--surface-base)] border-[var(--color-success-600)] [transform:translateX(-50%)]" />
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 left-[75%]">
              <span className="block size-3 rounded-full border-2 bg-[var(--surface-base)] border-[var(--color-success-600)] [transform:translateX(-50%)]" />
            </div>
            {/* Current position flag */}
            <div className="absolute top-1/2 -translate-y-1/2 left-[81.7%]">
              <span className="grid place-items-center size-4 rounded-full shadow bg-[var(--color-success-600)] [transform:translateX(-50%)]">
                <i className="icon-flag text-[9px] leading-none text-[#fff]" />
              </span>
            </div>
          </div>
          {/* Percent-scale legend */}
          <div className="flex items-center justify-between mt-2 text-[10.5px] text-tertiary">
            <span>0%</span>
            <span>25%</span>
            <span>50%</span>
            <span>75%</span>
            <span>100%</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-color-subtle">
            <div>
              <p className="text-[11px] text-tertiary mb-0.5">
                Lost Revenue (period)
              </p>
              <p className="text-[16px] font-display font-bold">$612,412</p>
              <p className="text-[10.5px] mt-0.5">
                <span className="text-danger-600 font-semibold">6.8%</span> vs
                previous period
              </p>
            </div>
            <div>
              <p className="text-[11px] text-tertiary mb-0.5">
                Potential Recovery
              </p>
              <p className="text-[16px] font-display font-bold text-success-600">
                $175,150
              </p>
              <p className="text-[10.5px] mt-0.5 text-tertiary">
                28.6% of lost revenue
              </p>
            </div>
            <div>
              <p className="text-[11px] text-tertiary mb-0.5">
                Avg. Abandoned Cart Value
              </p>
              <p className="text-[16px] font-display font-bold">$33.24</p>
              <p className="text-[10.5px] mt-0.5">
                <span className="text-success-600 font-semibold">2.1%</span>{" "}
                higher than avg. order
              </p>
            </div>
            <div>
              <p className="text-[11px] text-tertiary mb-0.5">
                Days to Goal Deadline
              </p>
              <p className="text-[16px] font-display font-bold">61 days</p>
              <p className="text-[10.5px] mt-0.5 text-tertiary">Sep 30, 2026</p>
            </div>
          </div>
          <div className="mt-2">
            <Chart
              options={recoveryTrendOptions(palette)}
              series={recoveryTrendSeries}
              type="area"
              height={70}
            />
          </div>
          <div className="hidden">
            <Chart
              options={lostRevenueOptions(palette)}
              series={lostRevenueSeries}
              type="area"
              height={220}
            />
          </div>
        </div>
        {/* ============ Cart Value Tiers & Traffic Source Breakdown ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="surface-card p-4">
            <h3 className="font-display font-bold text-[14px] mb-1">
              Abandonment by Cart Value Tier
            </h3>
            <p className="text-[11.5px] mb-3 text-tertiary">
              Higher-value carts abandon less often but cost more when lost
            </p>
            <div className="divide-y divide-[var(--border-subtle)]">
              <div className="flex items-center justify-between py-2 text-[12.5px]">
                <span className="text-tertiary">$0 – $25</span>
                <span className="flex items-center gap-2">
                  <span className="font-semibold">41.8%</span>
                  <span className="badge-soft badge-neutral !text-[10px]">
                    7,704 carts
                  </span>
                </span>
              </div>
              <div className="flex items-center justify-between py-2 text-[12.5px]">
                <span className="text-tertiary">$25 – $75</span>
                <span className="flex items-center gap-2">
                  <span className="font-semibold">33.2%</span>
                  <span className="badge-soft badge-neutral !text-[10px]">
                    6,115 carts
                  </span>
                </span>
              </div>
              <div className="flex items-center justify-between py-2 text-[12.5px]">
                <span className="text-tertiary">$75 – $150</span>
                <span className="flex items-center gap-2">
                  <span className="font-semibold">17.4%</span>
                  <span className="badge-soft badge-warning !text-[10px]">
                    3,205 carts
                  </span>
                </span>
              </div>
              <div className="flex items-center justify-between py-2 text-[12.5px]">
                <span className="text-tertiary">$150+</span>
                <span className="flex items-center gap-2">
                  <span className="font-semibold">7.6%</span>
                  <span className="badge-soft badge-danger !text-[10px]">
                    1,396 carts · highest value at risk
                  </span>
                </span>
              </div>
            </div>
          </div>
          <div className="surface-card p-4">
            <h3 className="font-display font-bold text-[14px] mb-1">
              Abandonment by Traffic Source
            </h3>
            <p className="text-[11.5px] mb-3 text-tertiary">
              Where abandoning shoppers originated
            </p>
            <div className="divide-y divide-[var(--border-subtle)]">
              <div className="flex items-center justify-between py-2 text-[12.5px]">
                <span className="flex items-center gap-2">
                  <i className="icon-search text-[12px] text-tertiary" />
                  Organic Search
                </span>
                <span className="flex items-center gap-2">
                  <span className="font-semibold">36.1%</span>
                  <span className="text-[10.5px] text-tertiary">
                    6,650 carts
                  </span>
                </span>
              </div>
              <div className="flex items-center justify-between py-2 text-[12.5px]">
                <span className="flex items-center gap-2">
                  <i className="icon-megaphone text-[12px] text-tertiary" />
                  Paid Social
                </span>
                <span className="flex items-center gap-2">
                  <span className="font-semibold">24.7%</span>
                  <span className="text-[10.5px] text-tertiary">
                    4,550 carts
                  </span>
                </span>
              </div>
              <div className="flex items-center justify-between py-2 text-[12.5px]">
                <span className="flex items-center gap-2">
                  <i className="icon-mail text-[12px] text-tertiary" />
                  ایمیل
                </span>
                <span className="flex items-center gap-2">
                  <span className="font-semibold">15.9%</span>
                  <span className="text-[10.5px] text-tertiary">
                    2,929 carts
                  </span>
                </span>
              </div>
              <div className="flex items-center justify-between py-2 text-[12.5px]">
                <span className="flex items-center gap-2">
                  <i className="icon-link text-[12px] text-tertiary" />
                  Direct
                </span>
                <span className="flex items-center gap-2">
                  <span className="font-semibold">14.2%</span>
                  <span className="text-[10.5px] text-tertiary">
                    2,616 carts
                  </span>
                </span>
              </div>
              <div className="flex items-center justify-between py-2 text-[12.5px]">
                <span className="flex items-center gap-2">
                  <i className="icon-users text-[12px] text-tertiary" />
                  Referral
                </span>
                <span className="flex items-center gap-2">
                  <span className="font-semibold">9.1%</span>
                  <span className="text-[10.5px] text-tertiary">
                    1,675 carts
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Device / Browser ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="surface-card p-4">
            <h3 className="font-display font-bold text-[14px] mb-1">
              Abandonment by Device
            </h3>
            <p className="text-[11.5px] mb-2 text-tertiary">
              Share of abandoned sessions &amp; rate per device
            </p>
            <Chart
              options={deviceDonutOptions(palette)}
              series={deviceDonutSeries}
              type="donut"
              height={200}
            />
            <div className="grid grid-cols-3 gap-2 mt-2 text-center">
              <div>
                <p className="text-[13px] font-bold">68.2%</p>
                <p className="text-[10.5px] text-tertiary">موبایل</p>
              </div>
              <div>
                <p className="text-[13px] font-bold">54.1%</p>
                <p className="text-[10.5px] text-tertiary">Desktop</p>
              </div>
              <div>
                <p className="text-[13px] font-bold">61.7%</p>
                <p className="text-[10.5px] text-tertiary">Tablet</p>
              </div>
            </div>
          </div>
          <div className="surface-card p-4">
            <h3 className="font-display font-bold text-[14px] mb-1">
              Browser Comparison
            </h3>
            <p className="text-[11.5px] mb-2 text-tertiary">
              Abandonment rate by browser
            </p>
            <Chart
              options={browserBarOptions(palette)}
              series={browserBarSeries}
              type="bar"
              height={220}
            />
          </div>
        </div>
        {/* ============ AI Recommendations ============ */}
        <div className="surface-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="icon-chip is-primary size-8">
              <i className="icon-sparkles text-[14px]" />
            </span>
            <h3 className="font-display font-bold text-[15px]">
              AI Recommendations
            </h3>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="rounded-xl p-4 border-subtle">
              <div className="flex items-center justify-between mb-2">
                <span className="badge-soft badge-success">94% confidence</span>
                <i className="icon-truck text-[15px] text-tertiary" />
              </div>
              <p className="text-[12.5px] font-semibold leading-snug">
                Offer free shipping threshold reminder at checkout
              </p>
              <p className="text-[11.5px] mt-1 text-tertiary">
                Projected{" "}
                <span className="font-semibold text-success-600">+5.0%</span>{" "}
                recovery lift based on similar merchant cohorts.
              </p>
              <button
                type="button"
                className="btn btn-primary !text-[11.5px] !py-1.5 mt-3 w-full"
              >
                Apply Recommendation
              </button>
            </div>
            <div className="rounded-xl p-4 border-subtle">
              <div className="flex items-center justify-between mb-2">
                <span className="badge-soft badge-warning">81% confidence</span>
                <i className="icon-smartphone text-[15px] text-tertiary" />
              </div>
              <p className="text-[12.5px] font-semibold leading-snug">
                Simplify mobile checkout to 2 steps
              </p>
              <p className="text-[11.5px] mt-1 text-tertiary">
                Mobile abandonment is{" "}
                <span className="font-semibold text-danger-600">2.3x</span>{" "}
                higher than desktop — projected{" "}
                <span className="font-semibold text-success-600">+8.2%</span>{" "}
                recovery.
              </p>
              <button
                type="button"
                className="btn btn-primary !text-[11.5px] !py-1.5 mt-3 w-full"
              >
                Apply Recommendation
              </button>
            </div>
            <div className="rounded-xl p-4 border-subtle">
              <div className="flex items-center justify-between mb-2">
                <span className="badge-soft badge-info">76% confidence</span>
                <i className="icon-timer text-[15px] text-tertiary" />
              </div>
              <p className="text-[12.5px] font-semibold leading-snug">
                Send Email 3 discount 12 hours earlier
              </p>
              <p className="text-[11.5px] mt-1 text-tertiary">
                Engagement decay analysis suggests{" "}
                <span className="font-semibold text-success-600">+2.6%</span>{" "}
                recovery from earlier incentive.
              </p>
              <button
                type="button"
                className="btn btn-primary !text-[11.5px] !py-1.5 mt-3 w-full"
              >
                Apply Recommendation
              </button>
            </div>
          </div>
        </div>
      </main>
      {/* ============ Filter Drawer ============ */}
      <Drawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        className="flex flex-col bg-base"
        aria-label="فیلترهای پیشرفته"
      >
        <div className="flex items-center justify-between p-4 border-b border-color-subtle">
          <h2 className="font-display font-bold text-[15px]">
            فیلترهای پیشرفته
          </h2>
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
            <div className="flex items-center justify-between mb-2">
              <p className="text-[11.5px] font-semibold uppercase tracking-wide text-tertiary">
                Filter Builder
              </p>
              <div className="flex items-center rounded-full overflow-hidden border-subtle">
                <button
                  type="button"
                  className="px-2.5 py-1 text-[10.5px] font-semibold bg-primary-solid"
                >
                  AND
                </button>
                <button
                  type="button"
                  className="px-2.5 py-1 text-[10.5px] font-semibold"
                >
                  OR
                </button>
              </div>
            </div>
            <div className="space-y-2" id="filterConditions">
              <div className="grid grid-cols-[1.3fr_0.9fr_1fr] gap-1.5">
                <Select
                  inputId="salesecommerce_cartAbandonmentReport_1"
                  options={[
                    { value: "Device", label: "Device" },
                    { value: "Browser", label: "Browser" },
                    { value: "Cart Value", label: "Cart Value" },
                    { value: "Exit Page", label: "Exit Page" },
                  ]}
                  defaultValue="Device"
                />
                <Select
                  inputId="salesecommerce_cartAbandonmentReport_2"
                  options={[
                    { value: "equals", label: "equals" },
                    { value: "contains", label: "contains" },
                    { value: "&gt;", label: "&gt;" },
                    { value: "&lt;", label: "&lt;" },
                  ]}
                  defaultValue="equals"
                />
                <input
                  type="text"
                  placeholder="مقدار"
                  className="py-1.5 px-2 rounded-lg text-[11.5px] outline-none bg-sunken-bordered"
                />
              </div>
              <div className="grid grid-cols-[1.3fr_0.9fr_1fr] gap-1.5">
                <Select
                  inputId="salesecommerce_cartAbandonmentReport_3"
                  options={[
                    { value: "Cart Value", label: "Cart Value" },
                    { value: "Device", label: "Device" },
                    { value: "Browser", label: "Browser" },
                  ]}
                  defaultValue="Cart Value"
                />
                <Select
                  inputId="salesecommerce_cartAbandonmentReport_4"
                  options={[
                    { value: "&gt;", label: "&gt;" },
                    { value: "equals", label: "equals" },
                    { value: "&lt;", label: "&lt;" },
                  ]}
                  defaultValue="&gt;"
                />
                <AmountInput
                  placeholder="مقدار"
                  defaultValue="$150"
                  className="py-1.5 px-2 rounded-lg text-[11.5px] outline-none bg-sunken-bordered"
                />
              </div>
            </div>
            <button
              type="button"
              className="btn btn-ghost !text-[11.5px] !py-1.5 mt-2 w-full"
              data-add-filter-condition=""
            >
              <i className="icon-plus text-[12px]" />
              Add Condition
            </button>
          </div>
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 text-tertiary">
              Group By
            </p>
            <Select
              inputId="salesecommerce_cartAbandonmentReport_5"
              options={[
                { value: "Device Type", label: "Device Type" },
                { value: "Browser", label: "Browser" },
                { value: "Exit Page", label: "Exit Page" },
                { value: "Traffic Source", label: "Traffic Source" },
                { value: "Day", label: "Day" },
              ]}
              defaultValue="Device Type"
            />
          </div>
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 text-tertiary">
              Saved Views
            </p>
            <div className="flex flex-wrap gap-1.5">
              <span className="badge-soft badge-primary !text-[11px]">
                My Q3 View
              </span>
              <span className="badge-soft badge-neutral !text-[11px]">
                پیش‌فرض
              </span>
              <span className="badge-soft badge-neutral !text-[11px]">
                Mobile Only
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
            <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 text-tertiary">
              Pivot View
            </p>
            <label className="flex items-center justify-between text-[12.5px] rounded-lg p-2.5 bg-sunken">
              <span>Enable pivot table layout</span>
              <input
                type="checkbox"
                className="size-4 rounded accent-primary"
              />
            </label>
          </div>
        </div>
        <div className="flex items-center gap-2 p-4 border-t border-color-subtle">
          <button
            type="button"
            className="btn btn-outline !text-[12.5px] flex-1"
          >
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

      {/* ============ Info / Insights Drawer ============ */}
      <Drawer
        open={infoOpen}
        onClose={() => setInfoOpen(false)}
        className="flex flex-col bg-base"
        aria-label="Report Insights"
      >
        <div className="flex items-center justify-between p-4 border-b border-color-subtle">
          <h3 className="font-display font-bold text-[15px]">
            Report Insights
          </h3>
          <button
            type="button"
            className="header-icon-btn"
            onClick={() => setInfoOpen(false)}
            aria-label="بستن"
          >
            <i className="icon-x text-[16px]" />
          </button>
        </div>
        <div
          data-tabs=""
          className="flex flex-col flex-1 min-h-0"
          role="tablist"
        >
          <div className="flex items-center gap-1 px-3 pt-3 overflow-x-auto scroll-thin border-b border-color-subtle">
            <button
              type="button"
              className={`px-3 py-2 text-[12px] font-semibold rounded-t-lg${
                infoTab === "summary" ? " active" : ""
              }`}
              data-tab-trigger="summary"
              onClick={() => setInfoTab("summary")}
              data-hs-tab="#carAiSummary"
              role="tab"
            >
              خلاصه هوش مصنوعی
            </button>
            <button
              type="button"
              className={`px-3 py-2 text-[12px] font-semibold rounded-t-lg${
                infoTab === "notes" ? " active" : ""
              }`}
              data-tab-trigger="notes"
              onClick={() => setInfoTab("notes")}
              data-hs-tab="#carAiNotes"
              role="tab"
            >
              یادداشت‌ها
            </button>
            <button
              type="button"
              className={`px-3 py-2 text-[12px] font-semibold rounded-t-lg${
                infoTab === "attachments" ? " active" : ""
              }`}
              data-tab-trigger="attachments"
              onClick={() => setInfoTab("attachments")}
              data-hs-tab="#carAiAttachments"
              role="tab"
            >
              پیوست‌ها
            </button>
            <button
              type="button"
              className={`px-3 py-2 text-[12px] font-semibold rounded-t-lg${
                infoTab === "comments" ? " active" : ""
              }`}
              data-tab-trigger="comments"
              onClick={() => setInfoTab("comments")}
              data-hs-tab="#carAiComments"
              role="tab"
            >
              نظرات
            </button>
            <button
              type="button"
              className={`px-3 py-2 text-[12px] font-semibold rounded-t-lg${
                infoTab === "history" ? " active" : ""
              }`}
              data-tab-trigger="history"
              onClick={() => setInfoTab("history")}
              data-hs-tab="#carAiHistory"
              role="tab"
            >
              تاریخچه
            </button>
          </div>
          <div className="flex-1 overflow-y-auto scroll-thin p-4">
            <div
              data-tab-panel="summary"
              id="carAiSummary"
              role="tabpanel"
              hidden={infoTab !== "summary"}
              className="space-y-4"
            >
              <div className="rounded-xl p-3.5 bg-sunken">
                <p className="text-[12.5px] leading-relaxed">
                  Cart abandonment held at{" "}
                  <span className="font-semibold">72.4%</span> this period,
                  slightly above the 30-day average. The largest single drop-off
                  occurs between{" "}
                  <span className="font-semibold">Add to Cart</span> and{" "}
                  <span className="font-semibold">Checkout Started</span>,
                  accounting for roughly 60% of lost sessions at that stage.
                  Recovery campaigns are outperforming the industry benchmark by
                  7.2 points, recapturing an estimated $175K in otherwise-lost
                  revenue.
                </p>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5 rounded-lg p-3 border-subtle">
                  <span className="icon-chip is-danger size-8 shrink-0">
                    <i className="icon-smartphone text-[13px]" />
                  </span>
                  <p className="text-[12px] leading-snug">
                    Mobile checkout abandonment is{" "}
                    <span className="font-semibold">2.3x higher</span> than
                    desktop — largest optimization opportunity.
                  </p>
                </div>
                <div className="flex items-start gap-2.5 rounded-lg p-3 border-subtle">
                  <span className="icon-chip is-warning size-8 shrink-0">
                    <i className="icon-truck text-[13px]" />
                  </span>
                  <p className="text-[12px] leading-snug">
                    Shipping cost visibility on{" "}
                    <span className="font-semibold">/checkout/shipping</span>{" "}
                    correlates with a 33.7% exit rate, the highest of any page.
                  </p>
                </div>
                <div className="flex items-start gap-2.5 rounded-lg p-3 border-subtle">
                  <span className="icon-chip is-success size-8 shrink-0">
                    <i className="icon-mail-check text-[13px]" />
                  </span>
                  <p className="text-[12px] leading-snug">
                    Email 1 (1hr) drives{" "}
                    <span className="font-semibold">14.1%</span> recovery alone
                    — the highest-performing touchpoint in the sequence.
                  </p>
                </div>
                <div className="flex items-start gap-2.5 rounded-lg p-3 border-subtle">
                  <span className="icon-chip is-info size-8 shrink-0">
                    <i className="icon-safari text-[13px]" />
                  </span>
                  <p className="text-[12px] leading-snug">
                    Safari sessions abandon at a notably higher rate than
                    Chrome, worth a targeted UX audit.
                  </p>
                </div>
              </div>
            </div>
            <div
              data-tab-panel="notes"
              id="carAiNotes"
              role="tabpanel"
              hidden={infoTab !== "notes"}
              className="space-y-3"
            >
              <div className="rounded-lg p-3 border-subtle">
                <p className="text-[12px]">
                  Checked with UX team — mobile checkout redesign scoped for
                  Sprint 34.
                </p>
                <p className="text-[10.5px] mt-1 text-tertiary">
                  Priya S. · Jul 19, 2026
                </p>
              </div>
              <div className="rounded-lg p-3 border-subtle">
                <p className="text-[12px]">
                  Free shipping threshold test starts next Monday, tracking in
                  this report.
                </p>
                <p className="text-[10.5px] mt-1 text-tertiary">
                  Marcus T. · Jul 17, 2026
                </p>
              </div>
              <textarea
                rows={3}
                placeholder="Add a note…"
                className="w-full p-2.5 rounded-lg text-[12.5px] outline-none resize-none bg-sunken-bordered"
                defaultValue=""
              />
              <button
                type="button"
                className="btn btn-primary !text-[12px] w-full"
              >
                افزودن یادداشت
              </button>
            </div>
            <div
              data-tab-panel="attachments"
              id="carAiAttachments"
              role="tabpanel"
              hidden={infoTab !== "attachments"}
              className="space-y-3"
            >
              <div className="flex items-center gap-2.5 rounded-lg p-2.5 border-subtle">
                <span className="icon-chip is-danger size-9 shrink-0">
                  <i className="icon-file-text text-[14px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-medium truncate">
                    checkout-funnel-audit.pdf
                  </p>
                  <p className="text-[10.5px] text-tertiary">
                    2.1 MB · Jul 18, 2026
                  </p>
                </div>
                <button
                  type="button"
                  className="header-icon-btn !size-7"
                  aria-label="دانلود"
                >
                  <i className="icon-download text-[12px]" />
                </button>
              </div>
              <div className="flex items-center gap-2.5 rounded-lg p-2.5 border-subtle">
                <span className="icon-chip is-success size-9 shrink-0">
                  <i className="icon-file-spreadsheet text-[14px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-medium truncate">
                    recovery-campaign-results.xlsx
                  </p>
                  <p className="text-[10.5px] text-tertiary">
                    840 KB · Jul 16, 2026
                  </p>
                </div>
                <button
                  type="button"
                  className="header-icon-btn !size-7"
                  aria-label="دانلود"
                >
                  <i className="icon-download text-[12px]" />
                </button>
              </div>
              <button
                type="button"
                className="btn btn-outline !text-[12px] w-full"
              >
                <i className="icon-upload text-[13px]" />
                بارگذاری فایل
              </button>
            </div>
            <div
              data-tab-panel="comments"
              id="carAiComments"
              role="tabpanel"
              hidden={infoTab !== "comments"}
              className="space-y-4"
            >
              <div className="flex items-start gap-2.5">
                <span className="grid place-items-center size-8 rounded-full shrink-0 font-semibold text-[11px] bg-primary-soft">
                  JD
                </span>
                <div className="rounded-xl rounded-tl-none p-2.5 text-[12px] bg-sunken">
                  <p className="font-semibold text-[11.5px] mb-0.5">
                    Jordan D.
                  </p>
                  Can we get a breakdown of abandonment by traffic source too?
                  <p className="text-[10px] mt-1 text-tertiary">
                    Jul 19, 10:24 AM
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="grid place-items-center size-8 rounded-full shrink-0 font-semibold text-[11px] u-background-color-accent-100_color-color-accent-700">
                  AS
                </span>
                <div className="rounded-xl rounded-tl-none p-2.5 text-[12px] bg-sunken">
                  <p className="font-semibold text-[11.5px] mb-0.5">Aisha S.</p>
                  Added to the roadmap for next iteration of this report.
                  <p className="text-[10px] mt-1 text-tertiary">
                    Jul 19, 11:02 AM
                  </p>
                </div>
              </div>
              <textarea
                rows={2}
                placeholder="Write a comment…"
                className="w-full p-2.5 rounded-lg text-[12.5px] outline-none resize-none bg-sunken-bordered"
                defaultValue=""
              />
              <button
                type="button"
                className="btn btn-primary !text-[12px] w-full"
              >
                Post Comment
              </button>
            </div>
            <div
              data-tab-panel="history"
              id="carAiHistory"
              role="tabpanel"
              hidden={infoTab !== "history"}
            >
              <ol className="relative ps-5 space-y-5">
                <li className="relative">
                  <span className="absolute -start-5 top-0.5 size-2.5 rounded-full u-background-color-primary-600" />
                  <span className="absolute -start-[15px] top-3 bottom-[-20px] w-px bg-border-subtle" />
                  <p className="text-[12px] font-semibold">
                    Report regenerated with Jul 1–20 range
                  </p>
                  <p className="text-[10.5px] text-tertiary">Today, 8:02 AM</p>
                </li>
                <li className="relative">
                  <span className="absolute -start-5 top-0.5 size-2.5 rounded-full u-background-color-neutral-400" />
                  <span className="absolute -start-[15px] top-3 bottom-[-20px] w-px bg-border-subtle" />
                  <p className="text-[12px] font-semibold">
                    Viewed by Marcus T.
                  </p>
                  <p className="text-[10.5px] text-tertiary">
                    Jul 19, 2026, 4:41 PM
                  </p>
                </li>
                <li className="relative">
                  <span className="absolute -start-5 top-0.5 size-2.5 rounded-full u-background-color-neutral-400" />
                  <span className="absolute -start-[15px] top-3 bottom-[-20px] w-px bg-border-subtle" />
                  <p className="text-[12px] font-semibold">
                    Filter view "Mobile Only" saved
                  </p>
                  <p className="text-[10.5px] text-tertiary">
                    Jul 18, 2026, 2:15 PM
                  </p>
                </li>
                <li className="relative">
                  <span className="absolute -start-5 top-0.5 size-2.5 rounded-full u-background-color-neutral-400" />
                  <p className="text-[12px] font-semibold">Report created</p>
                  <p className="text-[10.5px] text-tertiary">
                    Jul 12, 2026, 9:00 AM
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </div>
            </Drawer>

    </>
  );
};

export default CartAbandonmentReport;
