import { useState } from "react";
import { Link } from "react-router-dom";
import Drawer from "../../../components/drawer/Drawer";
import Chart from "react-apexcharts";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  INVENTORY_GAUGES,
  SKU_SPARKS,
  categoryRadarOptions,
  categoryRadarSeries,
  inventoryGaugeOptions,
  productMatrixOptions,
  productMatrixSeries,
  skuSparkOptions,
} from "./charts/productPerformanceReportCharts";
import DatePicker from "../../../components/date-picker/DatePicker";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";

const ProductPerformanceReport = () => {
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
              Product Performance Report
            </h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              Sales volume, profitability &amp; lifecycle analysis across 248
              SKUs · Jul 1–20, 2026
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
            <button type="button" className="btn btn-outline !text-[12.5px]">
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <Link
              to={all_routes.productAdd}
              className="btn btn-primary !text-[12.5px]"
            >
              <i className="icon-plus text-[13px]" />
              Add Product
            </Link>
          </div>
        </div>
        {/* ============ KPI Strip ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="surface-card is-interactive p-4 animate-rise-in">
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-primary size-9">
                <i className="icon-dollar-sign text-[16px]" />
              </span>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-up-right text-[9px]" />
                8.6%
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              $1.18M
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Total Revenue
            </p>
          </div>
          <div className="surface-card is-interactive p-4 animate-rise-in">
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-success size-9">
                <i className="icon-trending-up text-[16px]" />
              </span>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-up-right text-[9px]" />
                2.4pt
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              34.2%
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Avg. Profit Margin
            </p>
          </div>
          <div className="surface-card is-interactive p-4 animate-rise-in">
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-info size-9">
                <i className="icon-boxes text-[16px]" />
              </span>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-up-right text-[9px]" />
                5.1%
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              24,680
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Units Sold
            </p>
          </div>
          <div className="surface-card is-interactive p-4 animate-rise-in">
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-accent size-9">
                <i className="icon-star text-[16px]" />
              </span>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-up-right text-[9px]" />
                0.1
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              4.6
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Avg. Rating
            </p>
          </div>
          <div className="surface-card is-interactive p-4 animate-rise-in">
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-neutral size-9">
                <i className="icon-rotate-ccw text-[16px]" />
              </span>
              <span className="badge-soft badge-danger">
                <i className="icon-arrow-down-right text-[9px]" />
                0.6pt
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              3.8%
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Return Rate
            </p>
          </div>
        </div>
        {/* ============ Quarterly Sales Goal &mdash; Milestone Progress ============ */}
        <div className="surface-card p-4 lg:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <span className="icon-chip is-primary size-10">
                <i className="icon-target text-[18px] leading-none" />
              </span>
              <div>
                <h2 className="font-display font-bold text-[15px]">
                  Q3 Revenue Goal Progress
                </h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                  $1.18M of $1.60M target · 42 days remaining in quarter
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-end">
                <p className="font-display font-bold text-[19px] leading-none">
                  73.8%
                </p>
                <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                  of target reached
                </p>
              </div>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-up-right text-[9px]" />
                On Pace
              </span>
            </div>
          </div>
          {/* Milestone progress bar with 25/50/75% dot markers */}
          <div className="relative pt-1 pb-2">
            <div className="relative h-2.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[73.8%] bg-[linear-gradient(90deg,var(--color-primary-500),var(--color-primary-600))]" />
            </div>
            <div className="absolute top-1 left-1/4 -translate-x-1/2">
              <span className="block size-3.5 rounded-full bg-[var(--surface-card)] border-2 border-solid border-[var(--color-primary-600)]" />
            </div>
            <div className="absolute top-1 left-1/2 -translate-x-1/2">
              <span className="block size-3.5 rounded-full bg-[var(--surface-card)] border-2 border-solid border-[var(--color-primary-600)]" />
            </div>
            <div className="absolute top-1 left-3/4 -translate-x-1/2">
              <span className="block size-3.5 rounded-full bg-[var(--surface-card)] border-2 border-solid border-[var(--color-primary-600)]" />
            </div>
            <div className="absolute top-0 left-[73.8%] [transform:translate(-50%,-2px)]">
              <span className="block size-4 rounded-full bg-[var(--color-primary-600)] shadow-[0_0_0_3px_var(--surface-card),0_0_0_4px_var(--color-primary-600)]" />
            </div>
          </div>
          <div className="relative mt-1.5 h-4 text-[10.5px] font-medium u-color-text-tertiary">
            <span className="absolute left-0">0%</span>
            <span className="absolute left-1/4 -translate-x-1/2">25%</span>
            <span className="absolute left-1/2 -translate-x-1/2">50%</span>
            <span className="absolute left-3/4 -translate-x-1/2">75%</span>
            <span className="absolute right-0">100%</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-4 border-t border-solid border-[var(--border-subtle)]">
            <div>
              <p className="text-[10.5px] uppercase tracking-wide u-color-text-tertiary">
                Run Rate Needed
              </p>
              <p className="font-display font-bold text-[14.5px] mt-1">
                $10.0K
                <span className="text-[11px] font-medium u-color-text-tertiary">
                  /day
                </span>
              </p>
            </div>
            <div>
              <p className="text-[10.5px] uppercase tracking-wide u-color-text-tertiary">
                Current Run Rate
              </p>
              <p className="font-display font-bold text-[14.5px] mt-1 text-[var(--color-success-600)]">
                $11.4K
                <span className="text-[11px] font-medium u-color-text-tertiary">
                  /day
                </span>
              </p>
            </div>
            <div>
              <p className="text-[10.5px] uppercase tracking-wide u-color-text-tertiary">
                Projected Finish
              </p>
              <p className="font-display font-bold text-[14.5px] mt-1">
                $1.66M
              </p>
            </div>
            <div>
              <p className="text-[10.5px] uppercase tracking-wide u-color-text-tertiary">
                Last Milestone Hit
              </p>
              <p className="font-display font-bold text-[14.5px] mt-1">
                50%{" "}
                <span className="text-[11px] font-medium u-color-text-tertiary">
                  · Jul 14
                </span>
              </p>
            </div>
          </div>
        </div>
        {/* ============ Secondary Metrics Strip ============ */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          <div className="surface-card p-3">
            <p className="text-[10.5px] uppercase tracking-wide u-color-text-tertiary flex items-center gap-1">
              <i className="icon-shopping-cart text-[11px]" />
              Avg. Order Value
            </p>
            <p className="font-display font-bold text-[15px] mt-1.5">$47.85</p>
          </div>
          <div className="surface-card p-3">
            <p className="text-[10.5px] uppercase tracking-wide u-color-text-tertiary flex items-center gap-1">
              <i className="icon-repeat text-[11px]" />
              Repeat Purchase Rate
            </p>
            <p className="font-display font-bold text-[15px] mt-1.5">31.2%</p>
          </div>
          <div className="surface-card p-3">
            <p className="text-[10.5px] uppercase tracking-wide u-color-text-tertiary flex items-center gap-1">
              <i className="icon-boxes text-[11px]" />
              SKUs Active
            </p>
            <p className="font-display font-bold text-[15px] mt-1.5">248</p>
          </div>
          <div className="surface-card p-3">
            <p className="text-[10.5px] uppercase tracking-wide u-color-text-tertiary flex items-center gap-1">
              <i className="icon-package-x text-[11px]" />
              Stockout SKUs
            </p>
            <p className="font-display font-bold text-[15px] mt-1.5 text-[var(--color-danger-600)]">
              6
            </p>
          </div>
          <div className="surface-card p-3">
            <p className="text-[10.5px] uppercase tracking-wide u-color-text-tertiary flex items-center gap-1">
              <i className="icon-truck text-[11px]" />
              Avg. Fulfillment
            </p>
            <p className="font-display font-bold text-[15px] mt-1.5">
              1.8 days
            </p>
          </div>
          <div className="surface-card p-3">
            <p className="text-[10.5px] uppercase tracking-wide u-color-text-tertiary flex items-center gap-1">
              <i className="icon-users text-[11px]" />
              New vs. Returning
            </p>
            <p className="font-display font-bold text-[15px] mt-1.5">
              44%{" "}
              <span className="text-[11px] font-medium u-color-text-tertiary">
                new
              </span>
            </p>
          </div>
        </div>
        {/* ============ Premium Toolbar ============ */}
        <div className="surface-card p-3 sticky top-2 z-30">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[220px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
              <input
                type="text"
                placeholder="Search products, SKU, or category…"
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
                  <i className="icon-list-checks text-[13px]" />
                  تاریخچه گزارش
                </a>
              </div>
            </div>
          </div>
        </div>
        {/* ============ 1. Product Performance Matrix (centerpiece) ============ */}
        <div className="surface-card p-4 lg:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
            <div>
              <h2 className="font-display font-bold text-[15px]">
                Product Performance Matrix
              </h2>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Ranked by sales volume · bar color = profit margin tier
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] u-color-text-tertiary">
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[var(--color-success-500)]" />
                High margin
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[var(--color-warning-500)]" />
                Mid
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[var(--color-danger-500)]" />
                کم
              </span>
            </div>
          </div>
          <Chart
            options={productMatrixOptions(palette)}
            series={productMatrixSeries(palette)}
            type="bar"
            height={400}
          />
        </div>
        {/* ============ 3. Product Lifecycle Timeline ============ */}
        <div className="surface-card p-4 lg:p-5">
          <h2 className="font-display font-bold text-[15px] mb-4">
            Product Lifecycle Timeline
          </h2>
          <div className="relative pt-2 pb-4">
            <div className="absolute left-0 right-0 top-[26px] h-1 rounded-full u-background-border-subtle" />
            <div className="absolute left-0 top-[26px] h-1 rounded-full w-full product-performance-lifecycle-gradient" />
            <div className="relative grid grid-cols-4 gap-2">
              <div>
                <div className="size-3 rounded-full mx-auto mb-3 bg-[var(--color-info-500)] shadow-[0_0_0_4px_var(--surface-card)]" />
                <p className="text-center text-[11.5px] font-semibold">
                  Launch
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                  <span className="badge-soft badge-info !text-[10.5px]">
                    Origin Ceramic Mug Set
                  </span>
                  <span className="badge-soft badge-info !text-[10.5px]">
                    Skyline Desk Lamp
                  </span>
                </div>
              </div>
              <div>
                <div className="size-3 rounded-full mx-auto mb-3 bg-[var(--color-success-500)] shadow-[0_0_0_4px_var(--surface-card)]" />
                <p className="text-center text-[11.5px] font-semibold">
                  رشد
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                  <span className="badge-soft badge-success !text-[10.5px]">
                    Drift Wireless Charger
                  </span>
                  <span className="badge-soft badge-success !text-[10.5px]">
                    Pulse Fitness Band
                  </span>
                  <span className="badge-soft badge-success !text-[10.5px]">
                    Nimbus Backpack
                  </span>
                </div>
              </div>
              <div>
                <div className="size-3 rounded-full mx-auto mb-3 bg-[var(--color-warning-500)] shadow-[0_0_0_4px_var(--surface-card)]" />
                <p className="text-center text-[11.5px] font-semibold">
                  Maturity
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                  <span className="badge-soft badge-warning !text-[10.5px]">
                    Smart Watch Ultra
                  </span>
                  <span className="badge-soft badge-warning !text-[10.5px]">
                    Aurora Headset
                  </span>
                  <span className="badge-soft badge-warning !text-[10.5px]">
                    Halo Smart Lamp
                  </span>
                </div>
              </div>
              <div>
                <div className="size-3 rounded-full mx-auto mb-3 bg-[var(--color-danger-500)] shadow-[0_0_0_4px_var(--surface-card)]" />
                <p className="text-center text-[11.5px] font-semibold">
                  Decline
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                  <span className="badge-soft badge-danger !text-[10.5px]">
                    Flex Resistance Set
                  </span>
                  <span className="badge-soft badge-danger !text-[10.5px]">
                    Terra Hiking Boots
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ============ 4 + 5: Profitability Grid & Category Radar ============ */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 surface-card !p-0 overflow-hidden">
            <div className="flex items-center justify-between p-4 pb-0">
              <h2 className="font-display font-bold text-[15px]">
                Product Profitability Grid
              </h2>
            </div>
            <div className="overflow-x-auto scroll-thin mt-3">
              <table className="data-table w-full min-w-[640px]">
                <thead>
                  <tr>
                    <th scope="col">
                      Product{" "}
                      <i className="icon-chevron-down text-[9px] ms-0.5" />
                    </th>
                    <th scope="col">هزینه</th>
                    <th scope="col">قیمت</th>
                    <th scope="col">حاشیه سود</th>
                    <th scope="col">Units Sold</th>
                    <th scope="col">Profit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-medium">Smart Watch Ultra</td>
                    <td className="u-color-text-tertiary">$112.00</td>
                    <td className="u-color-text-tertiary">$179.00</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <span className="w-16 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                          <span className="block h-full rounded-full w-[37%] bg-[var(--color-success-500)]" />
                        </span>
                        <span className="text-[11.5px] font-semibold">37%</span>
                      </div>
                    </td>
                    <td>3,420</td>
                    <td className="font-semibold">$68.7K</td>
                  </tr>
                  <tr>
                    <td className="font-medium">Aurora Headset</td>
                    <td className="u-color-text-tertiary">$64.00</td>
                    <td className="u-color-text-tertiary">$98.00</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <span className="w-16 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                          <span className="block h-full rounded-full w-[35%] bg-[var(--color-success-500)]" />
                        </span>
                        <span className="text-[11.5px] font-semibold">35%</span>
                      </div>
                    </td>
                    <td>2,910</td>
                    <td className="font-semibold">$49.9K</td>
                  </tr>
                  <tr>
                    <td className="font-medium">Drift Wireless Charger</td>
                    <td className="u-color-text-tertiary">$18.00</td>
                    <td className="u-color-text-tertiary">$39.00</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <span className="w-16 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                          <span className="block h-full rounded-full w-[27%] bg-[var(--color-warning-500)]" />
                        </span>
                        <span className="text-[11.5px] font-semibold">27%</span>
                      </div>
                    </td>
                    <td>3,100</td>
                    <td className="font-semibold">$32.6K</td>
                  </tr>
                  <tr>
                    <td className="font-medium">Cascade Jacket</td>
                    <td className="u-color-text-tertiary">$78.00</td>
                    <td className="u-color-text-tertiary">$129.00</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <span className="w-16 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                          <span className="block h-full rounded-full w-[22%] bg-[var(--color-warning-500)]" />
                        </span>
                        <span className="text-[11.5px] font-semibold">22%</span>
                      </div>
                    </td>
                    <td>1,860</td>
                    <td className="font-semibold">$21.4K</td>
                  </tr>
                  <tr>
                    <td className="font-medium">Pulse Fitness Band</td>
                    <td className="u-color-text-tertiary">$26.00</td>
                    <td className="u-color-text-tertiary">$59.00</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <span className="w-16 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                          <span className="block h-full rounded-full w-[31%] bg-[var(--color-success-500)]" />
                        </span>
                        <span className="text-[11.5px] font-semibold">31%</span>
                      </div>
                    </td>
                    <td>2,680</td>
                    <td className="font-semibold">$32.3K</td>
                  </tr>
                  <tr>
                    <td className="font-medium">Flex Resistance Set</td>
                    <td className="u-color-text-tertiary">$21.00</td>
                    <td className="u-color-text-tertiary">$40.00</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <span className="w-16 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                          <span className="block h-full rounded-full u-width-18_background-color-danger-500" />
                        </span>
                        <span className="text-[11.5px] font-semibold">18%</span>
                      </div>
                    </td>
                    <td>1,120</td>
                    <td className="font-semibold">$8.5K</td>
                  </tr>
                  <tr>
                    <td className="font-medium">Nimbus Backpack</td>
                    <td className="u-color-text-tertiary">$34.00</td>
                    <td className="u-color-text-tertiary">$59.00</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <span className="w-16 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                          <span className="block h-full rounded-full w-[29%] bg-[var(--color-success-500)]" />
                        </span>
                        <span className="text-[11.5px] font-semibold">29%</span>
                      </div>
                    </td>
                    <td>1,480</td>
                    <td className="font-semibold">$18.0K</td>
                  </tr>
                  <tr>
                    <td className="font-medium">Halo Smart Lamp</td>
                    <td className="u-color-text-tertiary">$29.00</td>
                    <td className="u-color-text-tertiary">$49.00</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <span className="w-16 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                          <span className="block h-full rounded-full w-[24%] bg-[var(--color-warning-500)]" />
                        </span>
                        <span className="text-[11.5px] font-semibold">24%</span>
                      </div>
                    </td>
                    <td>980</td>
                    <td className="font-semibold">$11.8K</td>
                  </tr>
                  <tr>
                    <td className="font-medium">Velora Sunglasses</td>
                    <td className="u-color-text-tertiary">$16.00</td>
                    <td className="u-color-text-tertiary">$45.00</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <span className="w-16 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                          <span className="block h-full rounded-full w-[33%] bg-[var(--color-success-500)]" />
                        </span>
                        <span className="text-[11.5px] font-semibold">33%</span>
                      </div>
                    </td>
                    <td>760</td>
                    <td className="font-semibold">$11.4K</td>
                  </tr>
                  <tr>
                    <td className="font-medium">Terra Hiking Boots</td>
                    <td className="u-color-text-tertiary">$52.00</td>
                    <td className="u-color-text-tertiary">$89.00</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <span className="w-16 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                          <span className="block h-full rounded-full w-[16%] bg-[var(--color-danger-500)]" />
                        </span>
                        <span className="text-[11.5px] font-semibold">16%</span>
                      </div>
                    </td>
                    <td>640</td>
                    <td className="font-semibold">$9.5K</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="surface-card p-4 lg:p-5">
            <h2 className="font-display font-bold text-[15px] mb-1">
              Category Comparison
            </h2>
            <p className="text-[11.5px] mb-2 u-color-text-tertiary">
              Revenue, growth, returns &amp; rating index
            </p>
            <Chart
              options={categoryRadarOptions(palette)}
              series={categoryRadarSeries}
              type="radar"
              height={320}
            />
          </div>
        </div>
        {/* ============ 6. SKU Performance ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="p-4 pb-0">
            <h2 className="font-display font-bold text-[15px]">
              SKU Performance
            </h2>
          </div>
          <div className="overflow-x-auto scroll-thin mt-3">
            <table className="data-table w-full min-w-[760px]">
              <thead>
                <tr>
                  <th scope="col">SKU</th>
                  <th scope="col">محصول</th>
                  <th scope="col">Units (7d)</th>
                  <th scope="col">روند</th>
                  <th scope="col">موجودی</th>
                  <th scope="col">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="u-color-text-tertiary">SKU-48120</td>
                  <td className="font-medium">Smart Watch Ultra</td>
                  <td>412</td>
                  <td className="w-28">
                    <Chart
                      options={skuSparkOptions(palette, SKU_SPARKS[0].tone)}
                      series={[{ data: SKU_SPARKS[0].data }]}
                      type="area"
                      height={36}
                    />
                  </td>
                  <td>312</td>
                  <td>
                    <span className="badge-soft badge-success">
                      Trending Up
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="u-color-text-tertiary">SKU-32209</td>
                  <td className="font-medium">Cascade Jacket</td>
                  <td>96</td>
                  <td className="w-28">
                    <Chart
                      options={skuSparkOptions(palette, SKU_SPARKS[1].tone)}
                      series={[{ data: SKU_SPARKS[1].data }]}
                      type="area"
                      height={36}
                    />
                  </td>
                  <td>18</td>
                  <td>
                    <span className="badge-soft badge-warning">Slowing</span>
                  </td>
                </tr>
                <tr>
                  <td className="u-color-text-tertiary">SKU-19044</td>
                  <td className="font-medium">Halo Smart Lamp</td>
                  <td>203</td>
                  <td className="w-28">
                    <Chart
                      options={skuSparkOptions(palette, SKU_SPARKS[2].tone)}
                      series={[{ data: SKU_SPARKS[2].data }]}
                      type="area"
                      height={36}
                    />
                  </td>
                  <td>156</td>
                  <td>
                    <span className="badge-soft badge-success">
                      Trending Up
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="u-color-text-tertiary">SKU-90441</td>
                  <td className="font-medium">Drift Wireless Charger</td>
                  <td>388</td>
                  <td className="w-28">
                    <Chart
                      options={skuSparkOptions(palette, SKU_SPARKS[3].tone)}
                      series={[{ data: SKU_SPARKS[3].data }]}
                      type="area"
                      height={36}
                    />
                  </td>
                  <td>240</td>
                  <td>
                    <span className="badge-soft badge-success">
                      Trending Up
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="u-color-text-tertiary">SKU-77310</td>
                  <td className="font-medium">Flex Resistance Set</td>
                  <td>52</td>
                  <td className="w-28">
                    <Chart
                      options={skuSparkOptions(palette, SKU_SPARKS[4].tone)}
                      series={[{ data: SKU_SPARKS[4].data }]}
                      type="area"
                      height={36}
                    />
                  </td>
                  <td>0</td>
                  <td>
                    <span className="badge-soft badge-danger">
                      ناموجود
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="u-color-text-tertiary">SKU-60218</td>
                  <td className="font-medium">Pulse Fitness Band</td>
                  <td>276</td>
                  <td className="w-28">
                    <Chart
                      options={skuSparkOptions(palette, SKU_SPARKS[5].tone)}
                      series={[{ data: SKU_SPARKS[5].data }]}
                      type="area"
                      height={36}
                    />
                  </td>
                  <td>190</td>
                  <td>
                    <span className="badge-soft badge-success">
                      Trending Up
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="u-color-text-tertiary">SKU-55671</td>
                  <td className="font-medium">Nimbus Backpack</td>
                  <td>168</td>
                  <td className="w-28">
                    <Chart
                      options={skuSparkOptions(palette, SKU_SPARKS[6].tone)}
                      series={[{ data: SKU_SPARKS[6].data }]}
                      type="area"
                      height={36}
                    />
                  </td>
                  <td>92</td>
                  <td>
                    <span className="badge-soft badge-success">
                      Trending Up
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="u-color-text-tertiary">SKU-40982</td>
                  <td className="font-medium">Halo Smart Lamp</td>
                  <td>142</td>
                  <td className="w-28">
                    <Chart
                      options={skuSparkOptions(palette, SKU_SPARKS[7].tone)}
                      series={[{ data: SKU_SPARKS[7].data }]}
                      type="area"
                      height={36}
                    />
                  </td>
                  <td>110</td>
                  <td>
                    <span className="badge-soft badge-neutral">پایدار</span>
                  </td>
                </tr>
                <tr>
                  <td className="u-color-text-tertiary">SKU-28815</td>
                  <td className="font-medium">Velora Sunglasses</td>
                  <td>84</td>
                  <td className="w-28">
                    <Chart
                      options={skuSparkOptions(palette, SKU_SPARKS[8].tone)}
                      series={[{ data: SKU_SPARKS[8].data }]}
                      type="area"
                      height={36}
                    />
                  </td>
                  <td>65</td>
                  <td>
                    <span className="badge-soft badge-warning">Slowing</span>
                  </td>
                </tr>
                <tr>
                  <td className="u-color-text-tertiary">SKU-71203</td>
                  <td className="font-medium">Terra Hiking Boots</td>
                  <td>58</td>
                  <td className="w-28">
                    <Chart
                      options={skuSparkOptions(palette, SKU_SPARKS[9].tone)}
                      series={[{ data: SKU_SPARKS[9].data }]}
                      type="area"
                      height={36}
                    />
                  </td>
                  <td>34</td>
                  <td>
                    <span className="badge-soft badge-warning">Slowing</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* ============ 7. AI Product Suggestions ============ */}
        <div className="surface-card p-4 lg:p-5 product-performance-tint-gradient">
          <div className="flex items-center gap-2 mb-4">
            <span className="icon-chip is-primary size-8">
              <i className="icon-sparkles text-[15px]" />
            </span>
            <h2 className="font-display font-bold text-[15px]">
              AI Product Suggestions
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl p-4 u-background-surface-sunken_border-1px-solid-border-subtle">
              <span className="icon-chip is-primary size-9 mb-3">
                <i className="icon-package-plus text-[16px]" />
              </span>
              <p className="font-semibold text-[13px] mb-1">
                Bundle Aurora Headset with Smart Watch Ultra
              </p>
              <p className="text-[12px] mb-3 u-color-text-tertiary">
                Frequently purchased together — potential +8% AOV uplift.
              </p>
              <button type="button" className="btn btn-ghost !text-[12px]">
                Apply Suggestion
              </button>
            </div>
            <div className="rounded-xl p-4 u-background-surface-sunken_border-1px-solid-border-subtle">
              <span className="icon-chip is-warning size-9 mb-3">
                <i className="icon-tag text-[16px]" />
              </span>
              <p className="font-semibold text-[13px] mb-1">
                Reprice Flex Resistance Set
              </p>
              <p className="text-[12px] mb-3 u-color-text-tertiary">
                Margin is 18% below category avg — recommend +$4 price
                adjustment.
              </p>
              <button type="button" className="btn btn-ghost !text-[12px]">
                Apply Suggestion
              </button>
            </div>
            <div className="rounded-xl p-4 u-background-surface-sunken_border-1px-solid-border-subtle">
              <span className="icon-chip is-success size-9 mb-3">
                <i className="icon-repeat text-[16px]" />
              </span>
              <p className="font-semibold text-[13px] mb-1">
                Restock Drift Wireless Charger
              </p>
              <p className="text-[12px] mb-3 u-color-text-tertiary">
                Demand outpacing supply by 21% — forecast stockout in 9 days.
              </p>
              <button type="button" className="btn btn-ghost !text-[12px]">
                Apply Suggestion
              </button>
            </div>
          </div>
        </div>
        {/* ============ 10. Inventory Health ============ */}
        <div className="surface-card p-4 lg:p-5">
          <h2 className="font-display font-bold text-[15px] mb-3">
            Inventory Health — Top Products
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-xl p-3 text-center u-background-surface-sunken_border-1px-solid-border-subtle">
              <Chart
                options={inventoryGaugeOptions(palette, INVENTORY_GAUGES[0].tone)}
                series={[INVENTORY_GAUGES[0].value]}
                type="radialBar"
                height={120}
              />
              <p className="text-[12px] font-semibold mt-1 truncate">
                Smart Watch Ultra
              </p>
              <p className="text-[10.5px] u-color-text-tertiary">
                312 in stock
              </p>
            </div>
            <div className="rounded-xl p-3 text-center u-background-surface-sunken_border-1px-solid-border-subtle">
              <Chart
                options={inventoryGaugeOptions(palette, INVENTORY_GAUGES[1].tone)}
                series={[INVENTORY_GAUGES[1].value]}
                type="radialBar"
                height={120}
              />
              <p className="text-[12px] font-semibold mt-1 truncate">
                Aurora Headset
              </p>
              <p className="text-[10.5px] u-color-text-tertiary">
                204 in stock
              </p>
            </div>
            <div className="rounded-xl p-3 text-center u-background-surface-sunken_border-1px-solid-border-subtle">
              <Chart
                options={inventoryGaugeOptions(palette, INVENTORY_GAUGES[2].tone)}
                series={[INVENTORY_GAUGES[2].value]}
                type="radialBar"
                height={120}
              />
              <p className="text-[12px] font-semibold mt-1 truncate">
                Drift Wireless Charger
              </p>
              <p className="text-[10.5px] u-color-text-tertiary">
                240 in stock
              </p>
            </div>
            <div className="rounded-xl p-3 text-center u-background-surface-sunken_border-1px-solid-border-subtle">
              <Chart
                options={inventoryGaugeOptions(palette, INVENTORY_GAUGES[3].tone)}
                series={[INVENTORY_GAUGES[3].value]}
                type="radialBar"
                height={120}
              />
              <p className="text-[12px] font-semibold mt-1 truncate">
                Flex Resistance Set
              </p>
              <p className="text-[10.5px] u-color-text-tertiary">0 in stock</p>
            </div>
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
              <div className="flex items-center rounded-md overflow-hidden text-[10.5px] font-semibold u-border-1px-solid-border-subtle">
                <button
                  type="button"
                  className="px-2 py-1 bg-[var(--color-primary-600)] text-[#fff]"
                >
                  AND
                </button>
                <button type="button" className="px-2 py-1">
                  OR
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <div className="grid grid-cols-3 gap-1.5">
                <Select
                  inputId="salesecommerce_productPerformanceReport_1"
                  options={[
                    { value: "Revenue", label: "Revenue" },
                    { value: "Margin %", label: "Margin %" },
                    { value: "Units Sold", label: "Units Sold" },
                    { value: "Rating", label: "Rating" },
                    { value: "Category", label: "Category" },
                  ]}
                  defaultValue="Revenue"
                />
                <Select
                  inputId="salesecommerce_productPerformanceReport_2"
                  options={[
                    { value: "is greater than", label: "is greater than" },
                    { value: "is less than", label: "is less than" },
                    { value: "equals", label: "equals" },
                    { value: "contains", label: "contains" },
                  ]}
                  defaultValue="is greater than"
                />
                <input
                  type="text"
                  placeholder="مقدار"
                  className="py-1.5 px-2 rounded-md text-[11.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <Select
                  inputId="salesecommerce_productPerformanceReport_3"
                  options={[
                    { value: "Category", label: "Category" },
                    { value: "Revenue", label: "Revenue" },
                    { value: "Margin %", label: "Margin %" },
                  ]}
                  defaultValue="Category"
                />
                <Select
                  inputId="salesecommerce_productPerformanceReport_4"
                  options={[
                    { value: "equals", label: "equals" },
                    { value: "contains", label: "contains" },
                  ]}
                  defaultValue="equals"
                />
                <input
                  type="text"
                  placeholder="مقدار"
                  className="py-1.5 px-2 rounded-md text-[11.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
              </div>
            </div>
            <button
              type="button"
              className="btn btn-outline !text-[11.5px] mt-2 w-full"
              data-add-filter-condition=""
            >
              <i className="icon-plus text-[12px]" />
              Add Condition
            </button>
          </div>
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
              Group By
            </p>
            <Select
              inputId="salesecommerce_productPerformanceReport_5"
              options={[
                { value: "Category", label: "Category" },
                { value: "Brand", label: "Brand" },
                { value: "Lifecycle Stage", label: "Lifecycle Stage" },
                { value: "Region", label: "Region" },
                { value: "None", label: "None" },
              ]}
              defaultValue="Category"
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
                <i className="icon-plus text-[9px]" />
                Save current as new view
              </button>
            </div>
          </div>
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
              Compare Periods
            </p>
            <label className="flex items-center justify-between text-[12.5px] mb-2">
              <span>Enable comparison</span>
              <input
                type="checkbox"
                className="size-4 rounded u-accent-color-color-primary-600"
              />
            </label>
            <div className="grid grid-cols-2 gap-2">
              <DatePicker
                className="w-full py-1.5 px-2 rounded-md text-[11.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                defaultValue="01-06-2026"
              />
              <DatePicker
                className="w-full py-1.5 px-2 rounded-md text-[11.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                defaultValue="20-06-2026"
              />
            </div>
            <p className="text-[10.5px] mt-1 u-color-text-tertiary">
              Period B, compared against Jul 1–20, 2026
            </p>
          </div>
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
              Pivot View
            </p>
            <label className="flex items-center justify-between text-[12.5px]">
              <span>Enable pivot table layout</span>
              <input
                type="checkbox"
                className="size-4 rounded u-accent-color-color-primary-600"
              />
            </label>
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

      {/* ============ Right Information Drawer (Insights) ============ */}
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
          <div className="flex items-center gap-1 px-3 pt-3 border-b overflow-x-auto scroll-thin u-border-color-border-subtle">
            <button
              type="button"
              data-tab-trigger="summary"
              role="tab"
              onClick={() => setInfoTab("summary")}
              className={`${infoTab === "summary" ? "active " : ""}px-3 py-2 text-[12px] font-semibold rounded-t-md whitespace-nowrap`}
            >
              خلاصه هوش مصنوعی
            </button>
            <button
              type="button"
              data-tab-trigger="notes"
              role="tab"
              onClick={() => setInfoTab("notes")}
              className={`${infoTab === "notes" ? "active " : ""}px-3 py-2 text-[12px] font-semibold rounded-t-md whitespace-nowrap`}
            >
              یادداشت‌ها
            </button>
            <button
              type="button"
              data-tab-trigger="attachments"
              role="tab"
              onClick={() => setInfoTab("attachments")}
              className={`${infoTab === "attachments" ? "active " : ""}px-3 py-2 text-[12px] font-semibold rounded-t-md whitespace-nowrap`}
            >
              پیوست‌ها
            </button>
            <button
              type="button"
              data-tab-trigger="comments"
              role="tab"
              onClick={() => setInfoTab("comments")}
              className={`${infoTab === "comments" ? "active " : ""}px-3 py-2 text-[12px] font-semibold rounded-t-md whitespace-nowrap`}
            >
              نظرات
            </button>
            <button
              type="button"
              data-tab-trigger="history"
              role="tab"
              onClick={() => setInfoTab("history")}
              className={`${infoTab === "history" ? "active " : ""}px-3 py-2 text-[12px] font-semibold rounded-t-md whitespace-nowrap`}
            >
              تاریخچه
            </button>
          </div>
          <div className="flex-1 overflow-y-auto scroll-thin p-4">
            <div
              data-tab-panel="summary"
              id="pprAiSummary"
              role="tabpanel"
              hidden={infoTab !== "summary"}
              className="space-y-4"
            >
              <p className="text-[12.5px] leading-relaxed u-color-text-secondary">
                Product performance improved broadly this period, with
                Electronics driving the bulk of revenue growth. Smart Watch
                Ultra and Drift Wireless Charger together account for 26% of
                total revenue, while profit margins across the Fashion category
                continue to compress due to rising input costs. Three products —
                including Flex Resistance Set — are showing early decline
                signals and warrant a pricing or bundling response.
              </p>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5 p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                  <span className="grid place-items-center size-7 rounded-md shrink-0 badge-solid-success">
                    <i className="icon-trending-up text-[13px]" />
                  </span>
                  <p className="text-[12px]">
                    Revenue up <strong>12%</strong>, driven primarily by the
                    Electronics category.
                  </p>
                </div>
                <div className="flex items-start gap-2.5 p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                  <span className="grid place-items-center size-7 rounded-md shrink-0 badge-solid-warning">
                    <i className="icon-alert-triangle text-[13px]" />
                  </span>
                  <p className="text-[12px]">
                    Fashion margins down <strong>2.4pt</strong>{" "}
                    quarter-over-quarter — review supplier costs.
                  </p>
                </div>
                <div className="flex items-start gap-2.5 p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                  <span className="grid place-items-center size-7 rounded-md shrink-0 badge-solid-primary">
                    <i className="icon-package-plus text-[13px]" />
                  </span>
                  <p className="text-[12px]">
                    Bundling opportunity detected between top 2 Electronics
                    SKUs.
                  </p>
                </div>
                <div className="flex items-start gap-2.5 p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                  <span className="grid place-items-center size-7 rounded-md shrink-0 badge-solid-danger">
                    <i className="icon-package-x text-[13px]" />
                  </span>
                  <p className="text-[12px]">
                    Flex Resistance Set at risk of stockout with declining
                    demand.
                  </p>
                </div>
              </div>
            </div>
            <div
              data-tab-panel="notes"
              id="pprAiNotes"
              role="tabpanel"
              hidden={infoTab !== "notes"}
              className="space-y-3"
            >
              <div className="p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <p className="text-[12px]">
                  Flag Cascade Jacket for markdown review before end of season.
                </p>
                <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                  Priya Nair · Jul 19, 2026
                </p>
              </div>
              <div className="p-3 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <p className="text-[12px]">
                  Confirmed with supplier — charger restock lands Jul 28.
                </p>
                <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                  Marcus Lee · Jul 17, 2026
                </p>
              </div>
              <textarea
                rows={3}
                placeholder="Add a note…"
                className="w-full p-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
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
              id="pprAiAttachments"
              role="tabpanel"
              hidden={infoTab !== "attachments"}
              className="space-y-3"
            >
              <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="grid place-items-center size-9 rounded-md badge-solid-danger">
                  <i className="icon-file-text text-[15px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-medium truncate">
                    product-performance-q2.pdf
                  </p>
                  <p className="text-[10.5px] u-color-text-tertiary">2.4 MB</p>
                </div>
                <button
                  type="button"
                  className="header-icon-btn !size-7"
                  aria-label="دانلود"
                >
                  <i className="icon-download text-[13px]" />
                </button>
              </div>
              <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="grid place-items-center size-9 rounded-md badge-solid-success">
                  <i className="icon-file-spreadsheet text-[15px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-medium truncate">
                    sku-margins-raw.xlsx
                  </p>
                  <p className="text-[10.5px] u-color-text-tertiary">890 KB</p>
                </div>
                <button
                  type="button"
                  className="header-icon-btn !size-7"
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
                بارگذاری فایل
              </button>
            </div>
            <div
              data-tab-panel="comments"
              id="pprAiComments"
              role="tabpanel"
              hidden={infoTab !== "comments"}
              className="space-y-4"
            >
              <div className="flex items-start gap-2.5">
                <span className="icon-chip is-primary size-8 shrink-0 text-[11px] font-bold">
                  PN
                </span>
                <div className="min-w-0 flex-1 rounded-lg p-2.5 u-background-surface-sunken_border-1px-solid-border-subtle">
                  <p className="text-[11.5px] font-semibold">Priya Nair</p>
                  <p className="text-[12px] mt-0.5">
                    Margins on Fashion are worth a deeper drill-down next cycle.
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    Jul 20, 2026 · 9:14 AM
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="icon-chip is-accent size-8 shrink-0 text-[11px] font-bold">
                  ML
                </span>
                <div className="min-w-0 flex-1 rounded-lg p-2.5 u-background-surface-sunken_border-1px-solid-border-subtle">
                  <p className="text-[11.5px] font-semibold">Marcus Lee</p>
                  <p className="text-[12px] mt-0.5">
                    Agreed, adding it to next week's review agenda.
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    Jul 20, 2026 · 10:02 AM
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Write a comment…"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
                <button
                  type="button"
                  className="header-icon-btn"
                  aria-label="ارسال"
                >
                  <i className="icon-send text-[14px]" />
                </button>
              </div>
            </div>
            <div
              data-tab-panel="history"
              id="pprAiHistory"
              role="tabpanel"
              hidden={infoTab !== "history"}
              className="space-y-4"
            >
              <div className="relative ps-5 space-y-4">
                <div className="absolute left-[5px] top-1 bottom-1 w-px u-background-border-subtle" />
                <div className="relative">
                  <span className="absolute -left-5 top-1 size-2.5 rounded-full u-background-color-primary-600" />
                  <p className="text-[12px] font-medium">
                    Report regenerated with Jul 1–20 range
                  </p>
                  <p className="text-[10.5px] u-color-text-tertiary">
                    Today, 8:02 AM
                  </p>
                </div>
                <div className="relative">
                  <span className="absolute -left-5 top-1 size-2.5 rounded-full u-background-color-neutral-400" />
                  <p className="text-[12px] font-medium">
                    Viewed by Marcus Lee
                  </p>
                  <p className="text-[10.5px] u-color-text-tertiary">
                    Jul 20, 2026, 10:00 AM
                  </p>
                </div>
                <div className="relative">
                  <span className="absolute -left-5 top-1 size-2.5 rounded-full u-background-color-neutral-400" />
                  <p className="text-[12px] font-medium">
                    Filters saved as "My Q3 View"
                  </p>
                  <p className="text-[10.5px] u-color-text-tertiary">
                    Jul 19, 2026, 4:41 PM
                  </p>
                </div>
                <div className="relative">
                  <span className="absolute -left-5 top-1 size-2.5 rounded-full u-background-color-neutral-400" />
                  <p className="text-[12px] font-medium">Report created</p>
                  <p className="text-[10.5px] u-color-text-tertiary">
                    Jul 1, 2026, 9:00 AM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
            </Drawer>

    </>
  );
};

export default ProductPerformanceReport;
