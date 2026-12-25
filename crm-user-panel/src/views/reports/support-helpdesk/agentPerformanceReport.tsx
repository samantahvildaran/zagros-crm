import { useState } from "react";
import Chart from "react-apexcharts";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  CSAT_SCORES,
  csatGaugeOptions,
} from "./charts/agentPerformanceReportCharts";

const AgentPerformanceReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[21px]">
              Agent Performance Report
            </h1>
            <p className="text-[12.5px] mt-1 text-tertiary">
              Support agent ranking · Last 30 days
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
        {/* ============ KPI Strip: icon-badge cards with hover accent bars ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-6">
            <div className="relative p-4 lg:p-5 border-e border-color-subtle group">
              <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-primary-600" />
              <div className="flex items-start justify-between">
                <span className="icon-chip is-primary size-9">
                  <i className="icon-headset text-[15px] leading-none" />
                </span>
              </div>
              <p className="text-[19px] font-display font-bold leading-none mt-3">
                12
              </p>
              <p className="text-[11px] mt-1.5 text-tertiary">
                Active Agents · 10 online
              </p>
            </div>
            <div className="relative p-4 lg:p-5 border-e border-color-subtle group">
              <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-success-600" />
              <div className="flex items-start justify-between">
                <span className="icon-chip is-success size-9">
                  <i className="icon-check-circle-2 text-[15px] leading-none" />
                </span>
                <span className="flex items-center gap-0.5 text-[10.5px] font-semibold u-color-color-success-600">
                  <i className="icon-trending-up text-[11px]" />
                  7.8%
                </span>
              </div>
              <p className="text-[19px] font-display font-bold leading-none mt-3">
                1,860
              </p>
              <p className="text-[11px] mt-1.5 text-tertiary">
                Tickets Resolved
              </p>
            </div>
            <div className="relative p-4 lg:p-5 border-e border-color-subtle group">
              <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-accent-600" />
              <div className="flex items-start justify-between">
                <span className="icon-chip is-accent size-9">
                  <i className="icon-timer text-[15px] leading-none" />
                </span>
                <span className="flex items-center gap-0.5 text-[10.5px] font-semibold u-color-color-success-600">
                  <i className="icon-trending-up text-[11px]" />
                  4.1%
                </span>
              </div>
              <p className="text-[19px] font-display font-bold leading-none mt-3">
                3h 06m
              </p>
              <p className="text-[11px] mt-1.5 text-tertiary">
                Avg. Resolution Time
              </p>
            </div>
            <div className="relative p-4 lg:p-5 border-e border-color-subtle group">
              <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-info-600" />
              <div className="flex items-start justify-between">
                <span className="icon-chip is-info size-9">
                  <i className="icon-smile text-[15px] leading-none" />
                </span>
              </div>
              <p className="text-[19px] font-display font-bold leading-none mt-3">
                89%
              </p>
              <p className="text-[11px] mt-1.5 text-tertiary">Avg. CSAT</p>
            </div>
            <div className="relative p-4 lg:p-5 border-e border-color-subtle group">
              <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-warning-600" />
              <div className="flex items-start justify-between">
                <span className="icon-chip is-warning size-9">
                  <i className="icon-phone text-[15px] leading-none" />
                </span>
              </div>
              <p className="text-[19px] font-display font-bold leading-none mt-3">
                2,104
              </p>
              <p className="text-[11px] mt-1.5 text-tertiary">
                First Response &lt; 5m
              </p>
            </div>
            <div className="relative p-4 lg:p-5 col-span-2 sm:col-span-1 group">
              <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-danger-600" />
              <div className="flex items-start justify-between">
                <span className="icon-chip is-danger size-9">
                  <i className="icon-x-circle text-[15px] leading-none" />
                </span>
                <span className="flex items-center gap-0.5 text-[10.5px] font-semibold u-color-color-danger-600">
                  <i className="icon-trending-down text-[11px]" />
                  1.6%
                </span>
              </div>
              <p className="text-[19px] font-display font-bold leading-none mt-3">
                3.4%
              </p>
              <p className="text-[11px] mt-1.5 text-tertiary">
                Escalation Rate
              </p>
            </div>
          </div>
        </div>
        {/* ============ Channel & Workload Breakdown ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="surface-card p-4">
            <h2 className="font-display font-bold text-[13.5px] mb-3">
              Tickets by Channel
            </h2>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-message-circle text-[12px] u-color-color-primary-600" />
                    گفتگو
                  </span>
                  <span className="font-semibold">48%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
                  <div className="h-full rounded-full w-[48%] bg-[var(--color-primary-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-phone text-[12px] u-color-color-accent-600" />
                    تلفن
                  </span>
                  <span className="font-semibold">31%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
                  <div className="h-full rounded-full w-[31%] bg-[var(--color-accent-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-mail text-[12px] u-color-color-info-600" />
                    ایمیل
                  </span>
                  <span className="font-semibold">21%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
                  <div className="h-full rounded-full w-[21%] bg-[var(--color-info-500)]" />
                </div>
              </div>
            </div>
          </div>
          <div className="surface-card p-4">
            <h2 className="font-display font-bold text-[13.5px] mb-3">
              انطباق SLA
            </h2>
            <div className="flex items-center gap-4">
              <span className="text-[26px] font-display font-bold leading-none u-color-color-success-600">
                94.2%
              </span>
              <div className="flex-1 text-[11px] text-tertiary space-y-1">
                <p className="flex items-center justify-between">
                  <span>Within SLA</span>
                  <span className="font-semibold text-primary">1,752</span>
                </p>
                <p className="flex items-center justify-between">
                  <span>Breached</span>
                  <span className="font-semibold u-color-color-danger-600">
                    108
                  </span>
                </p>
              </div>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden mt-3 bg-[var(--surface-sunken)]">
              <div className="h-full rounded-full w-[94.2%] bg-[var(--color-success-500)]" />
            </div>
          </div>
          <div className="surface-card p-4">
            <h2 className="font-display font-bold text-[13.5px] mb-3">
              Ticket Complexity Mix
            </h2>
            <div className="flex items-center justify-between text-[11.5px] py-1">
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[var(--color-success-500)]" />
                Simple (1 touch)
              </span>
              <span className="font-semibold">62%</span>
            </div>
            <div className="flex items-center justify-between text-[11.5px] py-1">
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[var(--color-warning-500)]" />
                Moderate (2-3 touches)
              </span>
              <span className="font-semibold">29%</span>
            </div>
            <div className="flex items-center justify-between text-[11.5px] py-1">
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[var(--color-danger-500)]" />
                Complex (4+ touches)
              </span>
              <span className="font-semibold">9%</span>
            </div>
          </div>
        </div>
        {/* ============ Top Agent Podium ============ */}
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[15px] mb-5">
            Top Performers This Month
          </h2>
          <div className="flex items-end justify-center gap-6 sm:gap-8">
            <div className="flex flex-col items-center">
              <span className="icon-chip is-info size-14 text-[15px] font-bold mb-2">
                RM
              </span>
              <p className="text-[12.5px] font-semibold">Rahul Mehta</p>
              <p className="text-[11px] text-tertiary mb-3">171 resolved</p>
              <div className="w-20 sm:w-24 rounded-t-lg flex items-start justify-center pt-1.5 h-[64px] bg-[linear-gradient(180deg,var(--color-info-400),var(--color-info-600))]">
                <span className="text-[16px] font-display font-bold u-color-fff">
                  2
                </span>
              </div>
            </div>
            <div className="flex flex-col items-center">
              <span className="icon-chip is-warning size-16 text-[16px] font-bold mb-2 ring-4 [--tw-ring-color:var(--color-warning-100)]">
                <i className="icon-crown text-[18px]" />
              </span>
              <p className="text-[13px] font-semibold">Sarah Whitfield</p>
              <p className="text-[11px] text-tertiary mb-3">
                186 resolved · 96% CSAT
              </p>
              <div className="w-24 sm:w-28 rounded-t-lg flex items-start justify-center pt-1.5 h-[88px] bg-[linear-gradient(180deg,var(--color-warning-400),var(--color-warning-600))]">
                <span className="text-[18px] font-display font-bold u-color-fff">
                  1
                </span>
              </div>
            </div>
            <div className="flex flex-col items-center">
              <span className="icon-chip is-accent size-14 text-[15px] font-bold mb-2">
                CD
              </span>
              <p className="text-[12.5px] font-semibold">Chloe Dubois</p>
              <p className="text-[11px] text-tertiary mb-3">158 resolved</p>
              <div className="w-20 sm:w-24 rounded-t-lg flex items-start justify-center pt-1.5 h-[48px] bg-[linear-gradient(180deg,var(--color-accent-400),var(--color-accent-600))]">
                <span className="text-[16px] font-display font-bold u-color-fff">
                  3
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Agent Scorecards ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="surface-card p-4 text-center">
            <div className="mx-auto u-width-90px_height-90px">
              <Chart
                options={csatGaugeOptions(palette, CSAT_SCORES[0])}
                series={[CSAT_SCORES[0]]}
                type="radialBar"
                height={90}
                width={90}
              />
            </div>
            <p className="text-[12px] font-semibold mt-1">S. Whitfield</p>
            <p className="text-[10.5px] text-tertiary">186 tickets</p>
          </div>
          <div className="surface-card p-4 text-center">
            <div className="mx-auto u-width-90px_height-90px">
              <Chart
                options={csatGaugeOptions(palette, CSAT_SCORES[1])}
                series={[CSAT_SCORES[1]]}
                type="radialBar"
                height={90}
                width={90}
              />
            </div>
            <p className="text-[12px] font-semibold mt-1">R. Mehta</p>
            <p className="text-[10.5px] text-tertiary">171 tickets</p>
          </div>
          <div className="surface-card p-4 text-center">
            <div className="mx-auto u-width-90px_height-90px">
              <Chart
                options={csatGaugeOptions(palette, CSAT_SCORES[2])}
                series={[CSAT_SCORES[2]]}
                type="radialBar"
                height={90}
                width={90}
              />
            </div>
            <p className="text-[12px] font-semibold mt-1">C. Dubois</p>
            <p className="text-[10.5px] text-tertiary">158 tickets</p>
          </div>
          <div className="surface-card p-4 text-center">
            <div className="mx-auto u-width-90px_height-90px">
              <Chart
                options={csatGaugeOptions(palette, CSAT_SCORES[3])}
                series={[CSAT_SCORES[3]]}
                type="radialBar"
                height={90}
                width={90}
              />
            </div>
            <p className="text-[12px] font-semibold mt-1">E. Alvarez</p>
            <p className="text-[10.5px] text-tertiary">142 tickets</p>
          </div>
          <div className="surface-card p-4 text-center">
            <div className="mx-auto u-width-90px_height-90px">
              <Chart
                options={csatGaugeOptions(palette, CSAT_SCORES[4])}
                series={[CSAT_SCORES[4]]}
                type="radialBar"
                height={90}
                width={90}
              />
            </div>
            <p className="text-[12px] font-semibold mt-1">Y. Tanaka</p>
            <p className="text-[10.5px] text-tertiary">129 tickets</p>
          </div>
        </div>
        {/* ============ Leaderboard Table ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex items-center justify-between p-4 pb-0">
            <h2 className="font-display font-bold text-[15px]">
              Agent Leaderboard
            </h2>
          </div>
          <div className="overflow-x-auto scroll-thin p-4">
            <table className="data-table w-full min-w-[720px]">
              <thead>
                <tr>
                  <th scope="col">Agent</th>
                  <th scope="col">Tickets Resolved</th>
                  <th scope="col">Avg. Resolution Time</th>
                  <th scope="col">رضایت مشتری</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">Sarah Whitfield</td>
                  <td>186</td>
                  <td className="text-tertiary">2h 14m</td>
                  <td>
                    <span className="badge-soft badge-success">96%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Rahul Mehta</td>
                  <td>171</td>
                  <td className="text-tertiary">2h 48m</td>
                  <td>
                    <span className="badge-soft badge-success">93%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Chloe Dubois</td>
                  <td>158</td>
                  <td className="text-tertiary">3h 05m</td>
                  <td>
                    <span className="badge-soft badge-warning">88%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Ethan Alvarez</td>
                  <td>142</td>
                  <td className="text-tertiary">3h 32m</td>
                  <td>
                    <span className="badge-soft badge-warning">84%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Yuki Tanaka</td>
                  <td>129</td>
                  <td className="text-tertiary">4h 51m</td>
                  <td>
                    <span className="badge-soft badge-danger">76%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Priya Sharma</td>
                  <td>121</td>
                  <td className="text-tertiary">3h 18m</td>
                  <td>
                    <span className="badge-soft badge-success">91%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Marco Diaz</td>
                  <td>114</td>
                  <td className="text-tertiary">3h 41m</td>
                  <td>
                    <span className="badge-soft badge-warning">85%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Sofia Reyes</td>
                  <td>108</td>
                  <td className="text-tertiary">3h 55m</td>
                  <td>
                    <span className="badge-soft badge-warning">83%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Daniel Cho</td>
                  <td>97</td>
                  <td className="text-tertiary">4h 12m</td>
                  <td>
                    <span className="badge-soft badge-warning">80%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Isabella Marchetti</td>
                  <td>86</td>
                  <td className="text-tertiary">5h 04m</td>
                  <td>
                    <span className="badge-soft badge-danger">74%</span>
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
        entity="Agent Performance Data"
      />
    </>
  );
};

export default AgentPerformanceReport;
