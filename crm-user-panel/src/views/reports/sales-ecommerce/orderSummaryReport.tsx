import { useState } from "react";
import Drawer from "../../../components/drawer/Drawer";
import SelectAllCheckbox from "../../../components/data-table/SelectAllCheckbox";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { orderRows } from "./orderSummaryReportData";
import { Link } from "react-router-dom";
import ExportModal from "../../../components/import-export/ExportModal";
import Chart from "react-apexcharts";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  cancellationDonutOptions,
  cancellationDonutSeries,
  deliveryPerformanceOptions,
  deliveryPerformanceSeries,
  orderAgingOptions,
  orderAgingSeries,
  orderHeatmapOptions,
  orderHeatmapSeries,
  peakOrderHoursOptions,
  peakOrderHoursSeries,
} from "./charts/orderSummaryReportCharts";
import DatePicker from "../../../components/date-picker/DatePicker";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";

const OrderSummaryReport = () => {
  const selection = useRowSelection(orderRows.map((order) => order.id));
  const [filterOpen, setFilterOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [infoTab, setInfoTab] = useState("summary");
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <>
      <>
        <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
          {/* ============ Page Title Area ============ */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="font-display font-bold text-[21px]">
                Order Summary Report
              </h1>
              <p className="text-[12.5px] mt-1 u-color-text-tertiary">
                3,842 orders · $486.2K gross value · Jul 1 – Jul 20, 2026
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="header-icon-btn"
                onClick={() => setInfoOpen(true)}
                title="بینش‌ها"
                aria-label="AI insights"
              >
                <i className="icon-sparkles text-[15px]" />
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12.5px]"
              
      onClick={() => setExportOpen(true)}
    >
                <i className="icon-file-down text-[13px]" />
                خروجی
              </button>
              <Link
                to={all_routes.orderAdd}
                className="btn btn-primary !text-[12.5px]"
              >
                <i className="icon-plus text-[13px]" />
                New Order
              </Link>
            </div>
          </div>
          {/* ============ Stats Cards ============ */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="surface-card is-interactive p-4 animate-rise-in">
              <div className="flex items-center justify-between mb-2">
                <span className="icon-chip is-primary size-9">
                  <i className="icon-shopping-cart text-[16px]" />
                </span>
                <span className="badge-soft badge-success">
                  <i className="icon-arrow-up-right text-[9px]" />
                  9.4%
                </span>
              </div>
              <p className="text-[20px] font-display font-bold leading-none">
                3,842
              </p>
              <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                Total Orders
              </p>
            </div>
            <div className="surface-card is-interactive p-4 animate-rise-in">
              <div className="flex items-center justify-between mb-2">
                <span className="icon-chip is-success size-9">
                  <i className="icon-dollar-sign text-[16px]" />
                </span>
                <span className="badge-soft badge-success">
                  <i className="icon-arrow-up-right text-[9px]" />
                  6.1%
                </span>
              </div>
              <p className="text-[20px] font-display font-bold leading-none">
                $486.2K
              </p>
              <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                Gross Order Value
              </p>
            </div>
            <div className="surface-card is-interactive p-4 animate-rise-in">
              <div className="flex items-center justify-between mb-2">
                <span className="icon-chip is-info size-9">
                  <i className="icon-truck text-[16px]" />
                </span>
                <span className="badge-soft badge-success">
                  <i className="icon-arrow-up-right text-[9px]" />
                  1.8%
                </span>
              </div>
              <p className="text-[20px] font-display font-bold leading-none">
                92%
              </p>
              <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                On-Time Delivery
              </p>
            </div>
            <div className="surface-card is-interactive p-4 animate-rise-in">
              <div className="flex items-center justify-between mb-2">
                <span className="icon-chip is-accent size-9">
                  <i className="icon-clock text-[16px]" />
                </span>
                <span className="badge-soft badge-warning">
                  <i className="icon-arrow-up-right text-[9px]" />
                  0.4d
                </span>
              </div>
              <p className="text-[20px] font-display font-bold leading-none">
                2.3 days
              </p>
              <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                Avg Fulfillment Time
              </p>
            </div>
            <div className="surface-card is-interactive p-4 animate-rise-in">
              <div className="flex items-center justify-between mb-2">
                <span className="icon-chip is-neutral size-9">
                  <i className="icon-x-circle text-[16px]" />
                </span>
                <span className="badge-soft badge-danger">
                  <i className="icon-arrow-down-right text-[9px]" />
                  0.6%
                </span>
              </div>
              <p className="text-[20px] font-display font-bold leading-none">
                3.4%
              </p>
              <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                Cancellation Rate
              </p>
            </div>
          </div>
          {/* ============ Order Mix (Donut Legend Widgets) ============ */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="surface-card p-4">
              <div className="flex items-center justify-between mb-1">
                <h2 className="font-display font-bold text-[15px]">
                  Order Channel Mix
                </h2>
                <span className="grid place-items-center size-7 rounded-lg badge-soft badge-primary">
                  <i className="icon-pie-chart text-[13px] leading-none" />
                </span>
              </div>
              <p className="text-[11.5px] mb-3 u-color-text-tertiary">
                Share of 3,842 orders by channel
              </p>
              <div className="divide-y divide-[var(--border-subtle)]">
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full shrink-0 bg-[var(--color-primary-600)]" />
                    <span className="text-[12.5px] font-medium">Web</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11.5px] u-color-text-tertiary">
                      1,614 orders
                    </span>
                    <span className="text-[12.5px] font-display font-bold">
                      42%
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full shrink-0 bg-[var(--color-info-500)]" />
                    <span className="text-[12.5px] font-medium">موبایل</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11.5px] u-color-text-tertiary">
                      1,268 orders
                    </span>
                    <span className="text-[12.5px] font-display font-bold">
                      33%
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full shrink-0 bg-[var(--color-warning-500)]" />
                    <span className="text-[12.5px] font-medium">
                      بازارچه
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11.5px] u-color-text-tertiary">
                      577 orders
                    </span>
                    <span className="text-[12.5px] font-display font-bold">
                      15%
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full shrink-0 bg-[var(--color-neutral-400)]" />
                    <span className="text-[12.5px] font-medium">POS</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11.5px] u-color-text-tertiary">
                      383 orders
                    </span>
                    <span className="text-[12.5px] font-display font-bold">
                      10%
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-2 pt-2 border-t text-[11px] u-border-color-border-subtle u-color-text-tertiary">
                Mobile share up 3.2 pts vs previous period
              </div>
            </div>
            <div className="surface-card p-4">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-display font-bold text-[15px]">
                  Payment Method Mix
                </h3>
                <span className="grid place-items-center size-7 rounded-lg badge-soft badge-success">
                  <i className="icon-credit-card text-[13px] leading-none" />
                </span>
              </div>
              <p className="text-[11.5px] mb-3 u-color-text-tertiary">
                Gross value of $486.2K by method
              </p>
              <div className="divide-y divide-[var(--border-subtle)]">
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full shrink-0 bg-[var(--color-success-600)]" />
                    <span className="text-[12.5px] font-medium">کارت</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11.5px] u-color-text-tertiary">
                      $243.1K
                    </span>
                    <span className="text-[12.5px] font-display font-bold">
                      50%
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full shrink-0 bg-[var(--color-accent-500)]" />
                    <span className="text-[12.5px] font-medium">
                      Digital Wallet
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11.5px] u-color-text-tertiary">
                      $140.9K
                    </span>
                    <span className="text-[12.5px] font-display font-bold">
                      29%
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full shrink-0 bg-[var(--color-info-500)]" />
                    <span className="text-[12.5px] font-medium">
                      Bank Transfer
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11.5px] u-color-text-tertiary">
                      $63.2K
                    </span>
                    <span className="text-[12.5px] font-display font-bold">
                      13%
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full shrink-0 bg-[var(--color-neutral-400)]" />
                    <span className="text-[12.5px] font-medium">
                      Cash on Delivery
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11.5px] u-color-text-tertiary">
                      $39.0K
                    </span>
                    <span className="text-[12.5px] font-display font-bold">
                      8%
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-2 pt-2 border-t text-[11px] u-border-color-border-subtle u-color-text-tertiary">
                Digital wallet adoption up 4.1 pts vs previous period
              </div>
            </div>
            <div className="surface-card p-4">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-display font-bold text-[15px]">
                  Customer Type Mix
                </h3>
                <span className="grid place-items-center size-7 rounded-lg badge-soft badge-accent">
                  <i className="icon-users text-[13px] leading-none" />
                </span>
              </div>
              <p className="text-[11.5px] mb-3 u-color-text-tertiary">
                New vs. returning customer orders
              </p>
              <div className="divide-y divide-[var(--border-subtle)]">
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full shrink-0 bg-[var(--color-primary-600)]" />
                    <span className="text-[12.5px] font-medium">Returning</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11.5px] u-color-text-tertiary">
                      2,382 orders
                    </span>
                    <span className="text-[12.5px] font-display font-bold">
                      62%
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full shrink-0 bg-[var(--color-accent-500)]" />
                    <span className="text-[12.5px] font-medium">New</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11.5px] u-color-text-tertiary">
                      1,460 orders
                    </span>
                    <span className="text-[12.5px] font-display font-bold">
                      38%
                    </span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2 text-center">
                <div className="rounded-lg p-2 u-background-surface-sunken">
                  <p className="text-[14px] font-display font-bold">$142.60</p>
                  <p className="text-[10.5px] u-color-text-tertiary">
                    Avg Order Value
                  </p>
                </div>
                <div className="rounded-lg p-2 u-background-surface-sunken">
                  <p className="text-[14px] font-display font-bold text-[var(--color-success-600)]">
                    3.4
                  </p>
                  <p className="text-[10.5px] u-color-text-tertiary">
                    Avg Items / Order
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* ============ Premium Toolbar ============ */}
          <div className="surface-card p-3 sticky top-[64px] z-30">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 min-w-[220px]">
                <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
                <input
                  type="text"
                  placeholder="Search order id, customer, SKU…"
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
                  3
                </span>
              </button>
              <div className="hs-dropdown [--placement:bottom-start] relative">
                <button
                  type="button"
                  className="hs-dropdown-toggle btn btn-outline !text-[12.5px]"
                  aria-haspopup="menu"
                  aria-expanded="false"
                >
                  <i className="icon-calendar text-[13px]" />
                  Jul 1 – Jul 20, 2026
                </button>
                <div
                  className="hidden mt-1 w-72 surface-card !p-3.5 z-50 hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration"
                  role="menu"
                  aria-orientation="vertical"
                >
                  <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
                    بازه تاریخ
                  </p>
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <DatePicker
                      className="w-full py-1.5 px-2 rounded-lg text-[12px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                      defaultValue="01-07-2026"
                    />
                    <DatePicker
                      className="w-full py-1.5 px-2 rounded-lg text-[12px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                      defaultValue="20-07-2026"
                    />
                  </div>
                  <label className="flex items-center gap-2 text-[12.5px] mb-3">
                    <input
                      type="checkbox"
                      className="size-4 rounded u-accent-color-color-primary-600"
                    />
                    Compare to previous period
                  </label>
                  <button
                    type="button"
                    className="btn btn-primary !text-[12px] w-full"
                  >
                    Apply Range
                  </button>
                </div>
              </div>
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
                  className="hidden mt-1 w-56 surface-card !p-1.5 z-50 hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration"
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
                  <div className="h-px my-1 u-background-border-subtle" />
                  <a
                    href="#"
                    data-report-action=""
                    data-title="زمان‌بندی گزارش"
                    data-message="This report will now be generated and emailed to you automatically every Monday at 8:00 AM."
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                  >
                    <i className="icon-calendar-clock text-[13px]" />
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
                    <i className="icon-layout-panel-top text-[13px]" />
                    چیدمان چاپ
                  </a>
                  <a
                    href="#"
                    data-report-action=""
                    data-title="Drill Down"
                    data-message="Drill-down mode enabled. Click any chart segment or table row to explore its underlying records."
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                  >
                    <i className="icon-layers text-[13px]" />
                    Drill Down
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
                    <i className="icon-clock text-[13px]" />
                    تاریخچه گزارش
                  </a>
                </div>
              </div>
            </div>
          </div>
          {/* ============ Order Timeline (visual anchor) ============ */}
          <div className="surface-card p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-[15px]">
                Order Timeline
              </h3>
              <span className="text-[11.5px] u-color-text-tertiary">
                Most recent first
              </span>
            </div>
            <div className="relative ps-6">
              <div className="absolute top-1 bottom-1 start-[7px] w-px u-background-border-subtle" />
              <div className="relative pb-5">
                <span className="absolute -start-6 top-1 size-3 rounded-full ring-4 bg-[var(--color-success-500)] [--tw-ring-color:var(--surface-card,var(--surface-base))]" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[12.5px]">
                      #ORD-48231
                    </span>
                    <span className="text-[12px] u-color-text-tertiary">
                      Priya Nair
                    </span>
                    <span className="badge-soft badge-success">تحویل‌شده</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-[12.5px]">$286.40</span>
                    <span className="text-[11px] u-color-text-tertiary">
                      2 min ago
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative pb-5">
                <span className="absolute -start-6 top-1 size-3 rounded-full u-background-color-info-500" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[12.5px]">
                      #ORD-48230
                    </span>
                    <span className="text-[12px] u-color-text-tertiary">
                      Marcus Webb
                    </span>
                    <span className="badge-soft badge-info">ارسال‌شده</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-[12.5px]">$142.00</span>
                    <span className="text-[11px] u-color-text-tertiary">
                      14 min ago
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative pb-5">
                <span className="absolute -start-6 top-1 size-3 rounded-full u-background-color-warning-500" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[12.5px]">
                      #ORD-48229
                    </span>
                    <span className="text-[12px] u-color-text-tertiary">
                      Elena Cruz
                    </span>
                    <span className="badge-soft badge-warning">Packed</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-[12.5px]">$519.90</span>
                    <span className="text-[11px] u-color-text-tertiary">
                      28 min ago
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative pb-5">
                <span className="absolute -start-6 top-1 size-3 rounded-full u-background-color-primary-600" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[12.5px]">
                      #ORD-48228
                    </span>
                    <span className="text-[12px] u-color-text-tertiary">
                      Tobias Reinhardt
                    </span>
                    <span className="badge-soft badge-primary">در حال پردازش</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-[12.5px]">$78.20</span>
                    <span className="text-[11px] u-color-text-tertiary">
                      41 min ago
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative pb-5">
                <span className="absolute -start-6 top-1 size-3 rounded-full u-background-color-danger-500" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[12.5px]">
                      #ORD-48227
                    </span>
                    <span className="text-[12px] u-color-text-tertiary">
                      Sofia Almeida
                    </span>
                    <span className="badge-soft badge-danger">لغوشده</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-[12.5px]">$63.00</span>
                    <span className="text-[11px] u-color-text-tertiary">
                      52 min ago
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <span className="absolute -start-6 top-1 size-3 rounded-full u-background-text-tertiary" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[12.5px]">
                      #ORD-48226
                    </span>
                    <span className="text-[12px] u-color-text-tertiary">
                      Aiko Tanaka
                    </span>
                    <span className="badge-soft badge-neutral">ثبت‌شده</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-[12.5px]">$210.75</span>
                    <span className="text-[11px] u-color-text-tertiary">
                      1 hr ago
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* ============ Fulfillment Pipeline (kanban) ============ */}
          <div className="surface-card p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-[15px]">
                Fulfillment Pipeline
              </h3>
              <span className="text-[11.5px] u-color-text-tertiary">
                3,842 active orders
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11.5px] font-semibold">ثبت‌شده</span>
                  <span className="badge-soft badge-neutral !text-[10px]">
                    412
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="surface-card !p-2.5">
                    <p className="text-[11.5px] font-semibold">#ORD-48226</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      Aiko Tanaka · $210.75
                    </p>
                  </div>
                  <div className="surface-card !p-2.5">
                    <p className="text-[11.5px] font-semibold">#ORD-48219</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      Liam Foster · $95.10
                    </p>
                  </div>
                  <div className="surface-card !p-2.5">
                    <p className="text-[11.5px] font-semibold">#ORD-48211</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      Nadia Petrov · $340.00
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11.5px] font-semibold">
                    در حال پردازش
                  </span>
                  <span className="badge-soft badge-primary !text-[10px]">
                    586
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="surface-card !p-2.5">
                    <p className="text-[11.5px] font-semibold">#ORD-48228</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      Tobias Reinhardt · $78.20
                    </p>
                  </div>
                  <div className="surface-card !p-2.5">
                    <p className="text-[11.5px] font-semibold">#ORD-48214</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      Grace Kim · $154.60
                    </p>
                  </div>
                  <div className="surface-card !p-2.5">
                    <p className="text-[11.5px] font-semibold">#ORD-48208</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      Owen Baptiste · $62.40
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11.5px] font-semibold">Packed</span>
                  <span className="badge-soft badge-warning !text-[10px]">
                    298
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="surface-card !p-2.5">
                    <p className="text-[11.5px] font-semibold">#ORD-48229</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      Elena Cruz · $519.90
                    </p>
                  </div>
                  <div className="surface-card !p-2.5">
                    <p className="text-[11.5px] font-semibold">#ORD-48217</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      Marco Silva · $88.00
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11.5px] font-semibold">ارسال‌شده</span>
                  <span className="badge-soft badge-info !text-[10px]">
                    704
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="surface-card !p-2.5">
                    <p className="text-[11.5px] font-semibold">#ORD-48230</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      Marcus Webb · $142.00
                    </p>
                  </div>
                  <div className="surface-card !p-2.5">
                    <p className="text-[11.5px] font-semibold">#ORD-48222</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      Hana Suzuki · $276.30
                    </p>
                  </div>
                  <div className="surface-card !p-2.5">
                    <p className="text-[11.5px] font-semibold">#ORD-48216</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      Diego Fernandez · $49.90
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11.5px] font-semibold">تحویل‌شده</span>
                  <span className="badge-soft badge-success !text-[10px]">
                    1,842
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="surface-card !p-2.5">
                    <p className="text-[11.5px] font-semibold">#ORD-48231</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      Priya Nair · $286.40
                    </p>
                  </div>
                  <div className="surface-card !p-2.5">
                    <p className="text-[11.5px] font-semibold">#ORD-48225</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      Jonas Weber · $132.80
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* ============ Heatmap + Status Matrix ============ */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="surface-card p-4">
              <h3 className="font-display font-bold text-[15px] mb-1">
                Order Heatmap
              </h3>
              <p className="text-[11.5px] mb-3 u-color-text-tertiary">
                Daily order density, last 6 weeks
              </p>
              <Chart
                options={orderHeatmapOptions(palette)}
                series={orderHeatmapSeries}
                type="heatmap"
                height={260}
              />
            </div>
            <div className="surface-card p-4">
              <h3 className="font-display font-bold text-[15px] mb-1">
                Order Status Matrix
              </h3>
              <p className="text-[11.5px] mb-3 u-color-text-tertiary">
                Status × Channel breakdown
              </p>
              <div className="overflow-x-auto scroll-thin">
                <table className="w-full text-[12px]">
                  <thead>
                    <tr>
                      <th
                        className="text-start py-2 font-semibold u-color-text-tertiary"
                        scope="col"
                      >
                        وضعیت
                      </th>
                      <th
                        className="py-2 font-semibold text-center u-color-text-tertiary"
                        scope="col"
                      >
                        Web
                      </th>
                      <th
                        className="py-2 font-semibold text-center u-color-text-tertiary"
                        scope="col"
                      >
                        موبایل
                      </th>
                      <th
                        className="py-2 font-semibold text-center u-color-text-tertiary"
                        scope="col"
                      >
                        POS
                      </th>
                      <th
                        className="py-2 font-semibold text-center u-color-text-tertiary"
                        scope="col"
                      >
                        بازارچه
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-1.5 font-medium">ثبت‌شده</td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold u-background-color-mix-in-srgb-color-primary-500-18-transparen">
                          148
                        </span>
                      </td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold bg-[color-mix(in_srgb,var(--color-primary-500)_26%,transparent)]">
                          176
                        </span>
                      </td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold bg-[color-mix(in_srgb,var(--color-primary-500)_8%,transparent)]">
                          42
                        </span>
                      </td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold u-background-color-mix-in-srgb-color-primary-500-10-transparen">
                          46
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-1.5 font-medium">در حال پردازش</td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold bg-[color-mix(in_srgb,var(--color-primary-500)_34%,transparent)]">
                          228
                        </span>
                      </td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold u-background-color-mix-in-srgb-color-primary-500-30-transparen">
                          201
                        </span>
                      </td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold u-background-color-mix-in-srgb-color-primary-500-10-transparen">
                          61
                        </span>
                      </td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold u-background-color-mix-in-srgb-color-primary-500-14-transparen">
                          96
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-1.5 font-medium">ارسال‌شده</td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold bg-[color-mix(in_srgb,var(--color-primary-500)_42%,transparent)]">
                          312
                        </span>
                      </td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold u-background-color-mix-in-srgb-color-primary-500-38-transparen">
                          268
                        </span>
                      </td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold u-background-color-mix-in-srgb-color-primary-500-14-transparen">
                          78
                        </span>
                      </td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold u-background-color-mix-in-srgb-color-primary-500-18-transparen">
                          122
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-1.5 font-medium">تحویل‌شده</td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold bg-[color-mix(in_srgb,var(--color-primary-500)_52%,transparent)]">
                          742
                        </span>
                      </td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold u-background-color-mix-in-srgb-color-primary-500-48-transparen">
                          618
                        </span>
                      </td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold u-background-color-mix-in-srgb-color-primary-500-20-transparen">
                          204
                        </span>
                      </td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold bg-[color-mix(in_srgb,var(--color-primary-500)_24%,transparent)]">
                          278
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-1.5 font-medium">لغوشده</td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold bg-[color-mix(in_srgb,var(--color-danger-500)_16%,transparent)] text-[var(--color-danger-600)]">
                          38
                        </span>
                      </td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold bg-[color-mix(in_srgb,var(--color-danger-500)_12%,transparent)] text-[var(--color-danger-600)]">
                          29
                        </span>
                      </td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold bg-[color-mix(in_srgb,var(--color-danger-500)_6%,transparent)] text-[var(--color-danger-600)]">
                          8
                        </span>
                      </td>
                      <td className="py-1.5 text-center">
                        <span className="inline-block rounded-md px-2 py-1 font-semibold bg-[color-mix(in_srgb,var(--color-danger-500)_8%,transparent)] text-[var(--color-danger-600)]">
                          13
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          {/* ============ Delivery Performance + Customer Journey ============ */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="surface-card p-4 lg:col-span-1">
              <h3 className="font-display font-bold text-[15px] mb-1">
                Delivery Performance
              </h3>
              <p className="text-[11.5px] mb-2 u-color-text-tertiary">
                On-time delivery rate
              </p>
              <Chart
                options={deliveryPerformanceOptions(palette)}
                series={deliveryPerformanceSeries}
                type="radialBar"
                height={190}
              />
              <div className="grid grid-cols-2 gap-2 mt-2 text-center">
                <div className="rounded-lg p-2.5 u-background-surface-sunken">
                  <p className="text-[15px] font-display font-bold">2.3 days</p>
                  <p className="text-[10.5px] u-color-text-tertiary">
                    Avg Delivery Time
                  </p>
                </div>
                <div className="rounded-lg p-2.5 u-background-surface-sunken">
                  <p className="text-[15px] font-display font-bold u-color-color-danger-600">
                    86
                  </p>
                  <p className="text-[10.5px] u-color-text-tertiary">
                    Late Deliveries
                  </p>
                </div>
              </div>
            </div>
            <div className="surface-card p-4 lg:col-span-2">
              <h3 className="font-display font-bold text-[15px] mb-1">
                Customer Order Journey
              </h3>
              <p className="text-[11.5px] mb-5 u-color-text-tertiary">
                Sample order #ORD-48231 · Priya Nair
              </p>
              <div className="flex items-start justify-between relative">
                <div className="absolute top-4 start-4 end-4 h-px u-background-border-subtle" />
                <div className="relative z-10 flex flex-col items-center gap-1.5 flex-1">
                  <span className="grid place-items-center size-8 rounded-full u-background-color-success-500_color-fff">
                    <i className="icon-shopping-cart text-[13px]" />
                  </span>
                  <span className="text-[11px] font-semibold">Cart</span>
                  <span className="text-[10px] u-color-text-tertiary">
                    9:02 AM
                  </span>
                </div>
                <div className="relative z-10 flex flex-col items-center gap-1.5 flex-1">
                  <span className="grid place-items-center size-8 rounded-full u-background-color-success-500_color-fff">
                    <i className="icon-clipboard-list text-[13px]" />
                  </span>
                  <span className="text-[11px] font-semibold">Checkout</span>
                  <span className="text-[10px] u-color-text-tertiary">
                    9:05 AM
                  </span>
                </div>
                <div className="relative z-10 flex flex-col items-center gap-1.5 flex-1">
                  <span className="grid place-items-center size-8 rounded-full u-background-color-success-500_color-fff">
                    <i className="icon-credit-card text-[13px]" />
                  </span>
                  <span className="text-[11px] font-semibold">پرداخت</span>
                  <span className="text-[10px] u-color-text-tertiary">
                    9:06 AM
                  </span>
                </div>
                <div className="relative z-10 flex flex-col items-center gap-1.5 flex-1">
                  <span className="grid place-items-center size-8 rounded-full u-background-color-success-500_color-fff">
                    <i className="icon-badge-check text-[13px]" />
                  </span>
                  <span className="text-[11px] font-semibold">تأییدشده</span>
                  <span className="text-[10px] u-color-text-tertiary">
                    9:06 AM
                  </span>
                </div>
                <div className="relative z-10 flex flex-col items-center gap-1.5 flex-1">
                  <span className="grid place-items-center size-8 rounded-full u-background-color-primary-600_color-fff">
                    <i className="icon-truck text-[13px]" />
                  </span>
                  <span className="text-[11px] font-semibold">تحویل‌شده</span>
                  <span className="text-[10px] u-color-text-tertiary">
                    Jul 21, 4:40 PM
                  </span>
                </div>
              </div>
            </div>
          </div>
          {/* ============ Order Aging + Peak Hours ============ */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="surface-card p-4">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-display font-bold text-[15px]">
                  Order Aging
                </h3>
                <span className="badge-soft badge-danger !text-[10.5px]">
                  <i className="icon-alert-triangle text-[10px]" />
                  11 aged unfulfilled
                </span>
              </div>
              <p className="text-[11.5px] mb-3 u-color-text-tertiary">
                Unfulfilled orders by age bucket
              </p>
              <Chart
                options={orderAgingOptions(palette)}
                series={orderAgingSeries}
                type="bar"
                height={220}
              />
            </div>
            <div className="surface-card p-4">
              <h3 className="font-display font-bold text-[15px] mb-1">
                Peak Order Hours
              </h3>
              <p className="text-[11.5px] mb-3 u-color-text-tertiary">
                Order volume by hour of day · peak at 7 PM
              </p>
              <Chart
                options={peakOrderHoursOptions(palette)}
                series={peakOrderHoursSeries}
                type="bar"
                height={240}
              />
            </div>
          </div>
          {/* ============ Geographic Orders + Cancellation Analysis ============ */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="surface-card p-4">
              <h3 className="font-display font-bold text-[15px] mb-1">
                Geographic Orders
              </h3>
              <p className="text-[11.5px] mb-3 u-color-text-tertiary">
                Top regions by order count
              </p>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-medium">New York, US</span>
                    <span className="u-color-text-tertiary">
                      612 orders · 16%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full u-background-surface-sunken">
                    <div className="h-1.5 rounded-full w-[16%] bg-[var(--color-primary-600)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-medium">London, UK</span>
                    <span className="u-color-text-tertiary">
                      498 orders · 13%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full u-background-surface-sunken">
                    <div className="h-1.5 rounded-full w-[13%] bg-[var(--color-primary-600)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-medium">Toronto, CA</span>
                    <span className="u-color-text-tertiary">
                      384 orders · 10%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full u-background-surface-sunken">
                    <div className="h-1.5 rounded-full w-[10%] bg-[var(--color-primary-600)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-medium">Sydney, AU</span>
                    <span className="u-color-text-tertiary">
                      296 orders · 8%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full u-background-surface-sunken">
                    <div className="h-1.5 rounded-full w-[8%] bg-[var(--color-primary-600)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-medium">Berlin, DE</span>
                    <span className="u-color-text-tertiary">
                      241 orders · 6%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full u-background-surface-sunken">
                    <div className="h-1.5 rounded-full w-[6%] bg-[var(--color-primary-600)]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-4">
              <h3 className="font-display font-bold text-[15px] mb-1">
                Cancellation Analysis
              </h3>
              <p className="text-[11.5px] mb-2 u-color-text-tertiary">
                Reasons breakdown &amp; trend
              </p>
              <div className="grid grid-cols-2 items-center gap-3">
                <Chart
                  options={cancellationDonutOptions(palette)}
                  series={cancellationDonutSeries}
                  type="donut"
                  height={190}
                />
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[11.5px]">
                    <span className="size-2.5 rounded-full shrink-0 u-background-color-danger-500" />
                    Changed mind · 38%
                  </div>
                  <div className="flex items-center gap-2 text-[11.5px]">
                    <span className="size-2.5 rounded-full shrink-0 u-background-color-warning-500" />
                    Payment failed · 26%
                  </div>
                  <div className="flex items-center gap-2 text-[11.5px]">
                    <span className="size-2.5 rounded-full shrink-0 u-background-color-info-500" />
                    Out of stock · 18%
                  </div>
                  <div className="flex items-center gap-2 text-[11.5px]">
                    <span className="size-2.5 rounded-full shrink-0 u-background-color-neutral-400" />
                    Delivery delay · 12%
                  </div>
                  <div className="flex items-center gap-2 text-[11.5px]">
                    <span className="size-2.5 rounded-full shrink-0 u-background-color-accent-500" />
                    Other · 6%
                  </div>
                  <div className="pt-1.5 mt-1.5 border-t text-[11.5px] u-border-color-border-subtle">
                    <span className="badge-soft badge-danger !text-[10.5px]">
                      <i className="icon-arrow-up-right text-[9px]" />
                      0.6% vs last period
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* ============ Recent Orders Table ============ */}
          <div className="surface-card !p-0 overflow-hidden">
            <div className="flex items-center justify-between p-4 pb-0">
              <h3 className="font-display font-bold text-[15px]">
                Recent Orders
              </h3>
            </div>
            <div className="overflow-x-auto scroll-thin mt-3">
              <table className="data-table w-full min-w-[900px]">
                <thead>
                  <tr>
                    <th className="w-10" scope="col">
                      <SelectAllCheckbox
                        className="size-4 rounded u-accent-color-color-primary-600"
                        checked={selection.allSelected}
                        indeterminate={selection.someSelected}
                        onChange={selection.toggleAll}
                        aria-label="Select all orders"
                      />
                    </th>
                    <th scope="col">Order ID</th>
                    <th scope="col">مشتری</th>
                    <th scope="col">کانال</th>
                    <th scope="col">موارد</th>
                    <th scope="col">مبلغ</th>
                    <th scope="col">وضعیت</th>
                    <th scope="col">تاریخ</th>
                  </tr>
                </thead>
                <tbody>
                  {orderRows.map((order) => (
                    <tr key={order.id}>
                      <td>
                        <input
                          type="checkbox"
                          className="size-4 rounded u-accent-color-color-primary-600"
                          checked={selection.isSelected(order.id)}
                          onChange={() => selection.toggle(order.id)}
                          aria-label={`Select order ${order.id}`}
                        />
                      </td>
                      <td className="font-medium">{order.id}</td>
                      <td>{order.customer}</td>
                      <td className="u-color-text-tertiary">{order.channel}</td>
                      <td>{order.items}</td>
                      <td className="font-semibold">{order.amount}</td>
                      <td>
                        <span className={`badge-soft ${order.badge}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="u-color-text-tertiary">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div
              className={`${
                selection.count === 0 ? "hidden" : "flex"
              } flex-wrap items-center justify-between gap-2.5 p-3.5 border-t u-border-color-border-subtle`}
            >
              <p className="text-[12.5px] font-semibold">
                <span>{selection.count}</span> orders selected
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="btn btn-outline !text-[12px] !py-1.5"
                >
                  <i className="icon-file-down text-[12px]" />
                  خروجی
                </button>
                <button
                  type="button"
                  className="btn btn-outline !text-[12px] !py-1.5 u-color-color-danger-600_border-color-color-danger-200"
                >
                  <i className="icon-x-circle text-[12px]" />
                  Cancel Orders
                </button>
              </div>
            </div>
          </div>
        </main>
        {/* ============ Filter Drawer ============ */}
        <Drawer
          open={filterOpen}
          onClose={() => setFilterOpen(false)}
          className="flex flex-col u-background-surface-base"
          aria-label="فیلترهای پیشرفته"
        >
          <div className="flex items-center justify-between p-4 border-b u-border-color-border-subtle">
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
                <p className="text-[11.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  Filter Builder
                </p>
                <div className="flex items-center rounded-full overflow-hidden text-[10.5px] font-semibold u-border-1px-solid-border-subtle">
                  <button
                    type="button"
                    className="px-2.5 py-1 u-background-color-primary-600_color-fff"
                  >
                    AND
                  </button>
                  <button type="button" className="px-2.5 py-1">
                    OR
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <div className="grid grid-cols-3 gap-1.5">
                  <Select
                    inputId="salesecommerce_orderSummaryReport_1"
                    options={[
                      { value: "Status", label: "Status" },
                      { value: "Channel", label: "Channel" },
                      { value: "Amount", label: "Amount" },
                      { value: "Region", label: "Region" },
                    ]}
                    defaultValue="Status"
                  />
                  <Select
                    inputId="salesecommerce_orderSummaryReport_2"
                    options={[
                      { value: "is", label: "is" },
                      { value: "is not", label: "is not" },
                      { value: "&gt;", label: "&gt;" },
                      { value: "&lt;", label: "&lt;" },
                    ]}
                    defaultValue="is"
                  />
                  <input
                    type="text"
                    placeholder="مقدار"
                    className="py-1.5 px-2 rounded-lg text-[11.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  />
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <Select
                    inputId="salesecommerce_orderSummaryReport_3"
                    options={[
                      { value: "Channel", label: "Channel" },
                      { value: "Status", label: "Status" },
                      { value: "Amount", label: "Amount" },
                      { value: "Region", label: "Region" },
                    ]}
                    defaultValue="Channel"
                  />
                  <Select
                    inputId="salesecommerce_orderSummaryReport_4"
                    options={[
                      { value: "is", label: "is" },
                      { value: "is not", label: "is not" },
                      { value: "&gt;", label: "&gt;" },
                      { value: "&lt;", label: "&lt;" },
                    ]}
                    defaultValue="is"
                  />
                  <input
                    type="text"
                    placeholder="مقدار"
                    className="py-1.5 px-2 rounded-lg text-[11.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  />
                </div>
              </div>
              <button
                type="button"
                className="btn btn-ghost !text-[12px] !py-1.5 mt-2"
                data-add-filter-condition=""
              >
                <i className="icon-plus text-[12px]" />
                Add condition
              </button>
            </div>
            <div>
              <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
                Group By
              </p>
              <Select
                inputId="salesecommerce_orderSummaryReport_5"
                options={[
                  { value: "Status", label: "Status" },
                  { value: "Channel", label: "Channel" },
                  { value: "Region", label: "Region" },
                  { value: "Day", label: "Day" },
                  { value: "Customer", label: "Customer" },
                ]}
                defaultValue="Status"
              />
            </div>
            <div>
              <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
                Saved Views
              </p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  className="badge-soft badge-primary !text-[11px]"
                >
                  My Q3 View
                </button>
                <button
                  type="button"
                  className="badge-soft badge-neutral !text-[11px]"
                >
                  پیش‌فرض
                </button>
                <button
                  type="button"
                  className="badge-soft badge-neutral !text-[11px]"
                  data-save-current-view=""
                >
                  <i className="icon-plus text-[10px]" />
                  Save current as new view
                </button>
              </div>
            </div>
            <div>
              <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
                Compare Periods
              </p>
              <label className="flex items-center justify-between gap-2 text-[12.5px] mb-2">
                <span>Enable comparison</span>
                <input
                  type="checkbox"
                  className="size-4 rounded u-accent-color-color-primary-600"
                />
              </label>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-[10.5px] mb-1 u-color-text-tertiary">
                    Period A
                  </p>
                  <DatePicker
                    className="w-full py-1.5 px-2 rounded-lg text-[11.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    defaultValue="01-07-2026"
                  />
                </div>
                <div>
                  <p className="text-[10.5px] mb-1 u-color-text-tertiary">
                    Period B
                  </p>
                  <DatePicker
                    className="w-full py-1.5 px-2 rounded-lg text-[11.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    defaultValue="01-06-2026"
                  />
                </div>
              </div>
            </div>
            <div>
              <label className="flex items-center justify-between gap-2 text-[12.5px]">
                <span className="font-semibold">نمای محوری</span>
                <input
                  type="checkbox"
                  className="size-4 rounded u-accent-color-color-primary-600"
                />
              </label>
              <p className="text-[11px] mt-1 u-color-text-tertiary">
                Rearrange table into a pivoted cross-tab layout.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-4 border-t u-border-color-border-subtle">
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

        {/* ============ Info Drawer (Insights) ============ */}
        <Drawer
          open={infoOpen}
          onClose={() => setInfoOpen(false)}
          className="flex flex-col u-background-surface-base"
          aria-label="Report Insights"
        >
          <div className="flex items-center justify-between p-4 border-b u-border-color-border-subtle">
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
            className="flex-1 flex flex-col overflow-hidden"
            role="tablist"
          >
            <div className="flex items-center gap-1 px-4 pt-3 overflow-x-auto scroll-thin border-b u-border-color-border-subtle">
              <button
                type="button"
                className={`px-2.5 py-2 text-[12px] font-semibold${
                  infoTab === "summary" ? " active" : ""
                }`}
                data-tab-trigger="summary"
                onClick={() => setInfoTab("summary")}
                data-hs-tab="#osrAiSummary"
                role="tab"
              >
                خلاصه هوش مصنوعی
              </button>
              <button
                type="button"
                className={`px-2.5 py-2 text-[12px] font-semibold${
                  infoTab === "notes" ? " active" : ""
                }`}
                data-tab-trigger="notes"
                onClick={() => setInfoTab("notes")}
                data-hs-tab="#osrAiNotes"
                role="tab"
              >
                یادداشت‌ها
              </button>
              <button
                type="button"
                className={`px-2.5 py-2 text-[12px] font-semibold${
                  infoTab === "attachments" ? " active" : ""
                }`}
                data-tab-trigger="attachments"
                onClick={() => setInfoTab("attachments")}
                data-hs-tab="#osrAiAttachments"
                role="tab"
              >
                پیوست‌ها
              </button>
              <button
                type="button"
                className={`px-2.5 py-2 text-[12px] font-semibold${
                  infoTab === "comments" ? " active" : ""
                }`}
                data-tab-trigger="comments"
                onClick={() => setInfoTab("comments")}
                data-hs-tab="#osrAiComments"
                role="tab"
              >
                نظرات
              </button>
              <button
                type="button"
                className={`px-2.5 py-2 text-[12px] font-semibold${
                  infoTab === "history" ? " active" : ""
                }`}
                data-tab-trigger="history"
                onClick={() => setInfoTab("history")}
                data-hs-tab="#osrAiHistory"
                role="tab"
              >
                تاریخچه
              </button>
            </div>
            <div className="flex-1 overflow-y-auto scroll-thin p-4">
              <div
                data-tab-panel="summary"
                id="osrAiSummary"
                role="tabpanel"
                hidden={infoTab !== "summary"}
                className="space-y-4"
              >
                <div className="rounded-xl p-3.5 u-background-surface-sunken">
                  <p className="text-[12.5px] leading-relaxed">
                    Order volume is up 9.4% week-over-week, driven largely by
                    mobile checkout growth. Gross order value reached $486.2K
                    with a healthy 92% on-time delivery rate. Cancellations
                    remain contained at 3.4%, though "changed mind"
                    cancellations continue to lead as the top reason.
                  </p>
                </div>
                <div className="space-y-2.5">
                  <div className="flex items-start gap-2.5 surface-card !p-3">
                    <span className="icon-chip is-success size-8 shrink-0">
                      <i className="icon-trending-up text-[14px]" />
                    </span>
                    <p className="text-[12px] leading-snug">
                      Order volume up <strong>9%</strong> week-over-week, led by
                      mobile channel.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5 surface-card !p-3">
                    <span className="icon-chip is-warning size-8 shrink-0">
                      <i className="icon-alert-triangle text-[14px]" />
                    </span>
                    <p className="text-[12px] leading-snug">
                      <strong>11 orders</strong> are aging past 7 days
                      unfulfilled — review the Packed column.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5 surface-card !p-3">
                    <span className="icon-chip is-info size-8 shrink-0">
                      <i className="icon-clock text-[14px]" />
                    </span>
                    <p className="text-[12px] leading-snug">
                      Peak ordering window is <strong>6–8 PM</strong>, consider
                      staffing fulfillment accordingly.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5 surface-card !p-3">
                    <span className="icon-chip is-danger size-8 shrink-0">
                      <i className="icon-x-circle text-[14px]" />
                    </span>
                    <p className="text-[12px] leading-snug">
                      Payment failures account for <strong>26%</strong> of
                      cancellations — check gateway uptime.
                    </p>
                  </div>
                </div>
              </div>
              <div
                data-tab-panel="notes"
                id="osrAiNotes"
                role="tabpanel"
                hidden={infoTab !== "notes"}
                className="space-y-3 hidden"
              >
                <div className="surface-card !p-3">
                  <p className="text-[12px]">
                    Follow up with fulfillment team on aged orders in the Packed
                    stage.
                  </p>
                  <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                    Added by Ritika Sharma · Jul 20, 2026
                  </p>
                </div>
                <div className="surface-card !p-3">
                  <p className="text-[12px]">
                    Marketplace channel cancellations trending down since
                    gateway fix.
                  </p>
                  <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                    Added by Dennis Cole · Jul 18, 2026
                  </p>
                </div>
                <textarea
                  rows={3}
                  placeholder="Add a note…"
                  className="w-full p-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  defaultValue=""
                />
                <button
                  type="button"
                  className="btn btn-primary !text-[12.5px] w-full"
                >
                  افزودن یادداشت
                </button>
              </div>
              <div
                data-tab-panel="attachments"
                id="osrAiAttachments"
                role="tabpanel"
                hidden={infoTab !== "attachments"}
                className="space-y-3 hidden"
              >
                <div className="flex items-center gap-2.5 surface-card !p-3">
                  <span className="icon-chip is-danger size-9 shrink-0">
                    <i className="icon-file-text text-[15px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-medium truncate">
                      order-summary-jul-week3.pdf
                    </span>
                    <span className="block text-[10.5px] u-color-text-tertiary">
                      1.2 MB · Jul 20, 2026
                    </span>
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-8"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[13px]" />
                  </button>
                </div>
                <div className="flex items-center gap-2.5 surface-card !p-3">
                  <span className="icon-chip is-success size-9 shrink-0">
                    <i className="icon-file-spreadsheet text-[15px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-medium truncate">
                      cancellation-audit.xlsx
                    </span>
                    <span className="block text-[10.5px] u-color-text-tertiary">
                      640 KB · Jul 17, 2026
                    </span>
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-8"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[13px]" />
                  </button>
                </div>
                <button
                  type="button"
                  className="btn btn-outline !text-[12.5px] w-full"
                >
                  <i className="icon-upload text-[13px]" />
                  Upload Attachment
                </button>
              </div>
              <div
                data-tab-panel="comments"
                id="osrAiComments"
                role="tabpanel"
                hidden={infoTab !== "comments"}
                className="space-y-4 hidden"
              >
                <div className="flex items-start gap-2.5">
                  <span className="grid place-items-center size-8 rounded-full shrink-0 text-[11px] font-bold u-background-color-primary-600_color-fff">
                    RS
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="rounded-xl rounded-tl-none p-2.5 text-[12px] u-background-surface-sunken">
                      Can we get a breakdown of the marketplace cancellations by
                      SKU?
                    </div>
                    <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                      Ritika Sharma · 2 hr ago
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="grid place-items-center size-8 rounded-full shrink-0 text-[11px] font-bold u-background-color-accent-500_color-fff">
                    DC
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="rounded-xl rounded-tl-none p-2.5 text-[12px] u-background-surface-sunken">
                      Will pull that from the pivot view and share by EOD.
                    </div>
                    <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                      Dennis Cole · 1 hr ago
                    </p>
                  </div>
                </div>
                <textarea
                  rows={2}
                  placeholder="Write a comment…"
                  className="w-full p-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  defaultValue=""
                />
                <button
                  type="button"
                  className="btn btn-primary !text-[12.5px] w-full"
                >
                  Post Comment
                </button>
              </div>
              <div
                data-tab-panel="history"
                id="osrAiHistory"
                role="tabpanel"
                hidden={infoTab !== "history"}
                className="hidden"
              >
                <div className="relative ps-6">
                  <div className="absolute top-1 bottom-1 start-[7px] w-px u-background-border-subtle" />
                  <div className="relative pb-4">
                    <span className="absolute -start-6 top-1 size-3 rounded-full u-background-color-success-500" />
                    <p className="text-[12px] font-semibold">Report opened</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      Ritika Sharma · Jul 20, 2026, 4:02 PM
                    </p>
                  </div>
                  <div className="relative pb-4">
                    <span className="absolute -start-6 top-1 size-3 rounded-full u-background-color-primary-600" />
                    <p className="text-[12px] font-semibold">
                      Filters updated · v1.3
                    </p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      Dennis Cole · Jul 19, 2026, 11:20 AM
                    </p>
                  </div>
                  <div className="relative pb-4">
                    <span className="absolute -start-6 top-1 size-3 rounded-full u-background-color-info-500" />
                    <p className="text-[12px] font-semibold">
                      Scheduled for weekly delivery
                    </p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      System · Jul 15, 2026, 8:00 AM
                    </p>
                  </div>
                  <div className="relative">
                    <span className="absolute -start-6 top-1 size-3 rounded-full u-background-text-tertiary" />
                    <p className="text-[12px] font-semibold">
                      Report created · v1.0
                    </p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      Ritika Sharma · Jul 10, 2026, 9:41 AM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
                </Drawer>

      </>
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Orders"
      />
    </>
  );
};

export default OrderSummaryReport;
