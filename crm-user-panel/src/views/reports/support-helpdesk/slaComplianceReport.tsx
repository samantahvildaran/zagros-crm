import { useState } from "react";
import Chart from "react-apexcharts";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  slaGaugeChartOptions,
  slaGaugeChartSeries,
  slaTrendChartOptions,
  slaTrendChartSeries,
} from "./charts/slaComplianceReportCharts";

const SlaComplianceReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[21px]">
              SLA Compliance Report
            </h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              Service level agreement performance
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
        {/* ============ KPI Cards ============ */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
          <div className="surface-card p-4 relative overflow-hidden group transition-shadow hover:shadow-md">
            <span className="absolute top-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 bg-[var(--color-success-500)]" />
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-success size-9">
                <i className="icon-shield-check text-[16px] leading-none" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              91.4%
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Met SLA{" "}
              <span className="text-[var(--color-success-600)]">+1.2%</span>
            </p>
          </div>
          <div className="surface-card p-4 relative overflow-hidden group transition-shadow hover:shadow-md">
            <span className="absolute top-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 bg-[var(--color-danger-500)]" />
            <div className="flex items-center justify-between mb-2">
              <span className="grid place-items-center size-9 rounded-lg u-background-color-danger-100_color-color-danger-700">
                <i className="icon-shield-alert text-[16px] leading-none" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              8.6%
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Breached SLA{" "}
              <span className="text-[var(--color-danger-600)]">
                107 tickets
              </span>
            </p>
          </div>
          <div className="surface-card p-4 relative overflow-hidden group transition-shadow hover:shadow-md">
            <span className="absolute top-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 bg-[var(--color-info-500)]" />
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-info size-9">
                <i className="icon-timer text-[16px] leading-none" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              18m
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Avg. First Response
            </p>
          </div>
          <div className="surface-card p-4 relative overflow-hidden group transition-shadow hover:shadow-md">
            <span className="absolute top-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 bg-[var(--color-primary-500)]" />
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-primary size-9">
                <i className="icon-ticket text-[16px] leading-none" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              1,240
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Tickets This Period
            </p>
          </div>
          <div className="surface-card p-4 relative overflow-hidden group transition-shadow hover:shadow-md">
            <span className="absolute top-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 bg-[var(--color-accent-500)]" />
            <div className="flex items-center justify-between mb-2">
              <span className="grid place-items-center size-9 rounded-lg bg-[var(--color-accent-100)] text-[var(--color-accent-700)]">
                <i className="icon-clock text-[16px] leading-none" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              3h 52m
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Avg. Resolution Time
            </p>
          </div>
          <div className="surface-card p-4 relative overflow-hidden group transition-shadow hover:shadow-md">
            <span className="absolute top-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 bg-[var(--color-warning-500)]" />
            <div className="flex items-center justify-between mb-2">
              <span className="grid place-items-center size-9 rounded-lg bg-[var(--color-warning-100)] text-[var(--color-warning-700)]">
                <i className="icon-users text-[16px] leading-none" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              96.1%
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              رضایت مشتری
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-5">
            <h2 className="font-display font-bold text-[14px] mb-3.5">
              Compliance Rate
            </h2>
            <div className="flex items-center justify-center u-height-200px">
              <Chart
                options={slaGaugeChartOptions(palette)}
                series={slaGaugeChartSeries}
                type="radialBar"
                height={200}
              />
            </div>
          </div>
          <div className="surface-card p-5 xl:col-span-7">
            <h2 className="font-display font-bold text-[14px] mb-1">
              SLA Compliance Trend · Last 6 Weeks
            </h2>
            <Chart
              options={slaTrendChartOptions(palette)}
              series={slaTrendChartSeries}
              type="line"
              height={220}
            />
          </div>
        </div>
        {/* ============ SLA by Priority / Queue Breakdown ============ */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-7">
            <h2 className="font-display font-bold text-[14px] mb-3.5">
              Compliance by Priority
            </h2>
            <div className="space-y-3.5">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12.5px] font-semibold flex items-center gap-1.5">
                    <i className="icon-flag text-[12px] leading-none text-[var(--color-danger-600)]" />
                    فوری
                  </span>
                  <span className="text-[12.5px] font-semibold">82.0%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
                  <div className="h-full rounded-full w-[82%] bg-[var(--color-danger-500)]" />
                </div>
                <p className="text-[11px] mt-1 u-color-text-tertiary">
                  210 tickets · 1h target
                </p>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12.5px] font-semibold flex items-center gap-1.5">
                    <i className="icon-flag text-[12px] leading-none text-[var(--color-warning-600)]" />
                    زیاد
                  </span>
                  <span className="text-[12.5px] font-semibold">88.4%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
                  <div className="h-full rounded-full w-[88.4%] bg-[var(--color-warning-500)]" />
                </div>
                <p className="text-[11px] mt-1 u-color-text-tertiary">
                  356 tickets · 2h target
                </p>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12.5px] font-semibold flex items-center gap-1.5">
                    <i className="icon-flag text-[12px] leading-none text-[var(--color-info-600)]" />
                    متوسط
                  </span>
                  <span className="text-[12.5px] font-semibold">93.6%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
                  <div className="h-full rounded-full w-[93.6%] bg-[var(--color-info-500)]" />
                </div>
                <p className="text-[11px] mt-1 u-color-text-tertiary">
                  468 tickets · 4h target
                </p>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12.5px] font-semibold flex items-center gap-1.5">
                    <i className="icon-flag text-[12px] leading-none text-[var(--color-success-600)]" />
                    کم
                  </span>
                  <span className="text-[12.5px] font-semibold">98.1%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
                  <div className="h-full rounded-full w-[98.1%] bg-[var(--color-success-500)]" />
                </div>
                <p className="text-[11px] mt-1 u-color-text-tertiary">
                  206 tickets · 8h target
                </p>
              </div>
            </div>
          </div>
          <div className="surface-card !p-0 overflow-hidden xl:col-span-5">
            <div className="p-5 pb-3.5">
              <h2 className="font-display font-bold text-[14px]">
                Top Teams by Breach Rate
              </h2>
            </div>
            <div className="divide-y divide-[var(--border-subtle)]">
              <div className="flex items-center justify-between px-5 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-8 rounded-lg bg-[var(--color-danger-100)] text-[var(--color-danger-700)]">
                    <i className="icon-alert-triangle text-[13px] leading-none" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Billing Support
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      142 tickets handled
                    </p>
                  </div>
                </div>
                <span className="badge-soft badge-danger">14.1% breach</span>
              </div>
              <div className="flex items-center justify-between px-5 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-8 rounded-lg bg-[var(--color-warning-100)] text-[var(--color-warning-700)]">
                    <i className="icon-alert-triangle text-[13px] leading-none" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Technical Support
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      389 tickets handled
                    </p>
                  </div>
                </div>
                <span className="badge-soft badge-warning">9.3% breach</span>
              </div>
              <div className="flex items-center justify-between px-5 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-8 rounded-lg bg-[var(--color-info-100)] text-[var(--color-info-700)]">
                    <i className="icon-alert-triangle text-[13px] leading-none" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">Onboarding</p>
                    <p className="text-[11px] u-color-text-tertiary">
                      205 tickets handled
                    </p>
                  </div>
                </div>
                <span className="badge-soft badge-info">6.8% breach</span>
              </div>
              <div className="flex items-center justify-between px-5 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-8 rounded-lg bg-[var(--color-success-100)] text-[var(--color-success-700)]">
                    <i className="icon-list-checks text-[13px] leading-none" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Account Management
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      504 tickets handled
                    </p>
                  </div>
                </div>
                <span className="badge-soft badge-success">2.4% breach</span>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Breach Table ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex items-center justify-between p-4 pb-0">
            <h2 className="font-display font-bold text-[15px]">SLA Breaches</h2>
          </div>
          <div className="overflow-x-auto scroll-thin p-4">
            <table className="data-table w-full min-w-[700px]">
              <thead>
                <tr>
                  <th scope="col">Ticket #</th>
                  <th scope="col">مشتری</th>
                  <th scope="col">SLA Target</th>
                  <th scope="col">Actual Time</th>
                  <th scope="col">Breach Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">#TCK-4790</td>
                  <td className="u-color-text-tertiary">Grace Whitman</td>
                  <td>4h</td>
                  <td>6h 42m</td>
                  <td>
                    <span className="badge-soft badge-danger">+2h 42m</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">#TCK-4802</td>
                  <td className="u-color-text-tertiary">Noah Petrov</td>
                  <td>2h</td>
                  <td>3h 15m</td>
                  <td>
                    <span className="badge-soft badge-danger">+1h 15m</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">#TCK-4809</td>
                  <td className="u-color-text-tertiary">Lena Kowalski</td>
                  <td>8h</td>
                  <td>9h 05m</td>
                  <td>
                    <span className="badge-soft badge-danger">+1h 05m</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">#TCK-4815</td>
                  <td className="u-color-text-tertiary">Amir Hussain</td>
                  <td>4h</td>
                  <td>4h 38m</td>
                  <td>
                    <span className="badge-soft badge-warning">+38m</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">#TCK-4821</td>
                  <td className="u-color-text-tertiary">Priya Sharma</td>
                  <td>2h</td>
                  <td>2h 51m</td>
                  <td>
                    <span className="badge-soft badge-warning">+51m</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">#TCK-4828</td>
                  <td className="u-color-text-tertiary">Marco Diaz</td>
                  <td>8h</td>
                  <td>11h 20m</td>
                  <td>
                    <span className="badge-soft badge-danger">+3h 20m</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">#TCK-4834</td>
                  <td className="u-color-text-tertiary">Sofia Reyes</td>
                  <td>4h</td>
                  <td>4h 47m</td>
                  <td>
                    <span className="badge-soft badge-warning">+47m</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">#TCK-4841</td>
                  <td className="u-color-text-tertiary">Daniel Cho</td>
                  <td>2h</td>
                  <td>3h 58m</td>
                  <td>
                    <span className="badge-soft badge-danger">+1h 58m</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">#TCK-4849</td>
                  <td className="u-color-text-tertiary">Isabella Marchetti</td>
                  <td>8h</td>
                  <td>8h 33m</td>
                  <td>
                    <span className="badge-soft badge-warning">+33m</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">#TCK-4856</td>
                  <td className="u-color-text-tertiary">Tariq Al-Mansour</td>
                  <td>4h</td>
                  <td>6h 09m</td>
                  <td>
                    <span className="badge-soft badge-danger">+2h 09m</span>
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
        entity="SLA Compliance Data"
      />
    </>
  );
};

export default SlaComplianceReport;
