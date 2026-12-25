import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ExportModal from "../../../components/import-export/ExportModal";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";

const PERIODS = ["This Month", "This Quarter", "This Year", "Custom Range"];

const Pipeline = () => {
  const [period, setPeriod] = useState("This Quarter");
  const [exportOpen, setExportOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="قیف فروش" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">Sales Pipeline</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              End-to-end visibility from lead to close · $1.84M in active pipeline
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setExportOpen(true)}>
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <div className="hs-dropdown [--placement:bottom-end] relative">
              <button
                type="button"
                className="hs-dropdown-toggle btn btn-outline !text-[12.5px]"
                aria-haspopup="menu"
                aria-expanded="false"
              >
                <i className="icon-calendar text-[13px]" />
                {period}
                <i className="icon-chevron-down text-[9px] opacity-70" />
              </button>
              <div
                className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-2 w-44 surface-card p-1.5 z-50"
                role="menu"
                aria-orientation="vertical"
              >
                {PERIODS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`w-full flex items-center px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start${option === period ? " u-color-color-primary-600" : ""}`}
                    onClick={() => setPeriod(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="surface-card !p-0 overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-6">
            <div className="p-4 border-e u-border-color-border-subtle">
              <div className="flex items-center justify-between mb-2.5">
                <span className="size-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-[14px] -skew-x-6">
                  <i className="icon-layers" />
                </span>
                <span className="badge-soft badge-success !text-[10px] !py-0 !px-1.5">
                  <i className="icon-arrow-up-right text-[8px]" />
                  7.4%
                </span>
              </div>
              <p className="text-[18px] font-display font-bold leading-none">$1.84M</p>
              <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">Pipeline Value</p>
            </div>
            <div className="p-4 lg:border-e u-border-color-border-subtle">
              <div className="flex items-center justify-between mb-2.5">
                <span className="size-8 rounded-lg bg-info/10 text-info flex items-center justify-center text-[14px] -skew-x-6">
                  <i className="icon-scale" />
                </span>
                <span className="badge-soft badge-success !text-[10px] !py-0 !px-1.5">
                  <i className="icon-arrow-up-right text-[8px]" />
                  5.1%
                </span>
              </div>
              <p className="text-[18px] font-display font-bold leading-none">$680K</p>
              <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">Weighted Forecast</p>
            </div>
            <div className="p-4 border-e u-border-color-border-subtle">
              <div className="flex items-center justify-between mb-2.5">
                <span className="size-8 rounded-lg bg-success/10 text-success flex items-center justify-center text-[14px] -skew-x-6">
                  <i className="icon-percent" />
                </span>
                <span className="badge-soft badge-success !text-[10px] !py-0 !px-1.5">
                  <i className="icon-arrow-up-right text-[8px]" />
                  2.3%
                </span>
              </div>
              <p className="text-[18px] font-display font-bold leading-none">18.4%</p>
              <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">نرخ تبدیل</p>
            </div>
            <div className="p-4 lg:border-e u-border-color-border-subtle">
              <div className="flex items-center justify-between mb-2.5">
                <span className="size-8 rounded-lg bg-accent/10 text-accent flex items-center justify-center text-[14px] -skew-x-6">
                  <i className="icon-dollar-sign" />
                </span>
                <span className="badge-soft badge-danger !text-[10px] !py-0 !px-1.5">
                  <i className="icon-arrow-down-right text-[8px]" />
                  1.6%
                </span>
              </div>
              <p className="text-[18px] font-display font-bold leading-none">$28.7K</p>
              <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">Avg. Deal Size</p>
            </div>
            <div className="p-4 border-e u-border-color-border-subtle">
              <div className="flex items-center justify-between mb-2.5">
                <span className="size-8 rounded-lg bg-warning/10 text-warning flex items-center justify-center text-[14px] -skew-x-6">
                  <i className="icon-timer" />
                </span>
                <span className="badge-soft badge-danger !text-[10px] !py-0 !px-1.5">
                  <i className="icon-arrow-down-right text-[8px]" />
                  0.9d
                </span>
              </div>
              <p className="text-[18px] font-display font-bold leading-none">18.4d</p>
              <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">Avg. Deal Aging</p>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-2.5">
                <span className="size-8 rounded-lg bg-gray-700/10 text-gray-700 flex items-center justify-center text-[14px] -skew-x-6">
                  <i className="icon-alert-triangle" />
                </span>
                <span className="badge-soft badge-warning !text-[10px] !py-0 !px-1.5">رصد</span>
              </div>
              <p className="text-[18px] font-display font-bold leading-none u-color-color-danger-600">9 deals</p>
              <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">Stalled 14d+</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">Sales Funnel</h2>
              <span className="badge-soft badge-primary !text-[10.5px]">6.7% end-to-end</span>
            </div>
            <div className="funnel-wrap">
              <div className="funnel-row">
                <div className="funnel-bar w-[100%] bg-[var(--color-primary-700)]">
                  <span className="funnel-bar-label">سرنخ‌ها</span>
                  <span className="funnel-bar-value">1,842</span>
                </div>
              </div>
              <p className="text-[10px] text-center my-0.5 u-color-text-tertiary">
                65% advance <i className="icon-arrow-down text-[9px]" />
              </p>
              <div className="funnel-row">
                <div className="funnel-bar u-width-84_background-color-primary-600">
                  <span className="funnel-bar-label">Contacted</span>
                  <span className="funnel-bar-value">1,204</span>
                </div>
              </div>
              <p className="text-[10px] text-center my-0.5 u-color-text-tertiary">
                52% advance <i className="icon-arrow-down text-[9px]" />
              </p>
              <div className="funnel-row">
                <div className="funnel-bar u-width-62_background-color-primary-500">
                  <span className="funnel-bar-label">واجد شرایط</span>
                  <span className="funnel-bar-value">628</span>
                </div>
              </div>
              <p className="text-[10px] text-center my-0.5 u-color-text-tertiary">
                51% advance <i className="icon-arrow-down text-[9px]" />
              </p>
              <div className="funnel-row">
                <div className="funnel-bar w-[41%] bg-[var(--color-primary-400)]">
                  <span className="funnel-bar-label">پیشنهاد</span>
                  <span className="funnel-bar-value">318</span>
                </div>
              </div>
              <p className="text-[10px] text-center my-0.5 u-color-text-tertiary">
                62% advance <i className="icon-arrow-down text-[9px]" />
              </p>
              <div className="funnel-row">
                <div className="funnel-bar w-[28%] bg-[var(--color-accent-500)]">
                  <span className="funnel-bar-label">مذاکره</span>
                  <span className="funnel-bar-value">198</span>
                </div>
              </div>
              <p className="text-[10px] text-center my-0.5 u-color-text-tertiary">
                63% advance <i className="icon-arrow-down text-[9px]" />
              </p>
              <div className="funnel-row">
                <div className="funnel-bar u-width-18_background-color-success-500">
                  <span className="funnel-bar-label">برنده</span>
                  <span className="funnel-bar-value">124</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t u-border-color-border-subtle">
              <div>
                <p className="text-[10.5px] u-color-text-tertiary">Biggest Drop-off</p>
                <p className="text-[13px] font-display font-bold mt-0.5 u-color-color-danger-600">
                  Contacted → Qualified
                </p>
              </div>
              <div>
                <p className="text-[10.5px] u-color-text-tertiary">Lead-to-Win</p>
                <p className="text-[13px] font-display font-bold mt-0.5">6.7%</p>
              </div>
              <div>
                <p className="text-[10.5px] u-color-text-tertiary">vs. Last Quarter</p>
                <p className="text-[13px] font-display font-bold mt-0.5 u-color-color-success-600">+1.2 pts</p>
              </div>
            </div>
          </div>
          <div className="xl:col-span-7 space-y-4">
            <div className="surface-card p-4">
              <div className="flex items-center justify-between mb-3.5">
                <p className="text-[12.5px] font-display font-bold">Stage Velocity</p>
                <span className="text-[10.5px] u-color-text-tertiary">Avg. days in stage</span>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] w-24 shrink-0 u-color-text-tertiary">Contacted</span>
                  <div className="h-1.5 flex-1 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[32%] bg-[var(--color-primary-400)]" />
                  </div>
                  <span className="text-[11px] font-semibold w-14 text-end">3.2 days</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] w-24 shrink-0 u-color-text-tertiary">واجد شرایط</span>
                  <div className="h-1.5 flex-1 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[48%] bg-[var(--color-info-500)]" />
                  </div>
                  <span className="text-[11px] font-semibold w-14 text-end">4.8 days</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] w-24 shrink-0 u-color-text-tertiary">پیشنهاد</span>
                  <div className="h-1.5 flex-1 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[78%] bg-[var(--color-accent-500)]" />
                  </div>
                  <span className="text-[11px] font-semibold w-14 text-end">7.8 days</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] w-24 shrink-0 u-color-text-tertiary">مذاکره</span>
                  <div className="h-1.5 flex-1 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[26%] bg-[var(--color-warning-500)]" />
                  </div>
                  <span className="text-[11px] font-semibold w-14 text-end">2.6 days</span>
                </div>
              </div>
            </div>
            <div className="surface-card p-4">
              <p className="text-[12.5px] font-display font-bold mb-3.5">Revenue by Stage</p>
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] w-24 shrink-0 u-color-text-tertiary">پیشنهاد</span>
                  <div className="h-1.5 flex-1 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[62%] bg-[var(--color-primary-400)]" />
                  </div>
                  <span className="text-[11px] font-semibold w-14 text-end">$512K</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] w-24 shrink-0 u-color-text-tertiary">مذاکره</span>
                  <div className="h-1.5 flex-1 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-width-41_background-color-accent-500" />
                  </div>
                  <span className="text-[11px] font-semibold w-14 text-end">$338K</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] w-24 shrink-0 u-color-text-tertiary">برنده</span>
                  <div className="h-1.5 flex-1 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[50%] bg-[var(--color-success-500)]" />
                  </div>
                  <span className="text-[11px] font-semibold w-14 text-end">$412K</span>
                </div>
              </div>
            </div>
            <div className="surface-card p-4">
              <div className="flex items-center justify-between mb-3.5">
                <p className="text-[12.5px] font-display font-bold">Pipeline by Owner</p>
                <Link to={all_routes.team} className="text-[11px] font-semibold u-color-color-primary-600">
                  View team
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-21.jpg"
                    className="size-8 rounded-full"
                    alt="Wei Chen, pipeline owner"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-semibold truncate">Wei Chen</p>
                    <p className="text-[10.5px] u-color-text-tertiary">$518K · 32% win rate</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-8 rounded-full"
                    alt="Marco Diaz, pipeline owner"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-semibold truncate">Marco Diaz</p>
                    <p className="text-[10.5px] u-color-text-tertiary">$412K · 26% win rate</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-03.jpg"
                    className="size-8 rounded-full"
                    alt="Priya Sharma, pipeline owner"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-semibold truncate">Priya Sharma</p>
                    <p className="text-[10.5px] u-color-text-tertiary">$286K · 21% win rate</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-05.jpg"
                    className="size-8 rounded-full"
                    alt="Emily Watson, pipeline owner"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-semibold truncate">Emily Watson</p>
                    <p className="text-[10.5px] u-color-text-tertiary">$249K · 19% win rate</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="surface-card p-5 lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[14px]">Pipeline Activity Heatmap</h2>
              <div className="flex items-center gap-1.5 text-[10px] u-color-text-tertiary">
                <span>Less</span>
                <span className="size-2.5 rounded-sm u-background-color-primary-100" />
                <span className="size-2.5 rounded-sm u-background-color-primary-300" />
                <span className="size-2.5 rounded-sm u-background-color-primary-500" />
                <span className="size-2.5 rounded-sm u-background-color-primary-700" />
                <span>More</span>
              </div>
            </div>
            <div className="grid gap-1 [grid-template-columns:repeat(14,minmax(0,1fr))]">
              <div className="aspect-square rounded u-background-color-primary-200" />
              <div className="aspect-square rounded u-background-color-primary-400" />
              <div className="aspect-square rounded u-background-color-primary-600" />
              <div className="aspect-square rounded u-background-color-primary-300" />
              <div className="aspect-square rounded u-background-color-primary-100" />
              <div className="aspect-square rounded u-background-color-primary-500" />
              <div className="aspect-square rounded u-background-color-primary-700" />
              <div className="aspect-square rounded u-background-color-primary-300" />
              <div className="aspect-square rounded u-background-color-primary-600" />
              <div className="aspect-square rounded u-background-color-primary-200" />
              <div className="aspect-square rounded u-background-color-primary-400" />
              <div className="aspect-square rounded u-background-color-primary-700" />
              <div className="aspect-square rounded u-background-color-primary-100" />
              <div className="aspect-square rounded u-background-color-primary-500" />
              <div className="aspect-square rounded u-background-color-primary-500" />
              <div className="aspect-square rounded u-background-color-primary-200" />
              <div className="aspect-square rounded u-background-color-primary-600" />
              <div className="aspect-square rounded u-background-color-primary-300" />
              <div className="aspect-square rounded u-background-color-primary-400" />
              <div className="aspect-square rounded u-background-color-primary-700" />
              <div className="aspect-square rounded u-background-color-primary-100" />
            </div>
            <p className="text-[11px] mt-3 u-color-text-tertiary">
              Darker cells indicate higher deal activity per day, Mon–Sun
            </p>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-3.5">Top Lost Reasons</h2>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12px]">Budget constraints</span>
                  <span className="text-[11.5px] font-semibold">38%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-38_background-color-danger-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12px]">Chose competitor</span>
                  <span className="text-[11.5px] font-semibold">27%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-27_background-color-warning-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12px]">No response</span>
                  <span className="text-[11.5px] font-semibold">19%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[19%] bg-[var(--color-neutral-400)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12px]">Feature gap</span>
                  <span className="text-[11.5px] font-semibold">16%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-16_background-color-info-500" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4 pt-3.5 border-t u-border-color-border-subtle">
              <p className="text-[10.5px] u-color-text-tertiary">Deals lost this quarter</p>
              <p className="text-[13px] font-display font-bold u-color-color-danger-600">42 deals</p>
            </div>
          </div>
        </div>
        <div className="surface-card p-5">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="font-display font-bold text-[15px]">Deals Needing Attention</h2>
            <Link to={all_routes.deals} className="text-[11.5px] font-semibold u-color-color-primary-600">
              View all deals
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="flex items-start gap-3 p-3.5 rounded-lg u-background-surface-sunken border u-border-color-border-subtle">
              <span className="icon-chip is-danger size-9 shrink-0">
                <i className="icon-alert-triangle text-[15px]" />
              </span>
              <div className="min-w-0">
                <p className="text-[12.5px] font-semibold truncate">Dune Analytics – Trial License</p>
                <p className="text-[11px] u-color-text-tertiary">Stalled 21 days in Proposal</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3.5 rounded-lg u-background-surface-sunken border u-border-color-border-subtle">
              <span className="icon-chip is-warning size-9 shrink-0">
                <i className="icon-clock text-[15px]" />
              </span>
              <div className="min-w-0">
                <p className="text-[12.5px] font-semibold truncate">Ridgeline Co – Pilot Program</p>
                <p className="text-[11px] u-color-text-tertiary">No activity in 16 days</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3.5 rounded-lg u-background-surface-sunken border u-border-color-border-subtle">
              <span className="icon-chip is-warning size-9 shrink-0">
                <i className="icon-trending-down text-[15px]" />
              </span>
              <div className="min-w-0">
                <p className="text-[12.5px] font-semibold truncate">Harbor Freight – Trial Signup</p>
                <p className="text-[11px] u-color-text-tertiary">Probability dropped 10% → 5%</p>
              </div>
            </div>
          </div>
        </div>
        <div className="surface-card p-5">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="font-display font-bold text-[15px]">Upcoming Follow-ups</h2>
            <Link to={all_routes.calendar} className="text-[11.5px] font-semibold u-color-color-primary-600">
              View calendar
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="flex items-start gap-3 p-3 rounded-lg u-background-surface-sunken">
              <span className="icon-chip is-primary size-9 shrink-0">
                <i className="icon-phone text-[15px]" />
              </span>
              <div>
                <p className="text-[12.5px] font-semibold">Call · Renee Foster</p>
                <p className="text-[11px] u-color-text-tertiary">Today, 3:00 PM</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg u-background-surface-sunken">
              <span className="icon-chip is-info size-9 shrink-0">
                <i className="icon-video text-[15px]" />
              </span>
              <div>
                <p className="text-[12.5px] font-semibold">Demo · Vantage Retail</p>
                <p className="text-[11px] u-color-text-tertiary">Tomorrow, 10:30 AM</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg u-background-surface-sunken">
              <span className="icon-chip is-accent size-9 shrink-0">
                <i className="icon-list-todo text-[15px]" />
              </span>
              <div>
                <p className="text-[12.5px] font-semibold">Send proposal · Solace Health</p>
                <p className="text-[11px] u-color-text-tertiary">Jul 22, EOD</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} entity="Pipeline" />
    </>
  );
};

export default Pipeline;
