import { useState } from "react";
import Chart from "react-apexcharts";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  stockMovementChartOptions,
  stockMovementChartSeries,
} from "./charts/stockMovementReportCharts";

const StockMovementReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <><main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="font-display font-bold text-[21px]">
        Stock Movement Report
      </h1>
      <p className="text-[12.5px] mt-1 u-color-text-tertiary">
        Inbound vs outbound · Last 30 days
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
  {/* ============ Trend Chart + Movement Mix Legend ============ */}
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
    <div className="surface-card p-5 lg:col-span-2">
      <div className="flex items-center justify-between mb-1">
        <h2 className="font-display font-bold text-[15px]">
          Inbound vs Outbound · Last 30 Days
        </h2>
        <div className="flex items-center gap-3 text-[11px] u-color-text-tertiary">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full u-background-color-primary-500" />
            Inbound
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full u-background-color-warning-400" />
            Outbound
          </span>
        </div>
      </div>
      <Chart
        options={stockMovementChartOptions(palette)}
        series={stockMovementChartSeries}
        type="line"
        height={260}
      />
    </div>
    {/* ============ Donut-style legend list: Movement by Warehouse ============ */}
    <div className="surface-card p-5 flex flex-col">
      <div className="flex items-center justify-between mb-1">
        <h2 className="font-display font-bold text-[15px]">
          Movement Mix by Warehouse
        </h2>
        <span className="grid place-items-center size-7 rounded-lg badge-soft badge-neutral">
          <i className="icon-warehouse text-[13px] leading-none" />
        </span>
      </div>
      <p className="text-[11.5px] u-color-text-tertiary mb-4">
        Share of total 8,760 units moved
      </p>
      <div className="space-y-3.5 flex-1">
        <div className="flex items-center gap-3">
          <span className="size-2.5 rounded-full shrink-0 bg-[var(--color-primary-500)]" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between text-[12.5px]">
              <span className="font-semibold truncate">Central DC</span>
              <span className="font-display font-bold">3,240</span>
            </div>
            <div className="h-1.5 rounded-full mt-1.5 overflow-hidden bg-[var(--surface-sunken)]">
              <div className="h-full rounded-full w-[37%] bg-[var(--color-primary-500)]" />
            </div>
          </div>
          <span className="text-[11px] u-color-text-tertiary w-9 text-right shrink-0">
            37%
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="size-2.5 rounded-full shrink-0 bg-[var(--color-warning-400)]" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between text-[12.5px]">
              <span className="font-semibold truncate">North Hub</span>
              <span className="font-display font-bold">2,610</span>
            </div>
            <div className="h-1.5 rounded-full mt-1.5 overflow-hidden bg-[var(--surface-sunken)]">
              <div className="h-full rounded-full w-[30%] bg-[var(--color-warning-400)]" />
            </div>
          </div>
          <span className="text-[11px] u-color-text-tertiary w-9 text-right shrink-0">
            30%
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="size-2.5 rounded-full shrink-0 bg-[var(--color-info-500)]" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between text-[12.5px]">
              <span className="font-semibold truncate">South Depot</span>
              <span className="font-display font-bold">2,090</span>
            </div>
            <div className="h-1.5 rounded-full mt-1.5 overflow-hidden bg-[var(--surface-sunken)]">
              <div className="h-full rounded-full w-[24%] bg-[var(--color-info-500)]" />
            </div>
          </div>
          <span className="text-[11px] u-color-text-tertiary w-9 text-right shrink-0">
            24%
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="size-2.5 rounded-full shrink-0 bg-[var(--color-accent-500)]" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between text-[12.5px]">
              <span className="font-semibold truncate">East Annex</span>
              <span className="font-display font-bold">820</span>
            </div>
            <div className="h-1.5 rounded-full mt-1.5 overflow-hidden bg-[var(--surface-sunken)]">
              <div className="h-full rounded-full w-[9%] bg-[var(--color-accent-500)]" />
            </div>
          </div>
          <span className="text-[11px] u-color-text-tertiary w-9 text-right shrink-0">
            9%
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between pt-3 mt-3 border-t u-border-color-neutral-200 text-[11.5px]">
        <span className="u-color-text-tertiary">Fastest-moving warehouse</span>
        <span className="font-semibold flex items-center gap-1">
          <i className="icon-trending-up text-[12px] leading-none text-[var(--color-success-600)]" />
          Central DC
        </span>
      </div>
    </div>
  </div>
  {/* ============ Secondary Metrics ============ */}
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
    <div className="surface-card p-4 flex items-center gap-3">
      <span className="grid place-items-center size-10 rounded-lg badge-soft badge-danger shrink-0">
        <i className="icon-alert-triangle text-[16px] leading-none" />
      </span>
      <div className="min-w-0">
        <p className="text-[17px] font-display font-bold leading-none">6</p>
        <p className="text-[11.5px] mt-1 u-color-text-tertiary">
          SKUs Below Reorder Point
        </p>
      </div>
    </div>
    <div className="surface-card p-4 flex items-center gap-3">
      <span className="grid place-items-center size-10 rounded-lg badge-soft badge-accent shrink-0">
        <i className="icon-truck text-[16px] leading-none" />
      </span>
      <div className="min-w-0">
        <p className="text-[17px] font-display font-bold leading-none">18</p>
        <p className="text-[11.5px] mt-1 u-color-text-tertiary">
          Transfers In Transit
        </p>
      </div>
    </div>
    <div className="surface-card p-4 flex items-center gap-3">
      <span className="grid place-items-center size-10 rounded-lg badge-soft badge-success shrink-0">
        <i className="icon-clock text-[16px] leading-none" />
      </span>
      <div className="min-w-0">
        <p className="text-[17px] font-display font-bold leading-none">
          1.8 days
        </p>
        <p className="text-[11.5px] mt-1 u-color-text-tertiary">
          Avg. Dock-to-Shelf Time
        </p>
      </div>
    </div>
  </div>
  {/* ============ Movement Log ============ */}
  <div className="surface-card !p-0 overflow-hidden">
    <div className="flex items-center justify-between p-4 pb-0">
      <h2 className="font-display font-bold text-[15px]">Movement Log</h2>
    </div>
    <div className="overflow-x-auto scroll-thin p-4">
      <table className="data-table w-full min-w-[640px]">
        <thead>
          <tr>
            <th scope="col">تاریخ</th>
            <th scope="col">SKU</th>
            <th scope="col">نوع</th>
            <th scope="col">تعداد</th>
            <th scope="col">انبار</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="u-color-text-tertiary">Jul 21</td>
            <td className="font-semibold">SKU-10432</td>
            <td>
              <span className="badge-soft badge-success">In</span>
            </td>
            <td>240</td>
            <td className="u-color-text-tertiary">Central DC</td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">Jul 21</td>
            <td className="font-semibold">SKU-10298</td>
            <td>
              <span className="badge-soft badge-warning">Out</span>
            </td>
            <td>85</td>
            <td className="u-color-text-tertiary">North Hub</td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">Jul 20</td>
            <td className="font-semibold">SKU-10517</td>
            <td>
              <span className="badge-soft badge-success">In</span>
            </td>
            <td>150</td>
            <td className="u-color-text-tertiary">Central DC</td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">Jul 20</td>
            <td className="font-semibold">SKU-10112</td>
            <td>
              <span className="badge-soft badge-warning">Out</span>
            </td>
            <td>60</td>
            <td className="u-color-text-tertiary">South Depot</td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">Jul 19</td>
            <td className="font-semibold">SKU-10298</td>
            <td>
              <span className="badge-soft badge-warning">Out</span>
            </td>
            <td>40</td>
            <td className="u-color-text-tertiary">North Hub</td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">Jul 19</td>
            <td className="font-semibold">SKU-10645</td>
            <td>
              <span className="badge-soft badge-success">In</span>
            </td>
            <td>320</td>
            <td className="u-color-text-tertiary">South Depot</td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">Jul 18</td>
            <td className="font-semibold">SKU-10432</td>
            <td>
              <span className="badge-soft badge-warning">Out</span>
            </td>
            <td>95</td>
            <td className="u-color-text-tertiary">Central DC</td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">Jul 18</td>
            <td className="font-semibold">SKU-10789</td>
            <td>
              <span className="badge-soft badge-success">In</span>
            </td>
            <td>210</td>
            <td className="u-color-text-tertiary">North Hub</td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">Jul 17</td>
            <td className="font-semibold">SKU-10517</td>
            <td>
              <span className="badge-soft badge-warning">Out</span>
            </td>
            <td>70</td>
            <td className="u-color-text-tertiary">Central DC</td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">Jul 17</td>
            <td className="font-semibold">SKU-10112</td>
            <td>
              <span className="badge-soft badge-success">In</span>
            </td>
            <td>180</td>
            <td className="u-color-text-tertiary">South Depot</td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">Jul 16</td>
            <td className="font-semibold">SKU-10920</td>
            <td>
              <span className="badge-soft badge-warning">Out</span>
            </td>
            <td>55</td>
            <td className="u-color-text-tertiary">North Hub</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</main>
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Stock Movement Data"
      />
</>
  )
}

export default StockMovementReport