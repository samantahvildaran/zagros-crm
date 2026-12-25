import { useState } from "react";
import Chart from "react-apexcharts";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  empRadarChartOptions,
  empRadarChartSeries,
} from "./charts/employeePerformanceReportCharts";

const EmployeePerformanceReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[21px]">
              Employee Performance Report
            </h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              Q2 2026 performance review ranking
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
                <i className="icon-users text-[16px]" />
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold u-color-color-success-600_font-weight-600">
                <i className="icon-trending-up text-[11px] leading-none" />
                +6
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              64
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Employees Reviewed
            </p>
            <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">
              of 70 headcount · 91% coverage
            </p>
          </div>
          <div className="surface-card is-interactive p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-success size-9">
                <i className="icon-target text-[16px]" />
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold u-color-color-success-600_font-weight-600">
                <i className="icon-trending-up text-[11px] leading-none" />
                +3.4%
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              83%
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Avg. Performance Score
            </p>
            <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">
              vs. 79.6% in Q1 2026
            </p>
          </div>
          <div className="surface-card is-interactive p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-info size-9">
                <i className="icon-check-circle-2 text-[16px]" />
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold u-color-color-success-600_font-weight-600">
                <i className="icon-trending-up text-[11px] leading-none" />
                75%
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              48
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Reviews Completed
            </p>
            <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">
              12 pending · 4 overdue
            </p>
          </div>
          <div className="surface-card is-interactive p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="grid place-items-center size-9 rounded-lg u-background-color-danger-100_color-color-danger-700">
                <i className="icon-clock-alert text-[16px]" />
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold u-color-color-danger-600_font-weight-600">
                <i className="icon-trending-down text-[11px] leading-none" />
                +1
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">4</p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Overdue Reviews
            </p>
            <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">
              avg. 6 days past due
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-5">
            <h2 className="font-display font-bold text-[14px] mb-1">
              Top Performer Profile · Priya Sharma
            </h2>
            <p className="text-[11.5px] mb-1 u-color-text-tertiary">
              Scored across four review dimensions
            </p>
            <Chart
              options={empRadarChartOptions(palette)}
              series={empRadarChartSeries}
              type="radar"
              height={260}
            />
          </div>
          <div className="surface-card p-5 xl:col-span-7">
            <h2 className="font-display font-bold text-[14px] mb-3.5">
              Ranked by Performance Score
            </h2>
            <div className="space-y-3.5">
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-7 rounded-full text-[11px] font-bold shrink-0 u-background-color-warning-100_color-color-warning-700">
                  1
                </span>
                <span className="flex-1 text-[12.5px] font-medium">
                  Priya Sharma
                </span>
                <div className="w-32 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-94_background-color-success-500" />
                </div>
                <span className="text-[12px] font-semibold w-9 text-end">
                  94%
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-7 rounded-full text-[11px] font-bold shrink-0 u-background-surface-sunken_color-text-tertiary">
                  2
                </span>
                <span className="flex-1 text-[12.5px] font-medium">
                  Michael Carter
                </span>
                <div className="w-32 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-88_background-color-success-500" />
                </div>
                <span className="text-[12px] font-semibold w-9 text-end">
                  88%
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-7 rounded-full text-[11px] font-bold shrink-0 u-background-surface-sunken_color-text-tertiary">
                  3
                </span>
                <span className="flex-1 text-[12.5px] font-medium">
                  Sophia Nguyen
                </span>
                <div className="w-32 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-76_background-color-warning-500" />
                </div>
                <span className="text-[12px] font-semibold w-9 text-end">
                  76%
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-7 rounded-full text-[11px] font-bold shrink-0 u-background-surface-sunken_color-text-tertiary">
                  4
                </span>
                <span className="flex-1 text-[12.5px] font-medium">
                  James O'Brien
                </span>
                <div className="w-32 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[71%] bg-[var(--color-warning-500)]" />
                </div>
                <span className="text-[12px] font-semibold w-9 text-end">
                  71%
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-7 rounded-full text-[11px] font-bold shrink-0 u-background-color-danger-100_color-color-danger-700">
                  5
                </span>
                <span className="flex-1 text-[12.5px] font-medium">
                  Daniel Reyes
                </span>
                <div className="w-32 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-58_background-color-danger-500" />
                </div>
                <span className="text-[12px] font-semibold w-9 text-end">
                  58%
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Department Breakdown + Activity Timeline ============ */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-5">
            <h2 className="font-display font-bold text-[14px] mb-1">
              Performance by Department
            </h2>
            <p className="text-[11.5px] mb-3.5 u-color-text-tertiary">
              Average score and reviewer coverage per team
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="icon-chip is-primary size-8 shrink-0">
                  <i className="icon-briefcase text-[13px] leading-none" />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[12.5px] font-medium">
                      Engineering
                    </span>
                    <span className="text-[12px] font-semibold">85%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden mt-1 u-background-surface-sunken">
                    <div className="h-full rounded-full w-[85%] bg-[var(--color-success-500)]" />
                  </div>
                </div>
                <span className="text-[10.5px] w-14 text-end shrink-0 u-color-text-tertiary">
                  18 staff
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="icon-chip is-info size-8 shrink-0">
                  <i className="icon-bar-chart text-[13px] leading-none" />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[12.5px] font-medium">فروش</span>
                    <span className="text-[12px] font-semibold">88%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden mt-1 u-background-surface-sunken">
                    <div className="h-full rounded-full w-[88%] bg-[var(--color-success-500)]" />
                  </div>
                </div>
                <span className="text-[10.5px] w-14 text-end shrink-0 u-color-text-tertiary">
                  14 staff
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-color-warning-100_color-color-warning-700">
                  <i className="icon-flag text-[13px] leading-none" />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[12.5px] font-medium">بازاریابی</span>
                    <span className="text-[12px] font-semibold">75%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden mt-1 u-background-surface-sunken">
                    <div className="h-full rounded-full w-[75%] bg-[var(--color-warning-500)]" />
                  </div>
                </div>
                <span className="text-[10.5px] w-14 text-end shrink-0 u-color-text-tertiary">
                  11 staff
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-color-danger-100_color-color-danger-700">
                  <i className="icon-phone text-[13px] leading-none" />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[12.5px] font-medium">پشتیبانی</span>
                    <span className="text-[12px] font-semibold">62%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden mt-1 u-background-surface-sunken">
                    <div className="h-full rounded-full w-[62%] bg-[var(--color-danger-500)]" />
                  </div>
                </div>
                <span className="text-[10.5px] w-14 text-end shrink-0 u-color-text-tertiary">
                  9 staff
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-[var(--border-subtle)] text-[11.5px]">
              <span className="u-color-text-tertiary">Top improving team</span>
              <span className="font-semibold inline-flex items-center gap-1 u-color-color-success-600_font-weight-600">
                <i className="icon-trending-up text-[11px] leading-none" />
                Sales +5.2%
              </span>
            </div>
          </div>
          <div className="surface-card p-5 xl:col-span-7">
            <h2 className="font-display font-bold text-[14px] mb-1">
              Recent Review Activity
            </h2>
            <p className="text-[11.5px] mb-3.5 u-color-text-tertiary">
              Latest review events across the team
            </p>
            <div className="space-y-2.5">
              <div className="flex items-start gap-3">
                <span className="relative shrink-0">
                  <img
                    src="assets/img/avatar/avatar-03.jpg"
                    className="size-9 rounded-full"
                    alt="Priya Sharma profile photo"
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px]">
                    <span className="font-semibold">Priya Sharma</span>’s review
                    was marked <span className="font-semibold">تکمیل‌شده</span>{" "}
                    with a score of 94%
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                    Today, 9:14 AM · Engineering
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="relative shrink-0">
                  <img
                    src="assets/img/avatar/avatar-19.jpg"
                    className="size-9 rounded-full"
                    alt="Michael Carter profile photo"
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px]">
                    <span className="font-semibold">Michael Carter</span>{" "}
                    received the “Top Closer” recognition badge
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                    Yesterday, 4:52 PM · Sales
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="relative shrink-0">
                  <img
                    src="assets/img/avatar/avatar-11.jpg"
                    className="size-9 rounded-full"
                    alt="Sophia Nguyen profile photo"
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px]">
                    <span className="font-semibold">Sophia Nguyen</span>’s
                    manager left feedback on quarterly goals
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                    Yesterday, 11:20 AM · Marketing
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="relative shrink-0">
                  <img
                    src="assets/img/avatar/avatar-08.jpg"
                    className="size-9 rounded-full"
                    alt="Daniel Reyes profile photo"
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px]">
                    <span className="font-semibold">Daniel Reyes</span>’s review
                    is now <span className="font-semibold">6 days overdue</span>{" "}
                    — reminder sent
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                    2 days ago, 8:05 AM · Support
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="relative shrink-0">
                  <img
                    src="assets/img/avatar/avatar-15.jpg"
                    className="size-9 rounded-full"
                    alt="Marco Diaz profile photo"
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px]">
                    <span className="font-semibold">Marco Diaz</span> submitted
                    self-assessment for Q2 review
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                    3 days ago, 2:41 PM · Sales
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="relative shrink-0">
                  <img
                    src="assets/img/avatar/avatar-22.jpg"
                    className="size-9 rounded-full"
                    alt="Linda Park profile photo"
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px]">
                    <span className="font-semibold">Linda Park</span>’s 1:1
                    review meeting was rescheduled to Aug 5
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                    3 days ago, 10:12 AM · Support
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Detail Table ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex items-center justify-between p-4 pb-0">
            <h2 className="font-display font-bold text-[15px]">
              Review Detail
            </h2>
          </div>
          <div className="overflow-x-auto scroll-thin p-4">
            <table className="data-table w-full min-w-[640px]">
              <thead>
                <tr>
                  <th scope="col">Employee</th>
                  <th scope="col">واحد</th>
                  <th scope="col">Performance Score</th>
                  <th scope="col">Goals Met</th>
                  <th scope="col">Review Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">Priya Sharma</td>
                  <td className="u-color-text-tertiary">مهندسی</td>
                  <td className="u-color-color-success-600_font-weight-600">
                    94%
                  </td>
                  <td>96%</td>
                  <td>
                    <span className="badge-soft badge-success">تکمیل‌شده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Michael Carter</td>
                  <td className="u-color-text-tertiary">فروش</td>
                  <td className="u-color-color-success-600_font-weight-600">
                    88%
                  </td>
                  <td>90%</td>
                  <td>
                    <span className="badge-soft badge-success">تکمیل‌شده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Sophia Nguyen</td>
                  <td className="u-color-text-tertiary">بازاریابی</td>
                  <td className="u-color-color-warning-600_font-weight-600">
                    76%
                  </td>
                  <td>72%</td>
                  <td>
                    <span className="badge-soft badge-warning">در انتظار</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">James O'Brien</td>
                  <td className="u-color-text-tertiary">مهندسی</td>
                  <td className="u-color-color-warning-600_font-weight-600">
                    71%
                  </td>
                  <td>68%</td>
                  <td>
                    <span className="badge-soft badge-success">تکمیل‌شده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Daniel Reyes</td>
                  <td className="u-color-text-tertiary">پشتیبانی</td>
                  <td className="u-color-color-danger-600_font-weight-600">
                    58%
                  </td>
                  <td>50%</td>
                  <td>
                    <span className="badge-soft badge-danger">سررسید گذشته</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Marco Diaz</td>
                  <td className="u-color-text-tertiary">فروش</td>
                  <td className="u-color-color-success-600_font-weight-600">
                    85%
                  </td>
                  <td>87%</td>
                  <td>
                    <span className="badge-soft badge-success">تکمیل‌شده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Sofia Reyes</td>
                  <td className="u-color-text-tertiary">بازاریابی</td>
                  <td className="u-color-color-warning-600_font-weight-600">
                    73%
                  </td>
                  <td>70%</td>
                  <td>
                    <span className="badge-soft badge-warning">در انتظار</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Derek Osei</td>
                  <td className="u-color-text-tertiary">مهندسی</td>
                  <td className="u-color-color-success-600_font-weight-600">
                    81%
                  </td>
                  <td>84%</td>
                  <td>
                    <span className="badge-soft badge-success">تکمیل‌شده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Linda Park</td>
                  <td className="u-color-text-tertiary">پشتیبانی</td>
                  <td className="u-color-color-warning-600_font-weight-600">
                    66%
                  </td>
                  <td>62%</td>
                  <td>
                    <span className="badge-soft badge-warning">در انتظار</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Carlos Mendez</td>
                  <td className="u-color-text-tertiary">فروش</td>
                  <td className="u-color-color-success-600_font-weight-600">
                    90%
                  </td>
                  <td>93%</td>
                  <td>
                    <span className="badge-soft badge-success">تکمیل‌شده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Renee Foster</td>
                  <td className="u-color-text-tertiary">مهندسی</td>
                  <td className="u-color-color-danger-600_font-weight-600">
                    54%
                  </td>
                  <td>48%</td>
                  <td>
                    <span className="badge-soft badge-danger">سررسید گذشته</span>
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
        entity="Employee Performance Data"
      />
    </>
  );
};

export default EmployeePerformanceReport;
