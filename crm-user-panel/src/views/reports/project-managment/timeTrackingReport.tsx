import { useState } from "react";
import Chart from "react-apexcharts";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  timeTrackingProjectChartOptions,
  timeTrackingProjectChartSeries,
  timeTrackingTrendChartOptions,
  timeTrackingTrendChartSeries,
} from "./charts/timeTrackingReportCharts";

const TimeTrackingReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[21px]">
              Time Tracking Report
            </h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              Hours logged this week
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
        {/* ============ KPI + Radial Score ============ */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* Radial ring: Timesheet Compliance Score */}
          <div className="surface-card p-5 xl:col-span-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[14px]">
                Timesheet Compliance
              </h2>
              <span className="badge-soft badge-success !text-[11px]">
                <i className="icon-trending-up text-[11px] me-1" />
                +4.5 pts
              </span>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative size-[168px] rounded-full grid place-items-center bg-[conic-gradient(var(--color-success-500)_0%_91%,color-mix(in_srgb,var(--color-success-500)_12%,transparent)_91%_100%)]">
                <div className="absolute inset-[10px] rounded-full grid place-items-center text-center u-background-surface-base">
                  <div>
                    <p className="font-display font-bold text-[30px] leading-none">
                      91%
                    </p>
                    <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                      Compliance Score
                    </p>
                    <span className="badge-soft badge-success !text-[10px] mt-1.5 inline-block">
                      طبق برنامه
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="xl:col-span-8 grid grid-cols-2 lg:grid-cols-2 gap-4 content-start">
            <div className="surface-card is-interactive p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="icon-chip is-primary size-9">
                  <i className="icon-timer text-[16px] leading-none" />
                </span>
                <span className="badge-soft badge-success !text-[10.5px]">
                  <i className="icon-arrow-up-right text-[10px] me-0.5" />
                  6.2%
                </span>
              </div>
              <p className="text-[20px] font-display font-bold leading-none">
                242.5
              </p>
              <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                Hours Logged
              </p>
            </div>
            <div className="surface-card is-interactive p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="icon-chip is-info size-9">
                  <i className="icon-users text-[16px] leading-none" />
                </span>
                <span className="badge-soft badge-neutral !text-[10.5px]">
                  stable
                </span>
              </div>
              <p className="text-[20px] font-display font-bold leading-none">
                6
              </p>
              <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                Team Members
              </p>
            </div>
            <div className="surface-card is-interactive p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="icon-chip is-accent size-9">
                  <i className="icon-layers text-[16px] leading-none" />
                </span>
                <span className="badge-soft badge-success !text-[10.5px]">
                  <i className="icon-arrow-up-right text-[10px] me-0.5" />1
                </span>
              </div>
              <p className="text-[20px] font-display font-bold leading-none">
                5
              </p>
              <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                Active Projects
              </p>
            </div>
            <div className="surface-card is-interactive p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="icon-chip is-success size-9">
                  <i className="icon-gauge text-[16px] leading-none" />
                </span>
                <span className="badge-soft badge-warning !text-[10.5px]">
                  <i className="icon-arrow-down-right text-[10px] me-0.5" />
                  0.3
                </span>
              </div>
              <p className="text-[20px] font-display font-bold leading-none">
                7.1
              </p>
              <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                Avg. Hrs / Day
              </p>
            </div>
          </div>
        </div>
        {/* ============ Billable vs Overtime Breakdown ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="surface-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="icon-chip is-primary size-8">
                <i className="icon-percent text-[14px] leading-none" />
              </span>
              <p className="text-[12.5px] font-semibold">Billable Hours</p>
            </div>
            <p className="text-[19px] font-display font-bold leading-none">
              198.0{" "}
              <span className="text-[11.5px] font-normal u-color-text-tertiary">
                / 242.5
              </span>
            </p>
            <div className="h-1.5 rounded-full mt-2 overflow-hidden bg-[color-mix(in_srgb,var(--color-primary-500)_15%,transparent)]">
              <div className="h-full rounded-full w-[81.6%] bg-[var(--color-primary-500)]" />
            </div>
            <p className="text-[11px] mt-1.5 u-color-text-tertiary">
              81.6% of logged time is billable
            </p>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="icon-chip is-warning size-8">
                <i className="icon-clock text-[14px] leading-none" />
              </span>
              <p className="text-[12.5px] font-semibold">Overtime Logged</p>
            </div>
            <p className="text-[19px] font-display font-bold leading-none">
              14.5{" "}
              <span className="text-[11.5px] font-normal u-color-text-tertiary">
                hrs
              </span>
            </p>
            <div className="h-1.5 rounded-full mt-2 overflow-hidden bg-[color-mix(in_srgb,var(--color-warning-500)_15%,transparent)]">
              <div className="h-full rounded-full w-[6%] bg-[var(--color-warning-500)]" />
            </div>
            <p className="text-[11px] mt-1.5 u-color-text-tertiary">
              6.0% of total hours, mostly Priya Nair
            </p>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="icon-chip is-success size-8">
                <i className="icon-award text-[14px] leading-none" />
              </span>
              <p className="text-[12.5px] font-semibold">Top Contributor</p>
            </div>
            <p className="text-[19px] font-display font-bold leading-none">
              Priya Nair
            </p>
            <p className="text-[11px] mt-1.5 u-color-text-tertiary">
              48.5 hrs logged · Orion Billing Platform
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-8">
            <h2 className="font-display font-bold text-[14px] mb-1">
              Hours Logged · Last 7 Days
            </h2>
            <Chart
              options={timeTrackingTrendChartOptions(palette)}
              series={timeTrackingTrendChartSeries}
              type="area"
              height={260}
            />
          </div>
          <div className="surface-card p-5 xl:col-span-4">
            <h2 className="font-display font-bold text-[14px] mb-1">
              Hours by Project
            </h2>
            <Chart
              options={timeTrackingProjectChartOptions(palette)}
              series={timeTrackingProjectChartSeries}
              type="donut"
              height={220}
            />
          </div>
        </div>
        {/* ============ Detail Table ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex items-center justify-between p-4 pb-0">
            <h2 className="font-display font-bold text-[15px]">Time Entries</h2>
          </div>
          <div className="overflow-x-auto scroll-thin p-4">
            <table className="data-table w-full min-w-[600px]">
              <thead>
                <tr>
                  <th scope="col">Employee</th>
                  <th scope="col">Project</th>
                  <th scope="col">ساعات</th>
                  <th scope="col">تاریخ</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">Emma Watson</td>
                  <td className="u-color-text-tertiary">Atlas CRM Revamp</td>
                  <td>7.5</td>
                  <td className="u-color-text-tertiary">2026-07-21</td>
                </tr>
                <tr>
                  <td className="font-semibold">Noah Bennett</td>
                  <td className="u-color-text-tertiary">Nimbus Mobile App</td>
                  <td>6.0</td>
                  <td className="u-color-text-tertiary">2026-07-21</td>
                </tr>
                <tr>
                  <td className="font-semibold">Priya Nair</td>
                  <td className="u-color-text-tertiary">
                    Orion Billing Platform
                  </td>
                  <td>8.0</td>
                  <td className="u-color-text-tertiary">2026-07-20</td>
                </tr>
                <tr>
                  <td className="font-semibold">Liam Fletcher</td>
                  <td className="u-color-text-tertiary">
                    Vertex Design System
                  </td>
                  <td>5.5</td>
                  <td className="u-color-text-tertiary">2026-07-20</td>
                </tr>
                <tr>
                  <td className="font-semibold">David Okafor</td>
                  <td className="u-color-text-tertiary">
                    Helios Data Migration
                  </td>
                  <td>7.0</td>
                  <td className="u-color-text-tertiary">2026-07-19</td>
                </tr>
                <tr>
                  <td className="font-semibold">Sofia Reyes</td>
                  <td className="u-color-text-tertiary">Atlas CRM Revamp</td>
                  <td>6.5</td>
                  <td className="u-color-text-tertiary">2026-07-19</td>
                </tr>
                <tr>
                  <td className="font-semibold">Marco Diaz</td>
                  <td className="u-color-text-tertiary">Nimbus Mobile App</td>
                  <td>7.5</td>
                  <td className="u-color-text-tertiary">2026-07-18</td>
                </tr>
                <tr>
                  <td className="font-semibold">Priya Nair</td>
                  <td className="u-color-text-tertiary">
                    Orion Billing Platform
                  </td>
                  <td>5.0</td>
                  <td className="u-color-text-tertiary">2026-07-18</td>
                </tr>
                <tr>
                  <td className="font-semibold">Emma Watson</td>
                  <td className="u-color-text-tertiary">
                    Vertex Design System
                  </td>
                  <td>8.0</td>
                  <td className="u-color-text-tertiary">2026-07-17</td>
                </tr>
                <tr>
                  <td className="font-semibold">Noah Bennett</td>
                  <td className="u-color-text-tertiary">
                    Helios Data Migration
                  </td>
                  <td>6.0</td>
                  <td className="u-color-text-tertiary">2026-07-17</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Time Tracking Data"
      />
    </>
  );
};

export default TimeTrackingReport;
