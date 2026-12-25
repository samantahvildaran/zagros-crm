import { useState } from "react";
import Chart from "react-apexcharts";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  usageCpuGaugeOptions,
  usageCpuGaugeSeries,
  usageLoadChartOptions,
  usageLoadChartSeries,
} from "./charts/systemUsageReportCharts";

const SystemUsageReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <><main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="font-display font-bold text-[21px]">
        System Usage Report
      </h1>
      <p className="text-[12.5px] mt-1 u-color-text-tertiary">
        Live system load · Today
      </p>
    </div>
    <div className="flex flex-wrap items-center gap-2">
      <span className="badge-soft badge-success !text-[10.5px]">
        <i className="icon-circle text-[8px]" />
        All systems operational
      </span>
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
  {/* ============ KPI Cards ============ */}
  <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
    <div className="surface-card is-interactive p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="icon-chip is-primary size-9">
          <i className="icon-activity text-[16px]" />
        </span>
      </div>
      <p className="text-[20px] font-display font-bold leading-none">1,284</p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">
        نشست‌های فعال
      </p>
    </div>
    <div className="surface-card is-interactive p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="icon-chip is-info size-9">
          <i className="icon-hard-drive text-[16px]" />
        </span>
      </div>
      <p className="text-[20px] font-display font-bold leading-none">
        412.6 GB
      </p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">Storage Used</p>
    </div>
    <div className="surface-card is-interactive p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="icon-chip is-accent size-9">
          <i className="icon-network text-[16px]" />
        </span>
      </div>
      <p className="text-[20px] font-display font-bold leading-none">96,047</p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">
        API Calls Today
      </p>
    </div>
    <div className="surface-card is-interactive p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="icon-chip is-success size-9">
          <i className="icon-timer text-[16px]" />
        </span>
      </div>
      <p className="text-[20px] font-display font-bold leading-none">142ms</p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">
        Avg. Response Time
      </p>
    </div>
    <div className="surface-card is-interactive p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="grid place-items-center size-9 rounded-lg u-background-color-danger-100_color-color-danger-700">
          <i className="icon-triangle-alert text-[16px]" />
        </span>
      </div>
      <p className="text-[20px] font-display font-bold leading-none">3</p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">
        Errors (5xx) Today
      </p>
    </div>
  </div>
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
    <div className="surface-card p-5 xl:col-span-8">
      <h2 className="font-display font-bold text-[15px] mb-1">
        System Load · Last 12 Hours
      </h2>
      <Chart
        options={usageLoadChartOptions(palette)}
        series={usageLoadChartSeries}
        type="area"
        height={260}
      />
    </div>
    <div className="surface-card p-5 xl:col-span-4">
      <h2 className="font-display font-bold text-[14px] mb-3.5">
        Server Health
      </h2>
      <div className="flex items-center justify-center u-height-140px">
        <Chart
          options={usageCpuGaugeOptions(palette)}
          series={usageCpuGaugeSeries}
          type="radialBar"
          height={140}
        />
      </div>
      <div className="grid grid-cols-2 gap-2 mt-2 text-center">
        <div className="rounded-lg p-2.5 u-background-surface-sunken">
          <p className="text-[14px] font-display font-bold">62%</p>
          <p className="text-[10.5px] u-color-text-tertiary">CPU Load</p>
        </div>
        <div className="rounded-lg p-2.5 u-background-surface-sunken">
          <p className="text-[14px] font-display font-bold">74%</p>
          <p className="text-[10.5px] u-color-text-tertiary">Memory Used</p>
        </div>
      </div>
    </div>
  </div>
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
    <div className="surface-card p-5">
      <h2 className="font-display font-bold text-[14px] mb-3.5">
        Top API Endpoints
      </h2>
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="truncate">/api/v1/orders</span>
          <span className="font-semibold shrink-0">24,180</span>
        </div>
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="truncate">/api/v1/products</span>
          <span className="font-semibold shrink-0">18,940</span>
        </div>
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="truncate">/api/v1/customers</span>
          <span className="font-semibold shrink-0">14,220</span>
        </div>
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="truncate">/api/v1/reports</span>
          <span className="font-semibold shrink-0">9,860</span>
        </div>
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="truncate">/api/v1/webhooks</span>
          <span className="font-semibold shrink-0">6,420</span>
        </div>
      </div>
    </div>
    <div className="surface-card p-5">
      <h2 className="font-display font-bold text-[14px] mb-1">
        Incident Response
      </h2>
      <p className="text-[11px] mb-3 u-color-text-tertiary">
        Trailing 90-day average
      </p>
      <div className="grid grid-cols-2 gap-2 text-center mb-3">
        <div className="rounded-lg p-2.5 u-background-surface-sunken">
          <p className="text-[14px] font-display font-bold flex items-center justify-center gap-1">
            <i className="icon-trending-down text-[12px] text-[var(--color-success-600)]" />
            4.2m
          </p>
          <p className="text-[10.5px] u-color-text-tertiary">MTTA</p>
        </div>
        <div className="rounded-lg p-2.5 u-background-surface-sunken">
          <p className="text-[14px] font-display font-bold flex items-center justify-center gap-1">
            <i className="icon-trending-down text-[12px] text-[var(--color-success-600)]" />
            28m
          </p>
          <p className="text-[10.5px] u-color-text-tertiary">MTTR</p>
        </div>
      </div>
      <div className="flex items-center justify-between text-[12.5px] pt-2 u-border-top">
        <span className="u-color-text-tertiary">Total incidents (90d)</span>
        <span className="font-semibold">12</span>
      </div>
    </div>
    <div className="surface-card p-5">
      <h2 className="font-display font-bold text-[14px] mb-3.5">
        Background Jobs
      </h2>
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="flex items-center gap-2">
            <i className="icon-mail text-[13px] u-color-text-tertiary" />
            Email Queue
          </span>
          <span className="badge-soft badge-success">سالم</span>
        </div>
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="flex items-center gap-2">
            <i className="icon-file-down text-[13px] u-color-text-tertiary" />
            Export Queue
          </span>
          <span className="badge-soft badge-success">سالم</span>
        </div>
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="flex items-center gap-2">
            <i className="icon-refresh-cw text-[13px] u-color-text-tertiary" />
            Sync Jobs
          </span>
          <span className="badge-soft badge-warning">با تأخیر</span>
        </div>
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="flex items-center gap-2">
            <i className="icon-database text-[13px] u-color-text-tertiary" />
            Backup Jobs
          </span>
          <span className="badge-soft badge-success">سالم</span>
        </div>
      </div>
    </div>
  </div>
  {/* ============ Error Log Table ============ */}
  <div className="surface-card !p-0 overflow-hidden">
    <div className="flex items-center justify-between p-4 pb-0">
      <h2 className="font-display font-bold text-[15px]">
        Recent Errors &amp; Warnings
      </h2>
    </div>
    <div className="overflow-x-auto scroll-thin p-4">
      <table className="data-table w-full min-w-[700px]">
        <thead>
          <tr>
            <th scope="col">Timestamp</th>
            <th scope="col">Service</th>
            <th scope="col">Level</th>
            <th scope="col">پیام</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="u-color-text-tertiary">2026-07-22 09:40:12</td>
            <td className="font-semibold">payments-api</td>
            <td>
              <span className="badge-soft badge-danger">خطا</span>
            </td>
            <td>Gateway timeout after 30s (Razorpay)</td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">2026-07-22 08:12:04</td>
            <td className="font-semibold">sync-worker</td>
            <td>
              <span className="badge-soft badge-warning">هشدار</span>
            </td>
            <td>Job queue delayed by 4 min</td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">2026-07-22 06:55:41</td>
            <td className="font-semibold">export-service</td>
            <td>
              <span className="badge-soft badge-danger">خطا</span>
            </td>
            <td>PDF generation failed for report #4821</td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">2026-07-21 22:18:30</td>
            <td className="font-semibold">auth-service</td>
            <td>
              <span className="badge-soft badge-warning">هشدار</span>
            </td>
            <td>Elevated failed login rate detected</td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">2026-07-21 19:04:57</td>
            <td className="font-semibold">notification-service</td>
            <td>
              <span className="badge-soft badge-warning">هشدار</span>
            </td>
            <td>Push delivery latency above 2s threshold</td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">2026-07-21 15:32:19</td>
            <td className="font-semibold">search-indexer</td>
            <td>
              <span className="badge-soft badge-danger">خطا</span>
            </td>
            <td>Index rebuild failed for products collection</td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">2026-07-21 11:47:03</td>
            <td className="font-semibold">webhook-dispatcher</td>
            <td>
              <span className="badge-soft badge-warning">هشدار</span>
            </td>
            <td>3 consecutive delivery retries to partner endpoint</td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">2026-07-21 07:29:44</td>
            <td className="font-semibold">database-primary</td>
            <td>
              <span className="badge-soft badge-danger">خطا</span>
            </td>
            <td>Connection pool exhausted, 18 requests queued</td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">2026-07-20 23:56:12</td>
            <td className="font-semibold">cache-service</td>
            <td>
              <span className="badge-soft badge-warning">هشدار</span>
            </td>
            <td>Cache hit ratio dropped below 80%</td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">2026-07-20 18:03:38</td>
            <td className="font-semibold">reports-api</td>
            <td>
              <span className="badge-soft badge-danger">خطا</span>
            </td>
            <td>Scheduled report generation timed out</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</main>
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="System Usage Data"
      />
</>
  )
}

export default SystemUsageReport