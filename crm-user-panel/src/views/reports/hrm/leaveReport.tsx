import { useState } from "react";
import Chart from "react-apexcharts";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  leaveTrendChartOptions,
  leaveTrendChartSeries,
  leaveTypeChartOptions,
  leaveTypeChartSeries,
} from "./charts/leaveReportCharts";

const LeaveReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[21px]">Leave Report</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              Leave requests by type · July 2026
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
            <span className="absolute top-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 bg-[var(--color-primary-500)]" />
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-primary size-9">
                <i className="icon-calendar-off text-[16px] leading-none" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              68
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Total Requests
            </p>
          </div>
          <div className="surface-card p-4 relative overflow-hidden group transition-shadow hover:shadow-md">
            <span className="absolute top-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 bg-[var(--color-success-500)]" />
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-success size-9">
                <i className="icon-check-circle-2 text-[16px] leading-none" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              52
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">تأییدشده</p>
          </div>
          <div className="surface-card p-4 relative overflow-hidden group transition-shadow hover:shadow-md">
            <span className="absolute top-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 bg-[var(--color-warning-500)]" />
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-warning size-9">
                <i className="icon-clock text-[16px] leading-none" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              11
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">در انتظار</p>
          </div>
          <div className="surface-card p-4 relative overflow-hidden group transition-shadow hover:shadow-md">
            <span className="absolute top-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 bg-[var(--color-danger-500)]" />
            <div className="flex items-center justify-between mb-2">
              <span className="grid place-items-center size-9 rounded-lg u-background-color-danger-100_color-color-danger-700">
                <i className="icon-x-circle text-[16px] leading-none" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">5</p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">ردشده</p>
          </div>
          <div className="surface-card p-4 relative overflow-hidden group transition-shadow hover:shadow-md">
            <span className="absolute top-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 bg-[var(--color-info-500)]" />
            <div className="flex items-center justify-between mb-2">
              <span className="grid place-items-center size-9 rounded-lg bg-[var(--color-info-100)] text-[var(--color-info-700)]">
                <i className="icon-percent text-[16px] leading-none" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              76.5%
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Approval Rate
            </p>
          </div>
          <div className="surface-card p-4 relative overflow-hidden group transition-shadow hover:shadow-md">
            <span className="absolute top-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 bg-[var(--color-accent-500)]" />
            <div className="flex items-center justify-between mb-2">
              <span className="grid place-items-center size-9 rounded-lg bg-[var(--color-accent-100)] text-[var(--color-accent-700)]">
                <i className="icon-trending-up text-[16px] leading-none" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              2.4{" "}
              <span className="text-[11px] font-normal u-color-text-tertiary">
                days avg
              </span>
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Avg Duration{" "}
              <span className="text-[var(--color-success-600)]">+0.3</span>
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-5">
            <h2 className="font-display font-bold text-[14px] mb-1">
              Leave by Type
            </h2>
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <Chart
                  options={leaveTypeChartOptions(palette)}
                  series={leaveTypeChartSeries}
                  type="donut"
                  height={130}
                  width={130}
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[12.5px]">
                  <span className="size-2.5 rounded-full u-background-color-info-400" />
                  Sick · 34%
                </div>
                <div className="flex items-center gap-2 text-[12.5px]">
                  <span className="size-2.5 rounded-full u-background-color-primary-500" />
                  Casual · 32%
                </div>
                <div className="flex items-center gap-2 text-[12.5px]">
                  <span className="size-2.5 rounded-full u-background-color-accent-400" />
                  Annual · 24%
                </div>
                <div className="flex items-center gap-2 text-[12.5px]">
                  <span className="size-2.5 rounded-full u-background-color-danger-400" />
                  Unpaid · 10%
                </div>
              </div>
            </div>
          </div>
          <div className="surface-card p-5 xl:col-span-7">
            <h2 className="font-display font-bold text-[14px] mb-1">
              Leave Requests by Month
            </h2>
            <Chart
              options={leaveTrendChartOptions(palette)}
              series={leaveTrendChartSeries}
              type="bar"
              height={200}
            />
          </div>
        </div>
        {/* ============ Department Breakdown ============ */}
        <div className="surface-card p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-[14px]">
              Leave by Department
            </h2>
            <span className="text-[11.5px] u-color-text-tertiary">
              Share of total requests · July 2026
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="p-3 rounded-lg bg-[var(--surface-sunken)]">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[12.5px] font-semibold">
                  <i className="icon-users text-[13px] leading-none text-[var(--color-primary-500)]" />
                  فروش
                </span>
                <span className="text-[12.5px] font-display font-bold">22</span>
              </div>
              <div className="h-1.5 rounded-full mt-2 overflow-hidden bg-[var(--border-subtle)]">
                <div className="h-full rounded-full w-[32%] bg-[var(--color-primary-500)]" />
              </div>
              <p className="text-[11px] mt-1 u-color-text-tertiary">
                32% of requests · 3 pending
              </p>
            </div>
            <div className="p-3 rounded-lg bg-[var(--surface-sunken)]">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[12.5px] font-semibold">
                  <i className="icon-users text-[13px] leading-none text-[var(--color-info-500)]" />
                  Engineering
                </span>
                <span className="text-[12.5px] font-display font-bold">18</span>
              </div>
              <div className="h-1.5 rounded-full mt-2 overflow-hidden bg-[var(--border-subtle)]">
                <div className="h-full rounded-full w-[26%] bg-[var(--color-info-500)]" />
              </div>
              <p className="text-[11px] mt-1 u-color-text-tertiary">
                26% of requests · 2 pending
              </p>
            </div>
            <div className="p-3 rounded-lg bg-[var(--surface-sunken)]">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[12.5px] font-semibold">
                  <i className="icon-users text-[13px] leading-none text-[var(--color-accent-500)]" />
                  پشتیبانی
                </span>
                <span className="text-[12.5px] font-display font-bold">16</span>
              </div>
              <div className="h-1.5 rounded-full mt-2 overflow-hidden bg-[var(--border-subtle)]">
                <div className="h-full rounded-full w-[24%] bg-[var(--color-accent-500)]" />
              </div>
              <p className="text-[11px] mt-1 u-color-text-tertiary">
                24% of requests · 4 pending
              </p>
            </div>
            <div className="p-3 rounded-lg bg-[var(--surface-sunken)]">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[12.5px] font-semibold">
                  <i className="icon-users text-[13px] leading-none text-[var(--color-danger-500)]" />
                  مالی
                </span>
                <span className="text-[12.5px] font-display font-bold">12</span>
              </div>
              <div className="h-1.5 rounded-full mt-2 overflow-hidden bg-[var(--border-subtle)]">
                <div className="h-full rounded-full w-[18%] bg-[var(--color-danger-500)]" />
              </div>
              <p className="text-[11px] mt-1 u-color-text-tertiary">
                18% of requests · 2 pending
              </p>
            </div>
          </div>
        </div>
        {/* ============ Detail Table ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex items-center justify-between p-4 pb-0">
            <h2 className="font-display font-bold text-[15px]">
              درخواست‌های مرخصی
            </h2>
          </div>
          <div className="overflow-x-auto scroll-thin p-4">
            <table className="data-table w-full min-w-[640px]">
              <thead>
                <tr>
                  <th scope="col">Employee</th>
                  <th scope="col">نوع مرخصی</th>
                  <th scope="col">از</th>
                  <th scope="col">به</th>
                  <th scope="col">Days</th>
                  <th scope="col">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">Michael Carter</td>
                  <td>Sick</td>
                  <td className="u-color-text-tertiary">Jul 14, 2026</td>
                  <td className="u-color-text-tertiary">Jul 15, 2026</td>
                  <td>2</td>
                  <td>
                    <span className="badge-soft badge-success">تأییدشده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Sophia Nguyen</td>
                  <td>Casual</td>
                  <td className="u-color-text-tertiary">Jul 18, 2026</td>
                  <td className="u-color-text-tertiary">Jul 18, 2026</td>
                  <td>1</td>
                  <td>
                    <span className="badge-soft badge-warning">در انتظار</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Daniel Reyes</td>
                  <td>سالانه</td>
                  <td className="u-color-text-tertiary">Jul 24, 2026</td>
                  <td className="u-color-text-tertiary">Jul 29, 2026</td>
                  <td>5</td>
                  <td>
                    <span className="badge-soft badge-success">تأییدشده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Priya Sharma</td>
                  <td>پرداخت‌نشده</td>
                  <td className="u-color-text-tertiary">Jul 10, 2026</td>
                  <td className="u-color-text-tertiary">Jul 11, 2026</td>
                  <td>2</td>
                  <td>
                    <span className="badge-soft badge-danger">ردشده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">James O'Brien</td>
                  <td>Sick</td>
                  <td className="u-color-text-tertiary">Jul 20, 2026</td>
                  <td className="u-color-text-tertiary">Jul 20, 2026</td>
                  <td>1</td>
                  <td>
                    <span className="badge-soft badge-success">تأییدشده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Marco Diaz</td>
                  <td>Casual</td>
                  <td className="u-color-text-tertiary">Jul 22, 2026</td>
                  <td className="u-color-text-tertiary">Jul 22, 2026</td>
                  <td>1</td>
                  <td>
                    <span className="badge-soft badge-success">تأییدشده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Sofia Reyes</td>
                  <td>سالانه</td>
                  <td className="u-color-text-tertiary">Aug 3, 2026</td>
                  <td className="u-color-text-tertiary">Aug 7, 2026</td>
                  <td>5</td>
                  <td>
                    <span className="badge-soft badge-warning">در انتظار</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Derek Osei</td>
                  <td>Sick</td>
                  <td className="u-color-text-tertiary">Jul 16, 2026</td>
                  <td className="u-color-text-tertiary">Jul 17, 2026</td>
                  <td>2</td>
                  <td>
                    <span className="badge-soft badge-success">تأییدشده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Linda Park</td>
                  <td>پرداخت‌نشده</td>
                  <td className="u-color-text-tertiary">Jul 12, 2026</td>
                  <td className="u-color-text-tertiary">Jul 12, 2026</td>
                  <td>1</td>
                  <td>
                    <span className="badge-soft badge-danger">ردشده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Carlos Mendez</td>
                  <td>Casual</td>
                  <td className="u-color-text-tertiary">Jul 25, 2026</td>
                  <td className="u-color-text-tertiary">Jul 25, 2026</td>
                  <td>1</td>
                  <td>
                    <span className="badge-soft badge-warning">در انتظار</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Renee Foster</td>
                  <td>سالانه</td>
                  <td className="u-color-text-tertiary">Aug 10, 2026</td>
                  <td className="u-color-text-tertiary">Aug 14, 2026</td>
                  <td>5</td>
                  <td>
                    <span className="badge-soft badge-success">تأییدشده</span>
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
        entity="Leave Records"
      />
    </>
  );
};

export default LeaveReport;
