import { useState } from "react";
import Chart from "react-apexcharts";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  leadFunnelChartOptions,
  leadFunnelChartSeries,
  leadSourceChartOptions,
  leadSourceChartSeries,
} from "./charts/leadConversionReportCharts";

const LeadConversionReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <><main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="font-display font-bold text-[21px]">
        Lead Conversion Report
      </h1>
      <p className="text-[12.5px] mt-1 u-color-text-tertiary">
        Funnel performance · Last 30 days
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
  {/* ============ KPI Gauge Strip ============ */}
  <div className="surface-card !p-0 overflow-hidden">
    <div className="grid grid-cols-2 lg:grid-cols-5 divide-x divide-y lg:divide-y-0 divide-[var(--border-subtle)]">
      <div className="flex items-center gap-3 p-4">
        <span className="icon-chip is-primary size-10 shrink-0">
          <i className="icon-target text-[17px] leading-none" />
        </span>
        <div className="min-w-0">
          <p className="text-[20px] font-display font-bold leading-none">
            1,840
          </p>
          <p className="text-[11px] mt-1 u-color-text-tertiary truncate">
            Total Leads
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3 p-4">
        <span className="icon-chip is-info size-10 shrink-0">
          <i className="icon-badge-check text-[17px] leading-none" />
        </span>
        <div className="min-w-0">
          <p className="text-[20px] font-display font-bold leading-none">882</p>
          <p className="text-[11px] mt-1 u-color-text-tertiary truncate">
            Qualified · 47.9%
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3 p-4">
        <span className="icon-chip is-warning size-10 shrink-0">
          <i className="icon-zap text-[17px] leading-none" />
        </span>
        <div className="min-w-0">
          <p className="text-[20px] font-display font-bold leading-none">344</p>
          <p className="text-[11px] mt-1 u-color-text-tertiary truncate">
            Opportunities
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3 p-4">
        <span className="icon-chip is-success size-10 shrink-0">
          <i className="icon-trophy text-[17px] leading-none" />
        </span>
        <div className="min-w-0">
          <p className="text-[20px] font-display font-bold leading-none">93</p>
          <p className="text-[11px] mt-1 u-color-text-tertiary truncate">
            Deals Won
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3 p-4">
        <span className="icon-chip is-accent size-10 shrink-0">
          <i className="icon-percent text-[17px] leading-none" />
        </span>
        <div className="min-w-0">
          <p className="text-[20px] font-display font-bold leading-none">
            5.1%
          </p>
          <p className="text-[11px] mt-1 u-color-text-tertiary truncate">
            Lead-to-Win Rate
          </p>
        </div>
      </div>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
      <div className="flex items-center justify-between p-3.5 px-4">
        <span className="flex items-center gap-1.5 text-[11.5px] u-color-text-tertiary">
          <i className="icon-hourglass text-[12.5px]" />
          Avg. Time to Convert
        </span>
        <span className="text-[12.5px] font-display font-bold">18.4 days</span>
      </div>
      <div className="flex items-center justify-between p-3.5 px-4">
        <span className="flex items-center gap-1.5 text-[11.5px] u-color-text-tertiary">
          <i className="icon-trending-up text-[12.5px]" />
          Rate vs Last 30d
        </span>
        <span className="text-[12.5px] font-display font-bold text-[var(--color-success-600)]">
          +0.6 pts
        </span>
      </div>
      <div className="flex items-center justify-between p-3.5 px-4">
        <span className="flex items-center gap-1.5 text-[11.5px] u-color-text-tertiary">
          <i className="icon-repeat text-[12.5px]" />
          Qualified → Opp Rate
        </span>
        <span className="text-[12.5px] font-display font-bold">39.0%</span>
      </div>
      <div className="flex items-center justify-between p-3.5 px-4">
        <span className="flex items-center gap-1.5 text-[11.5px] u-color-text-tertiary">
          <i className="icon-users text-[12.5px]" />
          Avg. Deal Value
        </span>
        <span className="text-[12.5px] font-display font-bold">$6,240</span>
      </div>
    </div>
  </div>
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
    <div className="surface-card p-5 xl:col-span-7">
      <h2 className="font-display font-bold text-[14px] mb-4">
        Conversion Funnel
      </h2>
      <Chart
        options={leadFunnelChartOptions(palette)}
        series={leadFunnelChartSeries}
        type="bar"
        height={240}
      />
    </div>
    <div className="surface-card p-5 xl:col-span-5">
      <h2 className="font-display font-bold text-[14px] mb-1">
        Leads by Source
      </h2>
      <Chart
        options={leadSourceChartOptions(palette)}
        series={leadSourceChartSeries}
        type="donut"
        height={220}
      />
    </div>
  </div>
  {/* ============ Source Detail Table ============ */}
  <div className="surface-card !p-0 overflow-hidden">
    <div className="flex items-center justify-between p-4 pb-0">
      <h2 className="font-display font-bold text-[15px]">
        Conversion by Source
      </h2>
      <span className="text-[11px] u-color-text-tertiary">
        10 sources · 30 day window
      </span>
    </div>
    <div className="overflow-x-auto scroll-thin p-4">
      <table className="data-table w-full min-w-[720px]">
        <thead>
          <tr>
            <th scope="col">منبع</th>
            <th scope="col">سرنخ‌ها</th>
            <th scope="col">Deals Won</th>
            <th scope="col">نرخ تبدیل</th>
            <th scope="col">vs Prior Period</th>
            <th scope="col">وضعیت</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-semibold">Organic Search</td>
            <td>612</td>
            <td>38</td>
            <td className="u-color-color-success-600_font-weight-600">6.2%</td>
            <td className="text-[12px] text-[var(--color-success-600)]">
              <i className="icon-trending-up text-[11px]" /> +0.4
            </td>
            <td>
              <span className="badge-soft badge-success">سالم</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Referral Program</td>
            <td>384</td>
            <td>36</td>
            <td className="u-color-color-success-600_font-weight-600">9.4%</td>
            <td className="text-[12px] text-[var(--color-success-600)]">
              <i className="icon-trending-up text-[11px]" /> +1.1
            </td>
            <td>
              <span className="badge-soft badge-success">Top Performer</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">LinkedIn Ads</td>
            <td>298</td>
            <td>14</td>
            <td className="u-color-text-tertiary_font-weight-600">4.8%</td>
            <td className="text-[12px] u-color-text-tertiary">
              <i className="icon-repeat text-[11px]" /> 0.0
            </td>
            <td>
              <span className="badge-soft badge-neutral">پایدار</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Webinar Signup</td>
            <td>246</td>
            <td>17</td>
            <td className="u-color-color-success-600_font-weight-600">7.1%</td>
            <td className="text-[12px] text-[var(--color-success-600)]">
              <i className="icon-trending-up text-[11px]" /> +0.8
            </td>
            <td>
              <span className="badge-soft badge-success">سالم</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Partner Network</td>
            <td>300</td>
            <td>12</td>
            <td className="u-color-color-danger-600_font-weight-600">3.9%</td>
            <td className="text-[12px] text-[var(--color-danger-600)]">
              <i className="icon-trending-down text-[11px]" /> -0.6
            </td>
            <td>
              <span className="badge-soft badge-warning">رصد</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Google Ads</td>
            <td>418</td>
            <td>23</td>
            <td className="u-color-color-success-600_font-weight-600">5.6%</td>
            <td className="text-[12px] text-[var(--color-success-600)]">
              <i className="icon-trending-up text-[11px]" /> +0.3
            </td>
            <td>
              <span className="badge-soft badge-success">سالم</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Trade Shows</td>
            <td>142</td>
            <td>12</td>
            <td className="u-color-color-success-600_font-weight-600">8.2%</td>
            <td className="text-[12px] text-[var(--color-success-600)]">
              <i className="icon-trending-up text-[11px]" /> +1.4
            </td>
            <td>
              <span className="badge-soft badge-success">Top Performer</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Cold Outreach</td>
            <td>276</td>
            <td>7</td>
            <td className="u-color-color-danger-600_font-weight-600">2.4%</td>
            <td className="text-[12px] text-[var(--color-danger-600)]">
              <i className="icon-trending-down text-[11px]" /> -0.9
            </td>
            <td>
              <span className="badge-soft badge-danger">Underperforming</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Content Downloads</td>
            <td>190</td>
            <td>9</td>
            <td className="u-color-text-tertiary_font-weight-600">4.5%</td>
            <td className="text-[12px] u-color-text-tertiary">
              <i className="icon-repeat text-[11px]" /> +0.1
            </td>
            <td>
              <span className="badge-soft badge-neutral">پایدار</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Direct Traffic</td>
            <td>224</td>
            <td>15</td>
            <td className="u-color-color-success-600_font-weight-600">6.7%</td>
            <td className="text-[12px] text-[var(--color-success-600)]">
              <i className="icon-trending-up text-[11px]" /> +0.5
            </td>
            <td>
              <span className="badge-soft badge-success">سالم</span>
            </td>
          </tr>
        </tbody>
        <tfoot>
          <tr className="font-semibold border-t border-[var(--border-subtle)]">
            <td>Total / Blended</td>
            <td>3,090</td>
            <td>183</td>
            <td>5.9%</td>
            <td className="text-[12px] text-[var(--color-success-600)]">
              +0.3 avg
            </td>
            <td />
          </tr>
        </tfoot>
      </table>
    </div>
  </div>
</main>
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Lead Conversion Data"
      />
</>
  )
}

export default LeadConversionReport