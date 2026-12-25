import { useState } from "react";
import Chart from "react-apexcharts";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  ticketPriorityChartOptions,
  ticketPriorityChartSeries,
  ticketStatusChartOptions,
  ticketStatusChartSeries,
} from "./charts/ticketSummaryReportCharts";

const TicketSummaryReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <><main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="font-display font-bold text-[21px]">
        Ticket Summary Report
      </h1>
      <p className="text-[12.5px] mt-1 u-color-text-tertiary">
        Support ticket status overview
      </p>
    </div>
    <button
      type="button"
      className="btn btn-outline !text-[12.5px]"
    
      onClick={() => setExportOpen(true)}
    >
      <i className="icon-download text-[13px]" />
      خروجی
    </button>
  </div>
  {/* ============ Comparison Strip: Last Period -> This Period ============ */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    <div className="surface-card is-interactive p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="icon-chip is-info size-9">
          <i className="icon-inbox text-[16px] leading-none" />
        </span>
        <span className="badge-soft badge-danger inline-flex items-center gap-1 !text-[11px]">
          <i className="icon-trending-up text-[11px] leading-none" />
          +6%
        </span>
      </div>
      <p className="text-[11.5px] u-color-text-tertiary mb-1">Open Tickets</p>
      <div className="flex items-center gap-2">
        <span className="text-[16px] font-display font-semibold u-color-text-tertiary">
          312
        </span>
        <i className="icon-arrow-right text-[13px] u-color-text-tertiary leading-none" />
        <span className="text-[20px] font-display font-bold leading-none">
          331
        </span>
      </div>
      <p className="text-[11px] mt-1.5 u-color-text-tertiary">
        Last period → This period
      </p>
    </div>
    <div className="surface-card is-interactive p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="icon-chip is-warning size-9">
          <i className="icon-clock text-[16px] leading-none" />
        </span>
        <span className="badge-soft badge-success inline-flex items-center gap-1 !text-[11px]">
          <i className="icon-trending-down text-[11px] leading-none" />
          -3%
        </span>
      </div>
      <p className="text-[11.5px] u-color-text-tertiary mb-1">
        Pending Tickets
      </p>
      <div className="flex items-center gap-2">
        <span className="text-[16px] font-display font-semibold u-color-text-tertiary">
          242
        </span>
        <i className="icon-arrow-right text-[13px] u-color-text-tertiary leading-none" />
        <span className="text-[20px] font-display font-bold leading-none">
          235
        </span>
      </div>
      <p className="text-[11px] mt-1.5 u-color-text-tertiary">
        Last period → This period
      </p>
    </div>
    <div className="surface-card is-interactive p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="icon-chip is-success size-9">
          <i className="icon-check-circle-2 text-[16px] leading-none" />
        </span>
        <span className="badge-soft badge-success inline-flex items-center gap-1 !text-[11px]">
          <i className="icon-trending-up text-[11px] leading-none" />
          +11%
        </span>
      </div>
      <p className="text-[11.5px] u-color-text-tertiary mb-1">
        Resolved Tickets
      </p>
      <div className="flex items-center gap-2">
        <span className="text-[16px] font-display font-semibold u-color-text-tertiary">
          252
        </span>
        <i className="icon-arrow-right text-[13px] u-color-text-tertiary leading-none" />
        <span className="text-[20px] font-display font-bold leading-none">
          280
        </span>
      </div>
      <p className="text-[11px] mt-1.5 u-color-text-tertiary">
        Last period → This period
      </p>
    </div>
    <div className="surface-card is-interactive p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="grid place-items-center size-9 rounded-lg bg-[var(--color-primary-500)] text-[#fff]">
          <i className="icon-timer text-[16px] leading-none" />
        </span>
        <span className="badge-soft badge-success inline-flex items-center gap-1 !text-[11px]">
          <i className="icon-trending-down text-[11px] leading-none" />
          -18%
        </span>
      </div>
      <p className="text-[11.5px] u-color-text-tertiary mb-1">
        Avg. Resolution Time
      </p>
      <div className="flex items-center gap-2">
        <span className="text-[16px] font-display font-semibold u-color-text-tertiary">
          9.4h
        </span>
        <i className="icon-arrow-right text-[13px] u-color-text-tertiary leading-none" />
        <span className="text-[20px] font-display font-bold leading-none">
          7.7h
        </span>
      </div>
      <p className="text-[11px] mt-1.5 u-color-text-tertiary">
        Last period → This period
      </p>
    </div>
  </div>
  {/* ============ Secondary Metrics: SLA & CSAT breakdown ============ */}
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
    <div className="surface-card p-4 flex items-center gap-3">
      <span className="icon-chip is-accent size-10 shrink-0">
        <i className="icon-target text-[17px] leading-none" />
      </span>
      <div>
        <p className="text-[11.5px] u-color-text-tertiary">انطباق SLA</p>
        <p className="text-[17px] font-display font-bold leading-none mt-1">
          94.2%
          <span className="text-[11px] font-medium u-color-text-tertiary ml-1">
            of 331 open tickets
          </span>
        </p>
      </div>
    </div>
    <div className="surface-card p-4 flex items-center gap-3">
      <span className="icon-chip is-warning size-10 shrink-0">
        <i className="icon-star text-[17px] leading-none" />
      </span>
      <div>
        <p className="text-[11.5px] u-color-text-tertiary">
          Customer Satisfaction (CSAT)
        </p>
        <p className="text-[17px] font-display font-bold leading-none mt-1">
          4.6
          <span className="text-[11px] font-medium u-color-text-tertiary ml-1">
            / 5 from 486 responses
          </span>
        </p>
      </div>
    </div>
    <div className="surface-card p-4 flex items-center gap-3">
      <span className="icon-chip is-info size-10 shrink-0">
        <i className="icon-user-check text-[17px] leading-none" />
      </span>
      <div>
        <p className="text-[11.5px] u-color-text-tertiary">
          First Response Time
        </p>
        <p className="text-[17px] font-display font-bold leading-none mt-1">
          1.8h
          <span className="text-[11px] font-medium u-color-text-tertiary ml-1">
            avg. across all agents
          </span>
        </p>
      </div>
    </div>
  </div>
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
    <div className="surface-card p-5 xl:col-span-5">
      <h2 className="font-display font-bold text-[14px] mb-1">Ticket Status</h2>
      <div className="flex items-center gap-4">
        <div className="shrink-0">
          <Chart
            options={ticketStatusChartOptions(palette)}
            series={ticketStatusChartSeries}
            type="donut"
            height={130}
            width={130}
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[12.5px]">
            <span className="size-2.5 rounded-full u-background-color-info-400" />
            Open · 34%
          </div>
          <div className="flex items-center gap-2 text-[12.5px]">
            <span className="size-2.5 rounded-full u-background-color-warning-400" />
            Pending · 24%
          </div>
          <div className="flex items-center gap-2 text-[12.5px]">
            <span className="size-2.5 rounded-full u-background-color-success-400" />
            Resolved · 28%
          </div>
          <div className="flex items-center gap-2 text-[12.5px]">
            <span className="size-2.5 rounded-full u-background-color-neutral-400" />
            Closed · 14%
          </div>
        </div>
      </div>
    </div>
    <div className="surface-card p-5 xl:col-span-7">
      <h2 className="font-display font-bold text-[14px] mb-1">
        Tickets by Priority
      </h2>
      <Chart
        options={ticketPriorityChartOptions(palette)}
        series={ticketPriorityChartSeries}
        type="bar"
        height={220}
      />
    </div>
  </div>
  {/* ============ Agent Workload Breakdown ============ */}
  <div className="surface-card !p-0 overflow-hidden">
    <div className="flex items-center justify-between p-4 pb-0">
      <h2 className="font-display font-bold text-[15px]">Agent Workload</h2>
    </div>
    <div className="divide-y divide-[var(--border-subtle)] p-4 pt-2">
      <div className="flex items-center justify-between gap-3 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="icon-chip is-info size-8 shrink-0 text-[11px] font-semibold">
            AK
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold truncate">
              Aiden Kessler
            </p>
            <p className="text-[11px] u-color-text-tertiary">
              42 tickets · 96% SLA
            </p>
          </div>
        </div>
        <div className="w-32 shrink-0">
          <div className="h-1.5 rounded-full u-background-surface-sunken_color-text-tertiary overflow-hidden">
            <div className="h-full rounded-full w-[84%] bg-[var(--color-success-500)]" />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="icon-chip is-accent size-8 shrink-0 text-[11px] font-semibold">
            PS
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold truncate">Priya Sharma</p>
            <p className="text-[11px] u-color-text-tertiary">
              38 tickets · 91% SLA
            </p>
          </div>
        </div>
        <div className="w-32 shrink-0">
          <div className="h-1.5 rounded-full u-background-surface-sunken_color-text-tertiary overflow-hidden">
            <div className="h-full rounded-full w-[76%] bg-[var(--color-success-500)]" />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="icon-chip is-warning size-8 shrink-0 text-[11px] font-semibold">
            MC
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold truncate">Marcus Chen</p>
            <p className="text-[11px] u-color-text-tertiary">
              29 tickets · 88% SLA
            </p>
          </div>
        </div>
        <div className="w-32 shrink-0">
          <div className="h-1.5 rounded-full u-background-surface-sunken_color-text-tertiary overflow-hidden">
            <div className="h-full rounded-full w-[58%] bg-[var(--color-warning-500)]" />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="grid place-items-center size-8 rounded-full u-background-surface-sunken_color-text-tertiary shrink-0 text-[11px] font-semibold">
            DK
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold truncate">Daniel Kim</p>
            <p className="text-[11px] u-color-text-tertiary">
              21 tickets · 79% SLA
            </p>
          </div>
        </div>
        <div className="w-32 shrink-0">
          <div className="h-1.5 rounded-full u-background-surface-sunken_color-text-tertiary overflow-hidden">
            <div className="h-full rounded-full w-[42%] bg-[var(--color-danger-500)]" />
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* ============ Detail Table ============ */}
  <div className="surface-card !p-0 overflow-hidden">
    <div className="flex items-center justify-between p-4 pb-0">
      <h2 className="font-display font-bold text-[15px]">Recent Tickets</h2>
    </div>
    <div className="overflow-x-auto scroll-thin p-4">
      <table className="data-table w-full min-w-[700px]">
        <thead>
          <tr>
            <th scope="col">Ticket #</th>
            <th scope="col">موضوع</th>
            <th scope="col">مشتری</th>
            <th scope="col">اولویت</th>
            <th scope="col">وضعیت</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-semibold">#TCK-4821</td>
            <td>Unable to reset password</td>
            <td className="u-color-text-tertiary">Olivia Bennett</td>
            <td>
              <span className="badge-soft badge-danger">زیاد</span>
            </td>
            <td>
              <span className="badge-soft badge-info">باز</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">#TCK-4822</td>
            <td>Invoice discrepancy on order #9012</td>
            <td className="u-color-text-tertiary">Marcus Chen</td>
            <td>
              <span className="badge-soft badge-warning">متوسط</span>
            </td>
            <td>
              <span className="badge-soft badge-warning">در انتظار</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">#TCK-4823</td>
            <td>Feature request: dark mode export</td>
            <td className="u-color-text-tertiary">Priya Sharma</td>
            <td>
              <span className="badge-soft badge-neutral">کم</span>
            </td>
            <td>
              <span className="badge-soft badge-success">حل‌شده</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">#TCK-4824</td>
            <td>App crashes on checkout</td>
            <td className="u-color-text-tertiary">Daniel Kim</td>
            <td>
              <span className="badge-soft badge-danger">زیاد</span>
            </td>
            <td>
              <span className="badge-soft badge-info">باز</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">#TCK-4825</td>
            <td>Refund not processed</td>
            <td className="u-color-text-tertiary">Isabella Rossi</td>
            <td>
              <span className="badge-soft badge-warning">متوسط</span>
            </td>
            <td>
              <span className="badge-soft badge-neutral">بسته</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">#TCK-4826</td>
            <td>Cannot upload profile photo</td>
            <td className="u-color-text-tertiary">Marco Diaz</td>
            <td>
              <span className="badge-soft badge-neutral">کم</span>
            </td>
            <td>
              <span className="badge-soft badge-info">باز</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">#TCK-4827</td>
            <td>API rate limit errors on webhook</td>
            <td className="u-color-text-tertiary">Sofia Reyes</td>
            <td>
              <span className="badge-soft badge-danger">زیاد</span>
            </td>
            <td>
              <span className="badge-soft badge-warning">در انتظار</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">#TCK-4828</td>
            <td>Billing address not saving</td>
            <td className="u-color-text-tertiary">Ethan Brooks</td>
            <td>
              <span className="badge-soft badge-neutral">کم</span>
            </td>
            <td>
              <span className="badge-soft badge-success">حل‌شده</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">#TCK-4829</td>
            <td>Two-factor login loop</td>
            <td className="u-color-text-tertiary">Priya Sharma</td>
            <td>
              <span className="badge-soft badge-danger">زیاد</span>
            </td>
            <td>
              <span className="badge-soft badge-info">باز</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">#TCK-4830</td>
            <td>Export to CSV missing columns</td>
            <td className="u-color-text-tertiary">Noah Bennett</td>
            <td>
              <span className="badge-soft badge-warning">متوسط</span>
            </td>
            <td>
              <span className="badge-soft badge-success">حل‌شده</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</main>
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Support Tickets"
      />
</>
  )
}

export default TicketSummaryReport