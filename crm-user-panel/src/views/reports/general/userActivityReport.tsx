import { useState } from "react";
import ReportFilterDrawer from "./reportFilterDrawer";
import {
  initialReportFilters,
  type ReportFilters,
} from "./reportFilterConfig";
import ExportModal from "../../../components/import-export/ExportModal";
import Chart from "react-apexcharts";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  uarHourChartOptions,
  uarHourChartSeries,
  uarModuleChartOptions,
  uarModuleChartSeries,
  uarTrendChartOptions,
  uarTrendChartSeries,
} from "./charts/userActivityReportCharts";

const UAR_FILTER_FIELDS = [
  {
    id: "uarFilterModule",
    label: "Module",
    options: [
      "All Modules",
      "Authentication",
      "Billing",
      "Support",
      "Reports",
      "Inventory",
    ],
  },
  { label: "Date Range", from: "15-07-2026", to: "22-07-2026" },
];

const UserActivityReport = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState<ReportFilters>(() =>
    initialReportFilters(
      UAR_FILTER_FIELDS.filter((f) => "options" in f) as never,
      UAR_FILTER_FIELDS.find((f) => !("options" in f)) as never,
    ),
  );
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <>
  <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="font-display font-bold text-[21px]">
          User Activity Report
        </h1>
        <p className="text-[12.5px] mt-1 u-color-text-tertiary">
          Active users &amp; system actions · Last 7 days
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px]"
          onClick={() => setFilterOpen(true)}
        >
          <i className="icon-sliders-horizontal text-[13px]" />
          فیلترها
        </button>
        <button
          type="button"
          className="btn btn-outline !text-[12.5px]"
        
      onClick={() => setExportOpen(true)}
    >
          <i className="icon-download text-[13px]" />
          خروجی
        </button>
      </div>
    </div>
    {/* ============ Segmented Quick-Filter Summary ============ */}
    <div className="surface-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
        <h2 className="font-display font-bold text-[14px]">
          Activity Segments
        </h2>
        <p className="text-[11.5px] u-color-text-tertiary">
          Tap a segment to filter the log below · 1,842 users tracked
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full pl-1.5 pr-3.5 py-1.5 text-[12.5px] font-semibold transition-colors bg-[var(--color-primary-600)] text-[#fff]"
        >
          <span className="grid place-items-center size-6 rounded-full leading-none bg-[rgba(255,255,255,0.22)]">
            <i className="icon-users text-[12px] leading-none" />
          </span>
          All Users <span className="font-display font-bold">1,842</span>
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full pl-1.5 pr-3.5 py-1.5 text-[12.5px] font-semibold transition-colors u-background-surface-sunken"
        >
          <span className="grid place-items-center size-6 rounded-full leading-none bg-[var(--color-success-100)] text-[var(--color-success-700)]">
            <i className="icon-user-check text-[12px] leading-none" />
          </span>
          Highly Active <span className="font-display font-bold">1,096</span>
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full pl-1.5 pr-3.5 py-1.5 text-[12.5px] font-semibold transition-colors u-background-surface-sunken"
        >
          <span className="grid place-items-center size-6 rounded-full leading-none bg-[var(--color-info-100)] text-[var(--color-info-700)]">
            <i className="icon-activity text-[12px] leading-none" />
          </span>
          متوسط<span className="font-display font-bold">534</span>
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full pl-1.5 pr-3.5 py-1.5 text-[12.5px] font-semibold transition-colors u-background-surface-sunken"
        >
          <span className="grid place-items-center size-6 rounded-full leading-none bg-[var(--color-warning-100)] text-[var(--color-warning-700)]">
            <i className="icon-clock text-[12px] leading-none" />
          </span>
          Low Activity <span className="font-display font-bold">212</span>
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full pl-1.5 pr-3.5 py-1.5 text-[12.5px] font-semibold transition-colors u-background-surface-sunken"
        >
          <span className="grid place-items-center size-6 rounded-full leading-none bg-[var(--color-danger-100)] text-[var(--color-danger-700)]">
            <i className="icon-user-x text-[12px] leading-none" />
          </span>
          Inactive 30+ Days <span className="font-display font-bold">212</span>
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full pl-1.5 pr-3.5 py-1.5 text-[12.5px] font-semibold transition-colors u-background-surface-sunken"
        >
          <span className="grid place-items-center size-6 rounded-full leading-none bg-[var(--color-accent-100)] text-[var(--color-accent-700)]">
            <i className="icon-shield-alert text-[12px] leading-none" />
          </span>
          Flagged Sessions <span className="font-display font-bold">18</span>
        </button>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4 pt-4 border-t u-border-color-border-subtle">
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11.5px] u-color-text-tertiary">
              Total Actions
            </span>
            <span className="badge-soft badge-success !text-[10px]">
              <i className="icon-arrow-up-right text-[9px]" />
              11.8%
            </span>
          </div>
          <p className="text-[19px] font-display font-bold leading-none">
            48,920
          </p>
        </div>
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11.5px] u-color-text-tertiary">
              Avg. Session Length
            </span>
            <span className="badge-soft badge-info !text-[10px]">
              <i className="icon-clock text-[9px]" />
              +1m 12s
            </span>
          </div>
          <p className="text-[19px] font-display font-bold leading-none">
            18m 40s
          </p>
        </div>
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11.5px] u-color-text-tertiary">
              Logins / User / Week
            </span>
            <span className="badge-soft badge-success !text-[10px]">
              <i className="icon-arrow-up-right text-[9px]" />
              4.1%
            </span>
          </div>
          <p className="text-[19px] font-display font-bold leading-none">3.4</p>
        </div>
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11.5px] u-color-text-tertiary">
              Failed Login Attempts
            </span>
            <span className="badge-soft badge-danger !text-[10px]">
              <i className="icon-arrow-up-right text-[9px]" />
              2.3%
            </span>
          </div>
          <p className="text-[19px] font-display font-bold leading-none">67</p>
        </div>
      </div>
    </div>
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
      <div className="surface-card p-5 xl:col-span-8">
        <h2 className="font-display font-bold text-[15px] mb-1">
          Active Users Trend · Last 7 Days
        </h2>
        <Chart
          options={uarTrendChartOptions(palette)}
          series={uarTrendChartSeries}
          type="area"
          height={260}
        />
      </div>
      <div className="surface-card p-5 xl:col-span-4">
        <h2 className="font-display font-bold text-[14px] mb-1">
          Actions by Module
        </h2>
        <div className="flex items-center gap-4">
          <div className="shrink-0">
            <Chart
              options={uarModuleChartOptions(palette)}
              series={uarModuleChartSeries}
              type="donut"
              height={110}
              width={110}
            />
          </div>
          <div className="space-y-1.5 text-[11.5px]">
            <p className="flex items-center gap-1.5">
              <span className="size-2 rounded-full u-background-color-primary-600" />
              Billing · 32%
            </p>
            <p className="flex items-center gap-1.5">
              <span className="size-2 rounded-full u-background-color-info-500" />
              Support · 26%
            </p>
            <p className="flex items-center gap-1.5">
              <span className="size-2 rounded-full u-background-color-accent-500" />
              Reports · 18%
            </p>
            <p className="flex items-center gap-1.5">
              <span className="size-2 rounded-full u-background-color-success-500" />
              Inventory · 15%
            </p>
            <p className="flex items-center gap-1.5">
              <span className="size-2 rounded-full u-background-color-neutral-400" />
              Other · 9%
            </p>
          </div>
        </div>
      </div>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-3.5">
          Top Active Users
        </h2>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="icon-chip is-primary size-8 text-[10.5px] font-bold shrink-0">
              AM
            </span>
            <span className="flex-1 text-[12.5px] font-medium">
              arjun.mehta
            </span>
            <span className="text-[12px] font-semibold">412</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="icon-chip is-info size-8 text-[10.5px] font-bold shrink-0">
              PN
            </span>
            <span className="flex-1 text-[12.5px] font-medium">priya.nair</span>
            <span className="text-[12px] font-semibold">384</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="icon-chip is-accent size-8 text-[10.5px] font-bold shrink-0">
              DO
            </span>
            <span className="flex-1 text-[12.5px] font-medium">
              daniel.osei
            </span>
            <span className="text-[12px] font-semibold">296</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="icon-chip is-success size-8 text-[10.5px] font-bold shrink-0">
              WZ
            </span>
            <span className="flex-1 text-[12.5px] font-medium">wei.zhang</span>
            <span className="text-[12px] font-semibold">241</span>
          </div>
        </div>
      </div>
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-1">
          Login Activity by Hour
        </h2>
        <Chart
          options={uarHourChartOptions(palette)}
          series={uarHourChartSeries}
          type="bar"
          height={200}
        />
      </div>
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-3.5">
          Device &amp; Browser
        </h2>
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[12.5px]">Chrome</span>
              <span className="text-[12px] font-semibold">58%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-width-58_background-color-primary-500" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[12.5px]">Safari</span>
              <span className="text-[12px] font-semibold">24%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-width-24_background-color-info-500" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[12.5px]">Edge</span>
              <span className="text-[12px] font-semibold">12%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-width-12_background-color-accent-500" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[12.5px]">Firefox</span>
              <span className="text-[12px] font-semibold">6%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-width-6_background-color-neutral-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* ============ Activity Log Table ============ */}
    <div className="surface-card !p-0 overflow-hidden">
      <div className="flex items-center justify-between p-4 pb-0">
        <h2 className="font-display font-bold text-[15px]">فعالیت‌های اخیر</h2>
      </div>
      <div className="overflow-x-auto scroll-thin p-4">
        <table className="data-table w-full min-w-[700px]">
          <thead>
            <tr>
              <th scope="col">User</th>
              <th scope="col">عملیات</th>
              <th scope="col">Module</th>
              <th scope="col">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">arjun.mehta</td>
              <td>Logged in</td>
              <td className="u-color-text-tertiary">احراز هویت</td>
              <td className="u-color-text-tertiary">2026-07-22 09:14:02</td>
            </tr>
            <tr>
              <td className="font-semibold">priya.nair</td>
              <td>Updated invoice #INV-2291</td>
              <td className="u-color-text-tertiary">صورتحساب</td>
              <td className="u-color-text-tertiary">2026-07-22 09:02:47</td>
            </tr>
            <tr>
              <td className="font-semibold">daniel.osei</td>
              <td>Created ticket #TCK-5581</td>
              <td className="u-color-text-tertiary">پشتیبانی</td>
              <td className="u-color-text-tertiary">2026-07-22 08:51:19</td>
            </tr>
            <tr>
              <td className="font-semibold">wei.zhang</td>
              <td>Exported report</td>
              <td className="u-color-text-tertiary">گزارش‌ها</td>
              <td className="u-color-text-tertiary">2026-07-22 08:40:03</td>
            </tr>
            <tr>
              <td className="font-semibold">sofia.rossi</td>
              <td>Deleted product SKU-8842</td>
              <td className="u-color-text-tertiary">موجودی</td>
              <td className="u-color-text-tertiary">2026-07-22 08:22:56</td>
            </tr>
            <tr>
              <td className="font-semibold">marco.diaz</td>
              <td>Approved purchase order #PO-4821</td>
              <td className="u-color-text-tertiary">Procurement</td>
              <td className="u-color-text-tertiary">2026-07-22 08:05:31</td>
            </tr>
            <tr>
              <td className="font-semibold">grace.okafor</td>
              <td>Reset password</td>
              <td className="u-color-text-tertiary">احراز هویت</td>
              <td className="u-color-text-tertiary">2026-07-22 07:48:14</td>
            </tr>
            <tr>
              <td className="font-semibold">liam.fletcher</td>
              <td>Viewed dashboard</td>
              <td className="u-color-text-tertiary">گزارش‌ها</td>
              <td className="u-color-text-tertiary">2026-07-22 07:31:02</td>
            </tr>
            <tr>
              <td className="font-semibold">emma.watson</td>
              <td>Created ticket #TCK-5579</td>
              <td className="u-color-text-tertiary">پشتیبانی</td>
              <td className="u-color-text-tertiary">2026-07-22 07:12:45</td>
            </tr>
            <tr>
              <td className="font-semibold">noah.bennett</td>
              <td>Updated stock count SKU-4471</td>
              <td className="u-color-text-tertiary">موجودی</td>
              <td className="u-color-text-tertiary">2026-07-21 21:56:18</td>
            </tr>
            <tr>
              <td className="font-semibold">david.okafor</td>
              <td>Logged in</td>
              <td className="u-color-text-tertiary">احراز هویت</td>
              <td className="u-color-text-tertiary">2026-07-21 18:40:29</td>
            </tr>
            <tr>
              <td className="font-semibold">sarah.jennings</td>
              <td>Generated invoice #INV-2294</td>
              <td className="u-color-text-tertiary">صورتحساب</td>
              <td className="u-color-text-tertiary">2026-07-21 15:22:53</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </main>
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="User Activity Data"
      />
      <ReportFilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        title="Filter Activity"
        fields={UAR_FILTER_FIELDS}
        filters={filters}
        onApply={setFilters}
      />
</>

  )
}

export default UserActivityReport