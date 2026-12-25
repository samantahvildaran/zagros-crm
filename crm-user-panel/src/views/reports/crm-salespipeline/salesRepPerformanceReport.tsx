import { useState } from "react";
import Chart from "react-apexcharts";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  repQuotaChartOptions,
  repQuotaChartSeries,
  repRevenueChartOptions,
  repRevenueChartSeries,
} from "./charts/salesRepPerformanceReportCharts";

const SalesRepPerformanceReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <><main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="font-display font-bold text-[21px]">
        Sales Rep Performance Report
      </h1>
      <p className="text-[12.5px] mt-1 u-color-text-tertiary">
        Quota attainment · Current quarter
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
  {/* ============ Segmented Tab Summary ============ */}
  <div className="surface-card p-4">
    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
      <h2 className="font-display font-bold text-[14px]">
        Rep Performance Segments
      </h2>
      <p className="text-[11.5px] u-color-text-tertiary">
        <i className="icon-users text-[12px] leading-none align-[-1px]" /> 5
        reps tracked · 129 deals closed · $1.06M revenue
      </p>
    </div>
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        className="inline-flex items-center gap-2 pl-3 pr-2.5 py-1.5 rounded-full text-[12.5px] font-semibold bg-[var(--color-primary-600)] text-[#fff]"
      >
        <i className="icon-layout-grid text-[13px] leading-none" /> All Reps
        <span className="grid place-items-center min-w-[20px] h-5 px-1 rounded-full text-[10.5px] font-bold bg-[rgba(255,255,255,0.25)] text-[#fff]">
          11
        </span>
      </button>
      <button
        type="button"
        className="inline-flex items-center gap-2 pl-3 pr-2.5 py-1.5 rounded-full text-[12.5px] font-semibold u-background-surface-sunken text-[var(--color-success-700)]"
      >
        <i className="icon-crown text-[13px] leading-none" /> Overachievers
        (110%+)
        <span className="grid place-items-center min-w-[20px] h-5 px-1 rounded-full text-[10.5px] font-bold badge-solid-success">
          3
        </span>
      </button>
      <button
        type="button"
        className="inline-flex items-center gap-2 pl-3 pr-2.5 py-1.5 rounded-full text-[12.5px] font-semibold u-background-surface-sunken text-[var(--color-warning-700)]"
      >
        <i className="icon-target text-[13px] leading-none" /> On Track
        (90-109%)
        <span className="grid place-items-center min-w-[20px] h-5 px-1 rounded-full text-[10.5px] font-bold badge-solid-warning">
          5
        </span>
      </button>
      <button
        type="button"
        className="inline-flex items-center gap-2 pl-3 pr-2.5 py-1.5 rounded-full text-[12.5px] font-semibold u-background-surface-sunken text-[var(--color-danger-700)]"
      >
        <i className="icon-trending-down text-[13px] leading-none" /> At Risk
        (&lt;90%)
        <span className="grid place-items-center min-w-[20px] h-5 px-1 rounded-full text-[10.5px] font-bold badge-solid-danger">
          3
        </span>
      </button>
      <button
        type="button"
        className="inline-flex items-center gap-2 pl-3 pr-2.5 py-1.5 rounded-full text-[12.5px] font-semibold u-background-surface-sunken text-[var(--color-info-700)]"
      >
        <i className="icon-phone text-[13px] leading-none" /> New Hires (&lt;90
        days)
        <span className="grid place-items-center min-w-[20px] h-5 px-1 rounded-full text-[10.5px] font-bold badge-solid-info">
          2
        </span>
      </button>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4 pt-4 border-t border-[var(--border-subtle)]">
      <div>
        <p className="text-[19px] font-display font-bold leading-none">129</p>
        <p className="text-[11px] mt-1 u-color-text-tertiary">
          Deals Closed{" "}
          <span className="badge-soft badge-success ml-1 !text-[9.5px] !px-1.5 !py-0">
            <i className="icon-trending-up text-[9px] leading-none" /> 8%
          </span>
        </p>
      </div>
      <div>
        <p className="text-[19px] font-display font-bold leading-none">
          $1.06M
        </p>
        <p className="text-[11px] mt-1 u-color-text-tertiary">
          Total Revenue{" "}
          <span className="badge-soft badge-success ml-1 !text-[9.5px] !px-1.5 !py-0">
            <i className="icon-trending-up text-[9px] leading-none" /> 12%
          </span>
        </p>
      </div>
      <div>
        <p className="text-[19px] font-display font-bold leading-none">94%</p>
        <p className="text-[11px] mt-1 u-color-text-tertiary">
          Avg. Quota Attainment
        </p>
      </div>
      <div>
        <p className="text-[19px] font-display font-bold leading-none">
          $8,217
        </p>
        <p className="text-[11px] mt-1 u-color-text-tertiary">
          Avg. Deal Size{" "}
          <span className="badge-soft badge-danger ml-1 !text-[9.5px] !px-1.5 !py-0">
            <i className="icon-trending-down text-[9px] leading-none" /> 3%
          </span>
        </p>
      </div>
    </div>
  </div>
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
    <div className="surface-card p-5 xl:col-span-8">
      <h2 className="font-display font-bold text-[14px] mb-1">
        Revenue by Rep
      </h2>
      <Chart
        options={repRevenueChartOptions(palette)}
        series={repRevenueChartSeries}
        type="bar"
        height={260}
      />
    </div>
    <div className="surface-card p-5 xl:col-span-4">
      <h2 className="font-display font-bold text-[14px] mb-1">
        Quota Attainment
      </h2>
      <Chart
        options={repQuotaChartOptions(palette)}
        series={repQuotaChartSeries}
        type="donut"
        height={220}
      />
    </div>
  </div>
  {/* ============ Leaderboard ============ */}
  <div className="surface-card !p-0 overflow-hidden">
    <div className="flex items-center justify-between p-4 pb-0">
      <h2 className="font-display font-bold text-[15px]">Rep Leaderboard</h2>
      <span className="text-[11.5px] u-color-text-tertiary">
        <i className="icon-medal text-[12px] leading-none align-[-1px]" /> Top
        performer: Priya Nathan
      </span>
    </div>
    <div className="overflow-x-auto scroll-thin p-4">
      <table className="data-table w-full min-w-[720px]">
        <thead>
          <tr>
            <th scope="col">Rep</th>
            <th scope="col">Deals Closed</th>
            <th scope="col">Calls / Meetings</th>
            <th scope="col">نرخ موفقیت</th>
            <th scope="col">درآمد</th>
            <th scope="col">Quota Attainment</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-semibold">Priya Nathan</td>
            <td>34</td>
            <td>142 / 38</td>
            <td>62%</td>
            <td>$286,400.00</td>
            <td>
              <span className="badge-soft badge-success">118%</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Marcus Whitfield</td>
            <td>29</td>
            <td>118 / 31</td>
            <td>57%</td>
            <td>$241,900.00</td>
            <td>
              <span className="badge-soft badge-success">104%</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Elena Ruiz</td>
            <td>26</td>
            <td>109 / 27</td>
            <td>54%</td>
            <td>$213,000.00</td>
            <td>
              <span className="badge-soft badge-warning">92%</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Daniel Ovbiagele</td>
            <td>22</td>
            <td>96 / 24</td>
            <td>49%</td>
            <td>$178,650.00</td>
            <td>
              <span className="badge-soft badge-warning">87%</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Sofia Lindqvist</td>
            <td>18</td>
            <td>81 / 19</td>
            <td>41%</td>
            <td>$142,300.00</td>
            <td>
              <span className="badge-soft badge-danger">71%</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Marco Diaz</td>
            <td>25</td>
            <td>103 / 25</td>
            <td>52%</td>
            <td>$198,750.00</td>
            <td>
              <span className="badge-soft badge-warning">96%</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Priya Sharma</td>
            <td>31</td>
            <td>127 / 33</td>
            <td>59%</td>
            <td>$254,600.00</td>
            <td>
              <span className="badge-soft badge-success">112%</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">James O'Brien</td>
            <td>20</td>
            <td>88 / 21</td>
            <td>45%</td>
            <td>$156,900.00</td>
            <td>
              <span className="badge-soft badge-warning">88%</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Emily Chen</td>
            <td>27</td>
            <td>114 / 29</td>
            <td>56%</td>
            <td>$221,300.00</td>
            <td>
              <span className="badge-soft badge-success">106%</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Ahmed Rahman</td>
            <td>16</td>
            <td>74 / 17</td>
            <td>38%</td>
            <td>$128,400.00</td>
            <td>
              <span className="badge-soft badge-danger">68%</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Olivia Bennett</td>
            <td>24</td>
            <td>99 / 23</td>
            <td>50%</td>
            <td>$189,200.00</td>
            <td>
              <span className="badge-soft badge-warning">93%</span>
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
        entity="Sales Rep Performance Data"
      />
</>
  )
}

export default SalesRepPerformanceReport