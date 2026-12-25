import { useState } from "react";
import Chart from "react-apexcharts";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  payrollCompositionChartOptions,
  payrollCompositionChartSeries,
  payrollTrendChartOptions,
  payrollTrendChartSeries,
} from "./charts/payrollReportCharts";

const PayrollReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[21px]">
              Payroll Report
            </h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              Payroll summary for July 2026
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
                <i className="icon-banknote text-[16px]" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              $186.4K
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Gross Pay
            </p>
          </div>
          <div className="surface-card is-interactive p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="grid place-items-center size-9 rounded-lg u-background-color-danger-100_color-color-danger-700">
                <i className="icon-minus-circle text-[16px]" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              $24.2K
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              کسورات
            </p>
          </div>
          <div className="surface-card is-interactive p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-success size-9">
                <i className="icon-wallet text-[16px]" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              $162.3K
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">خالص پرداختی</p>
          </div>
          <div className="surface-card is-interactive p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-info size-9">
                <i className="icon-users text-[16px]" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              64
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Employees Paid
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-8">
            <h2 className="font-display font-bold text-[14px] mb-1">
              Net Pay Trend · Last 6 Months
            </h2>
            <Chart
              options={payrollTrendChartOptions(palette)}
              series={payrollTrendChartSeries}
              type="area"
              height={260}
            />
          </div>
          <div className="surface-card p-5 xl:col-span-4">
            <h2 className="font-display font-bold text-[14px] mb-1">
              Payroll Composition
            </h2>
            <Chart
              options={payrollCompositionChartOptions(palette)}
              series={payrollCompositionChartSeries}
              type="donut"
              height={220}
            />
          </div>
        </div>
        {/* ============ Department Split-Bar Breakdown ============ */}
        <div className="surface-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="font-display font-bold text-[15px]">
                Payroll by Department
              </h2>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                Net pay vs. deductions share of each department's gross pay
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] u-color-text-tertiary">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[var(--color-primary-500)]" />
                Net Pay
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[var(--color-danger-400)]" />
                کسورات
              </span>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="grid place-items-center size-7 rounded-md u-background-color-primary-50_color-color-primary-600">
                    <i className="icon-building-2 text-[13px] leading-none" />
                  </span>
                  <span className="text-[12.5px] font-semibold">
                    Engineering
                  </span>
                  <span className="badge-soft badge-neutral !text-[10px]">
                    22 staff
                  </span>
                </div>
                <div className="text-[12.5px] font-display font-bold">
                  $68,400{" "}
                  <span className="text-[11px] font-normal u-color-text-tertiary">
                    / $79,900 gross
                  </span>
                </div>
              </div>
              <div className="w-full h-2.5 rounded-full overflow-hidden flex bg-[var(--surface-sunken)]">
                <div className="h-full w-[85.6%] bg-[var(--color-primary-500)]" />
                <div className="h-full w-[14.4%] bg-[var(--color-danger-400)]" />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="grid place-items-center size-7 rounded-md u-background-color-primary-50_color-color-primary-600">
                    <i className="icon-briefcase text-[13px] leading-none" />
                  </span>
                  <span className="text-[12.5px] font-semibold">فروش</span>
                  <span className="badge-soft badge-neutral !text-[10px]">
                    14 staff
                  </span>
                </div>
                <div className="text-[12.5px] font-display font-bold">
                  $38,150{" "}
                  <span className="text-[11px] font-normal u-color-text-tertiary">
                    / $46,300 gross
                  </span>
                </div>
              </div>
              <div className="w-full h-2.5 rounded-full overflow-hidden flex bg-[var(--surface-sunken)]">
                <div className="h-full w-[82.4%] bg-[var(--color-primary-500)]" />
                <div className="h-full w-[17.6%] bg-[var(--color-danger-400)]" />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="grid place-items-center size-7 rounded-md u-background-color-primary-50_color-color-primary-600">
                    <i className="icon-shield text-[13px] leading-none" />
                  </span>
                  <span className="text-[12.5px] font-semibold">
                    عملیات
                  </span>
                  <span className="badge-soft badge-neutral !text-[10px]">
                    12 staff
                  </span>
                </div>
                <div className="text-[12.5px] font-display font-bold">
                  $27,860{" "}
                  <span className="text-[11px] font-normal u-color-text-tertiary">
                    / $33,500 gross
                  </span>
                </div>
              </div>
              <div className="w-full h-2.5 rounded-full overflow-hidden flex bg-[var(--surface-sunken)]">
                <div className="h-full w-[83.2%] bg-[var(--color-primary-500)]" />
                <div className="h-full w-[16.8%] bg-[var(--color-danger-400)]" />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="grid place-items-center size-7 rounded-md u-background-color-primary-50_color-color-primary-600">
                    <i className="icon-file-text text-[13px] leading-none" />
                  </span>
                  <span className="text-[12.5px] font-semibold">مالی</span>
                  <span className="badge-soft badge-neutral !text-[10px]">
                    9 staff
                  </span>
                </div>
                <div className="text-[12.5px] font-display font-bold">
                  $19,240{" "}
                  <span className="text-[11px] font-normal u-color-text-tertiary">
                    / $22,600 gross
                  </span>
                </div>
              </div>
              <div className="w-full h-2.5 rounded-full overflow-hidden flex bg-[var(--surface-sunken)]">
                <div className="h-full w-[85.1%] bg-[var(--color-primary-500)]" />
                <div className="h-full w-[14.9%] bg-[var(--color-danger-400)]" />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="grid place-items-center size-7 rounded-md u-background-color-primary-50_color-color-primary-600">
                    <i className="icon-users text-[13px] leading-none" />
                  </span>
                  <span className="text-[12.5px] font-semibold">
                    HR &amp; Admin
                  </span>
                  <span className="badge-soft badge-neutral !text-[10px]">
                    7 staff
                  </span>
                </div>
                <div className="text-[12.5px] font-display font-bold">
                  $8,650{" "}
                  <span className="text-[11px] font-normal u-color-text-tertiary">
                    / $10,100 gross
                  </span>
                </div>
              </div>
              <div className="w-full h-2.5 rounded-full overflow-hidden flex bg-[var(--surface-sunken)]">
                <div className="h-full w-[85.6%] bg-[var(--color-primary-500)]" />
                <div className="h-full w-[14.4%] bg-[var(--color-danger-400)]" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-4 border-t border-[var(--border-subtle)]">
            <div>
              <p className="text-[11px] u-color-text-tertiary">
                Avg. Deduction Rate
              </p>
              <p className="text-[15px] font-display font-bold mt-0.5 flex items-center gap-1">
                <i className="icon-percent text-[12px] u-color-text-tertiary" />
                13.0%
              </p>
            </div>
            <div>
              <p className="text-[11px] u-color-text-tertiary">
                Total Bonuses Paid
              </p>
              <p className="text-[15px] font-display font-bold mt-0.5">
                $8,600.00
              </p>
            </div>
            <div>
              <p className="text-[11px] u-color-text-tertiary">vs. June 2026</p>
              <p className="text-[15px] font-display font-bold mt-0.5 u-color-color-success-600 flex items-center gap-1">
                <i className="icon-trending-up text-[12px] leading-none" />
                +1.3%
              </p>
            </div>
            <div>
              <p className="text-[11px] u-color-text-tertiary">تاریخ پرداخت</p>
              <p className="text-[15px] font-display font-bold mt-0.5 flex items-center gap-1">
                <i className="icon-calendar text-[12px] u-color-text-tertiary" />
                Jul 31, 2026
              </p>
            </div>
          </div>
        </div>
        {/* ============ Detail Table ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex items-center justify-between p-4 pb-0">
            <h2 className="font-display font-bold text-[15px]">
              Employee Payroll
            </h2>
          </div>
          <div className="overflow-x-auto scroll-thin p-4">
            <table className="data-table w-full min-w-[640px]">
              <thead>
                <tr>
                  <th scope="col">Employee</th>
                  <th scope="col">حقوق پایه</th>
                  <th scope="col">Bonus</th>
                  <th scope="col">کسورات</th>
                  <th scope="col">خالص پرداختی</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">Michael Carter</td>
                  <td>$5,200.00</td>
                  <td className="u-color-color-success-600">$400.00</td>
                  <td className="u-color-color-danger-600">-$680.00</td>
                  <td className="font-semibold">$4,920.00</td>
                </tr>
                <tr>
                  <td className="font-semibold">Sophia Nguyen</td>
                  <td>$4,800.00</td>
                  <td className="u-color-color-success-600">$250.00</td>
                  <td className="u-color-color-danger-600">-$610.00</td>
                  <td className="font-semibold">$4,440.00</td>
                </tr>
                <tr>
                  <td className="font-semibold">Daniel Reyes</td>
                  <td>$5,600.00</td>
                  <td className="u-color-text-tertiary">$0.00</td>
                  <td className="u-color-color-danger-600">-$720.00</td>
                  <td className="font-semibold">$4,880.00</td>
                </tr>
                <tr>
                  <td className="font-semibold">Priya Sharma</td>
                  <td>$6,100.00</td>
                  <td className="u-color-color-success-600">$550.00</td>
                  <td className="u-color-color-danger-600">-$795.00</td>
                  <td className="font-semibold">$5,855.00</td>
                </tr>
                <tr>
                  <td className="font-semibold">James O'Brien</td>
                  <td>$4,300.00</td>
                  <td className="u-color-color-success-600">$150.00</td>
                  <td className="u-color-color-danger-600">-$540.00</td>
                  <td className="font-semibold">$3,910.00</td>
                </tr>
                <tr>
                  <td className="font-semibold">Sofia Reyes</td>
                  <td>$5,050.00</td>
                  <td className="u-color-color-success-600">$300.00</td>
                  <td className="u-color-color-danger-600">-$655.00</td>
                  <td className="font-semibold">$4,695.00</td>
                </tr>
                <tr>
                  <td className="font-semibold">Marco Diaz</td>
                  <td>$4,950.00</td>
                  <td className="u-color-text-tertiary">$0.00</td>
                  <td className="u-color-color-danger-600">-$605.00</td>
                  <td className="font-semibold">$4,345.00</td>
                </tr>
                <tr>
                  <td className="font-semibold">Emily Chen</td>
                  <td>$5,400.00</td>
                  <td className="u-color-color-success-600">$480.00</td>
                  <td className="u-color-color-danger-600">-$710.00</td>
                  <td className="font-semibold">$5,170.00</td>
                </tr>
                <tr>
                  <td className="font-semibold">Ahmed Rahman</td>
                  <td>$4,700.00</td>
                  <td className="u-color-color-success-600">$200.00</td>
                  <td className="u-color-color-danger-600">-$580.00</td>
                  <td className="font-semibold">$4,320.00</td>
                </tr>
                <tr>
                  <td className="font-semibold">Olivia Bennett</td>
                  <td>$6,300.00</td>
                  <td className="u-color-color-success-600">$600.00</td>
                  <td className="u-color-color-danger-600">-$845.00</td>
                  <td className="font-semibold">$6,055.00</td>
                </tr>
                <tr>
                  <td className="font-semibold">Lucas Bianchi</td>
                  <td>$5,000.00</td>
                  <td className="u-color-text-tertiary">$0.00</td>
                  <td className="u-color-color-danger-600">-$625.00</td>
                  <td className="font-semibold">$4,375.00</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Payroll Records"
      />
    </>
  );
};

export default PayrollReport;
