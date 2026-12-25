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
  trafficDeviceChartOptions,
  trafficDeviceChartSeries,
  trafficSourcesChartOptions,
  trafficSourcesChartSeries,
  trafficTrendChartOptions,
  trafficTrendChartSeries,
} from "./charts/trafficReportCharts";

const TRAFFIC_FILTER_FIELDS = [
  { label: "Date Range", from: "21-06-2026", to: "20-07-2026" },
  {
    id: "trafficFilterSource",
    label: "Traffic Source",
    options: ["All Sources", "Organic Search", "Direct", "Social", "Referral"],
  },
  {
    id: "trafficFilterDevice",
    label: "Device",
    options: ["All Devices", "Desktop", "Mobile", "Tablet"],
  },
];

const TrafficReport = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState<ReportFilters>(() =>
    initialReportFilters(
      TRAFFIC_FILTER_FIELDS.filter((f) => "options" in f) as never,
      TRAFFIC_FILTER_FIELDS.find((f) => !("options" in f)) as never,
    ),
  );
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <>
  <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="font-display font-bold text-[21px]">Traffic Report</h1>
        <p className="text-[12.5px] mt-1 u-color-text-tertiary">
          Store visits &amp; conversion · Last 30 days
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
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
      <div className="surface-card p-5 xl:col-span-8">
        <div className="flex items-center justify-between mb-1">
          <h2 className="font-display font-bold text-[15px]">
            Visits Trend · Last 30 Days
          </h2>
          <div className="flex items-center gap-3 text-[11px] u-color-text-tertiary">
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full u-background-color-primary-600" />
              Visits
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full u-background-color-info-500" />
              Unique Visitors
            </span>
          </div>
        </div>
        <Chart
          options={trafficTrendChartOptions(palette)}
          series={trafficTrendChartSeries}
          type="area"
          height={260}
        />
      </div>
      <div className="surface-card p-5 xl:col-span-4">
        <h2 className="font-display font-bold text-[14px] mb-1">
          Traffic Sources
        </h2>
        <div className="flex items-center gap-4">
          <div className="shrink-0">
            <Chart
              options={trafficSourcesChartOptions(palette)}
              series={trafficSourcesChartSeries}
              type="donut"
              height={110}
              width={110}
            />
          </div>
          <div className="space-y-1.5 text-[11.5px]">
            <p className="flex items-center gap-1.5">
              <span className="size-2 rounded-full u-background-color-primary-600" />
              Organic Search · 38%
            </p>
            <p className="flex items-center gap-1.5">
              <span className="size-2 rounded-full u-background-color-info-500" />
              Direct · 24%
            </p>
            <p className="flex items-center gap-1.5">
              <span className="size-2 rounded-full u-background-color-accent-500" />
              Social · 19%
            </p>
            <p className="flex items-center gap-1.5">
              <span className="size-2 rounded-full u-background-color-success-500" />
              Referral · 12%
            </p>
            <p className="flex items-center gap-1.5">
              <span className="size-2 rounded-full u-background-color-neutral-400" />
              Email · 7%
            </p>
          </div>
        </div>
      </div>
    </div>
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
      <div className="surface-card p-5 xl:col-span-7">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-[15px]">
            Live Traffic Activity
          </h2>
          <span className="badge-soft badge-primary !text-[10.5px]">
            <i className="icon-activity text-[9px] leading-none" />
            Real-time
          </span>
        </div>
        <div className="space-y-5">
          <div className="flex items-start gap-3">
            <div className="relative shrink-0">
              <span className="icon-chip is-primary size-9">
                <i className="icon-user-plus text-[15px] leading-none" />
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 grid place-items-center size-3.5 rounded-full ring-2 u-background-color-success-500 shadow-[0_0_0_2px_var(--surface-raised)]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold">
                  New visitor session started
                </p>
                <span className="text-[11px] u-color-text-tertiary shrink-0">
                  2m ago
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                San Francisco, US · Organic Search · Desktop
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="relative shrink-0">
              <span className="icon-chip is-success size-9">
                <i className="icon-shopping-cart text-[15px] leading-none" />
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 grid place-items-center size-3.5 rounded-full ring-2 u-background-color-success-500 shadow-[0_0_0_2px_var(--surface-raised)]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold">
                  Checkout completed
                </p>
                <span className="text-[11px] u-color-text-tertiary shrink-0">
                  6m ago
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                London, UK · Direct · Mobile · Order #40218
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="relative shrink-0">
              <span className="icon-chip is-warning size-9">
                <i className="icon-alert-triangle text-[15px] leading-none" />
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 grid place-items-center size-3.5 rounded-full ring-2 u-background-color-warning-500 shadow-[0_0_0_2px_var(--surface-raised)]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold">
                  Cart abandoned at payment step
                </p>
                <span className="text-[11px] u-color-text-tertiary shrink-0">
                  11m ago
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                Toronto, CA · Social · Mobile · Cart value $186
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="relative shrink-0">
              <span className="icon-chip is-info size-9">
                <i className="icon-search text-[15px] leading-none" />
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 grid place-items-center size-3.5 rounded-full ring-2 u-background-color-info-500 shadow-[0_0_0_2px_var(--surface-raised)]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold">
                  Landed via search · “wireless earbuds”
                </p>
                <span className="text-[11px] u-color-text-tertiary shrink-0">
                  14m ago
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                Sydney, AU · Organic Search · Tablet
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="relative shrink-0">
              <span className="icon-chip is-danger size-9">
                <i className="icon-shield-alert text-[15px] leading-none" />
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 grid place-items-center size-3.5 rounded-full ring-2 u-background-color-danger-500 shadow-[0_0_0_2px_var(--surface-raised)]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold">
                  Bounced after 4s · suspicious bot pattern flagged
                </p>
                <span className="text-[11px] u-color-text-tertiary shrink-0">
                  19m ago
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                Unknown region · Referral · Desktop
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="relative shrink-0">
              <span className="icon-chip is-accent size-9">
                <i className="icon-log-in text-[15px] leading-none" />
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 grid place-items-center size-3.5 rounded-full ring-2 u-background-color-success-500 shadow-[0_0_0_2px_var(--surface-raised)]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold">
                  Returning customer signed in
                </p>
                <span className="text-[11px] u-color-text-tertiary shrink-0">
                  24m ago
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                Berlin, DE · Email · Desktop · 3rd visit this month
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="surface-card p-5 xl:col-span-5">
        <h2 className="font-display font-bold text-[14px] mb-3.5">
          Engagement Snapshot
        </h2>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="p-3 rounded-lg u-background-surface-sunken">
            <div className="flex items-center gap-1.5 text-[11px] u-color-text-tertiary mb-1">
              <i className="icon-mouse-pointer-click text-[11px] leading-none" />
              Pages / Session
            </div>
            <p className="text-[16px] font-display font-bold">4.7</p>
          </div>
          <div className="p-3 rounded-lg u-background-surface-sunken">
            <div className="flex items-center gap-1.5 text-[11px] u-color-text-tertiary mb-1">
              <i className="icon-zap text-[11px] leading-none" />
              نرخ پرش
            </div>
            <p className="text-[16px] font-display font-bold">44.2%</p>
          </div>
          <div className="p-3 rounded-lg u-background-surface-sunken">
            <div className="flex items-center gap-1.5 text-[11px] u-color-text-tertiary mb-1">
              <i className="icon-user-plus text-[11px] leading-none" />
              New vs Returning
            </div>
            <p className="text-[16px] font-display font-bold">62% / 38%</p>
          </div>
          <div className="p-3 rounded-lg u-background-surface-sunken">
            <div className="flex items-center gap-1.5 text-[11px] u-color-text-tertiary mb-1">
              <i className="icon-globe text-[11px] leading-none" />
              Active Regions
            </div>
            <p className="text-[16px] font-display font-bold">37</p>
          </div>
        </div>
        <h3 className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
          Traffic Health Signals
        </h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
            <span className="flex items-center gap-2 text-[12px]">
              <i className="icon-shield-check text-[13px] leading-none u-color-color-success-600" />
              Bot traffic filtered
            </span>
            <span className="badge-soft badge-success !text-[10.5px]">
              2.1% flagged
            </span>
          </div>
          <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
            <span className="flex items-center gap-2 text-[12px]">
              <i className="icon-rocket text-[13px] leading-none u-color-color-info-600" />
              Avg. page load
            </span>
            <span className="badge-soft badge-info !text-[10.5px]">1.8s</span>
          </div>
          <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
            <span className="flex items-center gap-2 text-[12px]">
              <i className="icon-flag text-[13px] leading-none u-color-color-warning-600" />
              Spike alerts today
            </span>
            <span className="badge-soft badge-warning !text-[10.5px]">
              3 events
            </span>
          </div>
        </div>
      </div>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-1">
          Device Breakdown
        </h2>
        <Chart
          options={trafficDeviceChartOptions(palette)}
          series={trafficDeviceChartSeries}
          type="bar"
          height={200}
        />
      </div>
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-3.5">
          Top Landing Pages
        </h2>
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[12.5px]">
            <span className="truncate">/products</span>
            <span className="font-semibold shrink-0">64,200</span>
          </div>
          <div className="flex items-center justify-between text-[12.5px]">
            <span className="truncate">/</span>
            <span className="font-semibold shrink-0">52,840</span>
          </div>
          <div className="flex items-center justify-between text-[12.5px]">
            <span className="truncate">/pricing</span>
            <span className="font-semibold shrink-0">38,110</span>
          </div>
          <div className="flex items-center justify-between text-[12.5px]">
            <span className="truncate">/blog/getting-started</span>
            <span className="font-semibold shrink-0">26,940</span>
          </div>
          <div className="flex items-center justify-between text-[12.5px]">
            <span className="truncate">/checkout</span>
            <span className="font-semibold shrink-0">19,300</span>
          </div>
        </div>
      </div>
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-3.5">
          Top Countries
        </h2>
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[12.5px]">United States</span>
              <span className="text-[12px] font-semibold">42%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[42%] bg-[var(--color-primary-500)]" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[12.5px]">United Kingdom</span>
              <span className="text-[12px] font-semibold">18%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[18%] bg-[var(--color-info-500)]" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[12.5px]">Canada</span>
              <span className="text-[12px] font-semibold">12%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-width-12_background-color-accent-500" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[12.5px]">Australia</span>
              <span className="text-[12px] font-semibold">9%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[9%] bg-[var(--color-success-500)]" />
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* ============ Detail Table ============ */}
    <div className="surface-card !p-0 overflow-hidden">
      <div className="flex items-center justify-between p-4 pb-0">
        <h2 className="font-display font-bold text-[15px]">Daily Breakdown</h2>
      </div>
      <div className="overflow-x-auto scroll-thin p-4">
        <table className="data-table w-full min-w-[700px]">
          <thead>
            <tr>
              <th scope="col">تاریخ</th>
              <th scope="col">Visits</th>
              <th scope="col">Unique Visitors</th>
              <th scope="col">نرخ پرش</th>
              <th scope="col">نرخ تبدیل</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-medium">Jul 20, 2026</td>
              <td>10,820</td>
              <td>7,140</td>
              <td className="u-color-text-tertiary">42%</td>
              <td className="font-semibold u-color-color-success-600">3.6%</td>
            </tr>
            <tr>
              <td className="font-medium">Jul 19, 2026</td>
              <td>9,940</td>
              <td>6,580</td>
              <td className="u-color-text-tertiary">45%</td>
              <td className="font-semibold u-color-color-success-600">3.1%</td>
            </tr>
            <tr>
              <td className="font-medium">Jul 18, 2026</td>
              <td>11,260</td>
              <td>7,820</td>
              <td className="u-color-text-tertiary">39%</td>
              <td className="font-semibold u-color-color-success-600">3.8%</td>
            </tr>
            <tr>
              <td className="font-medium">Jul 17, 2026</td>
              <td>8,410</td>
              <td>5,690</td>
              <td className="u-color-text-tertiary">48%</td>
              <td className="font-semibold">2.7%</td>
            </tr>
            <tr>
              <td className="font-medium">Jul 16, 2026</td>
              <td>9,120</td>
              <td>6,120</td>
              <td className="u-color-text-tertiary">44%</td>
              <td className="font-semibold">2.9%</td>
            </tr>
            <tr>
              <td className="font-medium">Jul 15, 2026</td>
              <td>8,200</td>
              <td>5,600</td>
              <td className="u-color-text-tertiary">47%</td>
              <td className="font-semibold">2.6%</td>
            </tr>
            <tr>
              <td className="font-medium">Jul 14, 2026</td>
              <td>8,700</td>
              <td>5,900</td>
              <td className="u-color-text-tertiary">46%</td>
              <td className="font-semibold">2.8%</td>
            </tr>
            <tr>
              <td className="font-medium">Jul 13, 2026</td>
              <td>9,400</td>
              <td>6,400</td>
              <td className="u-color-text-tertiary">43%</td>
              <td className="font-semibold u-color-color-success-600">3.3%</td>
            </tr>
            <tr>
              <td className="font-medium">Jul 12, 2026</td>
              <td>8,900</td>
              <td>6,000</td>
              <td className="u-color-text-tertiary">45%</td>
              <td className="font-semibold">2.9%</td>
            </tr>
            <tr>
              <td className="font-medium">Jul 11, 2026</td>
              <td>8,200</td>
              <td>5,600</td>
              <td className="u-color-text-tertiary">49%</td>
              <td className="font-semibold">2.5%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </main>
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Traffic Report"
      />
      <ReportFilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        title="Filter Traffic"
        fields={TRAFFIC_FILTER_FIELDS}
        filters={filters}
        onApply={setFilters}
      />
</>

  )
}

export default TrafficReport