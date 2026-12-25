import { useState } from "react";
import Chart from "react-apexcharts";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  supplierRadarChartOptions,
  supplierRadarChartSeries,
  supplierScoreChartOptions,
  supplierScoreChartSeries,
} from "./charts/supplierPerformanceReportCharts";

const SupplierPerformanceReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <><main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="font-display font-bold text-[21px]">
        Supplier Performance Report
      </h1>
      <p className="text-[12.5px] mt-1 u-color-text-tertiary">
        Ranked by overall score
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
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
    <div className="surface-card is-interactive p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="icon-chip is-primary size-9">
          <i className="icon-truck text-[16px] leading-none" />
        </span>
      </div>
      <p className="text-[20px] font-display font-bold leading-none">5</p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">
        Active Suppliers
      </p>
    </div>
    <div className="surface-card is-interactive p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="icon-chip is-success size-9">
          <i className="icon-check-circle-2 text-[16px] leading-none" />
        </span>
      </div>
      <p className="text-[20px] font-display font-bold leading-none">86.8%</p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">
        Avg. On-Time Delivery
      </p>
    </div>
    <div className="surface-card is-interactive p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="grid place-items-center size-9 rounded-lg u-background-color-warning-100_color-color-warning-700">
          <i className="icon-shield-alert text-[16px] leading-none" />
        </span>
      </div>
      <p className="text-[20px] font-display font-bold leading-none">2.4%</p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">
        Avg. Defect Rate
      </p>
    </div>
    <div className="surface-card is-interactive p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="icon-chip is-info size-9">
          <i className="icon-timer text-[16px] leading-none" />
        </span>
      </div>
      <p className="text-[20px] font-display font-bold leading-none">
        5.8 days
      </p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">میانگین زمان تأمین</p>
    </div>
  </div>
  {/* ============ Milestone Progress Widget ============ */}
  <div className="surface-card p-5">
    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h2 className="font-display font-bold text-[15px]">
          Annual Sourcing Plan Progress
        </h2>
        <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
          FY2026 procurement milestones · updated Aug 1, 2026
        </p>
      </div>
      <span className="badge-soft badge-info">Q3 in progress</span>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <div className="lg:col-span-2">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[12.5px] font-semibold">
            Contract Cycle Completion
          </span>
          <span className="text-[13.5px] font-display font-bold text-[var(--color-primary-600)]">
            62%
          </span>
        </div>
        <div className="relative">
          <div className="relative h-2.5 rounded-full overflow-hidden bg-[var(--color-neutral-200)]">
            <div className="h-full rounded-full w-[62%] bg-[linear-gradient(90deg,var(--color-primary-500),var(--color-primary-600))]" />
          </div>
          <span className="absolute top-1/2 -translate-y-1/2 size-2.5 rounded-full ring-2 left-[25%] bg-[var(--surface-base)] border-2 border-[var(--color-primary-500)]" />
          <span className="absolute top-1/2 -translate-y-1/2 size-2.5 rounded-full ring-2 left-[50%] bg-[var(--surface-base)] border-2 border-[var(--color-primary-500)]" />
          <span className="absolute top-1/2 -translate-y-1/2 size-2.5 rounded-full ring-2 left-[75%] bg-[var(--surface-base)] border-2 border-[var(--color-neutral-300)]" />
        </div>
        <div className="flex items-center justify-between mt-1.5 text-[10.5px] u-color-text-tertiary">
          <span>0%</span>
          <span>25% · RFQ Closed</span>
          <span>50% · Contracts Signed</span>
          <span>75% · Mid-Year Audit</span>
          <span>100% · Renewal</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 content-start">
        <div className="p-3 rounded-lg bg-[var(--surface-sunken)]">
          <p className="text-[10.5px] u-color-text-tertiary">
            Suppliers Onboarded
          </p>
          <p className="text-[16px] font-display font-bold mt-0.5">5 / 8</p>
        </div>
        <div className="p-3 rounded-lg bg-[var(--surface-sunken)]">
          <p className="text-[10.5px] u-color-text-tertiary">
            Days to Mid-Year Audit
          </p>
          <p className="text-[16px] font-display font-bold mt-0.5">27</p>
        </div>
        <div className="p-3 rounded-lg bg-[var(--surface-sunken)]">
          <p className="text-[10.5px] u-color-text-tertiary">
            Cost Savings YTD
          </p>
          <p className="text-[16px] font-display font-bold mt-0.5 text-[var(--color-success-600)]">
            $184K
          </p>
        </div>
        <div className="p-3 rounded-lg bg-[var(--surface-sunken)]">
          <p className="text-[10.5px] u-color-text-tertiary">
            Compliance Score
          </p>
          <p className="text-[16px] font-display font-bold mt-0.5">94.1%</p>
        </div>
      </div>
    </div>
  </div>
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
    <div className="surface-card p-5 xl:col-span-8">
      <h2 className="font-display font-bold text-[14px] mb-1">
        Overall Score by Supplier
      </h2>
      <Chart
        options={supplierScoreChartOptions(palette)}
        series={supplierScoreChartSeries}
        type="bar"
        height={260}
      />
    </div>
    <div className="surface-card p-5 xl:col-span-4">
      <h2 className="font-display font-bold text-[14px] mb-1">
        On-Time vs Defect Rate
      </h2>
      <Chart
        options={supplierRadarChartOptions(palette)}
        series={supplierRadarChartSeries}
        type="radar"
        height={240}
      />
    </div>
  </div>
  {/* ============ Risk & Category Breakdown ============ */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    <div className="surface-card p-4">
      <div className="flex items-center gap-2 mb-1">
        <span className="grid place-items-center size-7 rounded-md badge-solid-success">
          <i className="icon-shield-check text-[13px] leading-none" />
        </span>
        <span className="text-[12.5px] font-semibold">Low Risk</span>
      </div>
      <p className="text-[19px] font-display font-bold leading-none mt-2">
        3 Suppliers
      </p>
      <p className="text-[11px] mt-1 u-color-text-tertiary">
        Score ≥ 90, no open corrective actions
      </p>
    </div>
    <div className="surface-card p-4">
      <div className="flex items-center gap-2 mb-1">
        <span className="grid place-items-center size-7 rounded-md u-background-color-warning-100_color-color-warning-700">
          <i className="icon-alert-triangle text-[13px] leading-none" />
        </span>
        <span className="text-[12.5px] font-semibold">Moderate Risk</span>
      </div>
      <p className="text-[19px] font-display font-bold leading-none mt-2">
        5 Suppliers
      </p>
      <p className="text-[11px] mt-1 u-color-text-tertiary">
        Score 65–89, minor delivery variance
      </p>
    </div>
    <div className="surface-card p-4">
      <div className="flex items-center gap-2 mb-1">
        <span className="grid place-items-center size-7 rounded-md badge-solid-danger">
          <i className="icon-octagon-alert text-[13px] leading-none" />
        </span>
        <span className="text-[12.5px] font-semibold">ریسک بالا</span>
      </div>
      <p className="text-[19px] font-display font-bold leading-none mt-2">
        2 Suppliers
      </p>
      <p className="text-[11px] mt-1 u-color-text-tertiary">
        Score &lt; 65, escalation recommended
      </p>
    </div>
  </div>
  {/* ============ Detail Table ============ */}
  <div className="surface-card !p-0 overflow-hidden">
    <div className="flex items-center justify-between p-4 pb-0">
      <h2 className="font-display font-bold text-[15px]">Supplier Scorecard</h2>
    </div>
    <div className="overflow-x-auto scroll-thin p-4">
      <table className="data-table w-full min-w-[640px]">
        <thead>
          <tr>
            <th scope="col">تأمین‌کننده</th>
            <th scope="col">On-Time Delivery</th>
            <th scope="col">Defect Rate</th>
            <th scope="col">Avg Lead Time</th>
            <th scope="col">امتیاز</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-semibold">Nova Components</td>
            <td className="u-color-color-success-600">97.2%</td>
            <td className="u-color-color-success-600">0.4%</td>
            <td>3.2 days</td>
            <td>
              <span className="badge-soft badge-success">96</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Brightpack Ltd</td>
            <td className="u-color-color-success-600">94.8%</td>
            <td className="u-color-color-success-600">0.9%</td>
            <td>4.1 days</td>
            <td>
              <span className="badge-soft badge-success">92</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Skyline Textiles</td>
            <td className="u-color-color-warning-600">88.1%</td>
            <td className="u-color-color-warning-600">2.1%</td>
            <td>5.6 days</td>
            <td>
              <span className="badge-soft badge-warning">81</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Everline Supplies</td>
            <td className="u-color-color-warning-600">82.4%</td>
            <td className="u-color-color-warning-600">3.0%</td>
            <td>6.8 days</td>
            <td>
              <span className="badge-soft badge-warning">74</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Harbor Freight Co.</td>
            <td className="u-color-color-danger-600">71.6%</td>
            <td className="u-color-color-danger-600">5.8%</td>
            <td>9.4 days</td>
            <td>
              <span className="badge-soft badge-danger">58</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Northwind Fabrication</td>
            <td className="u-color-color-success-600">95.4%</td>
            <td className="u-color-color-success-600">0.6%</td>
            <td>3.8 days</td>
            <td>
              <span className="badge-soft badge-success">94</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Solaris Metalworks</td>
            <td className="u-color-color-warning-600">89.7%</td>
            <td className="u-color-color-warning-600">1.8%</td>
            <td>5.0 days</td>
            <td>
              <span className="badge-soft badge-warning">83</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Cascade Logistics Group</td>
            <td className="u-color-color-success-600">93.2%</td>
            <td className="u-color-color-success-600">1.1%</td>
            <td>4.4 days</td>
            <td>
              <span className="badge-soft badge-success">90</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Redstone Packaging</td>
            <td className="u-color-color-warning-600">85.9%</td>
            <td className="u-color-color-warning-600">2.6%</td>
            <td>6.1 days</td>
            <td>
              <span className="badge-soft badge-warning">77</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Meridian Hardware Co.</td>
            <td className="u-color-color-danger-600">76.3%</td>
            <td className="u-color-color-danger-600">4.7%</td>
            <td>8.2 days</td>
            <td>
              <span className="badge-soft badge-danger">64</span>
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
        entity="Supplier Performance Data"
      />
</>
  )
}

export default SupplierPerformanceReport