import { useState } from "react";
import Chart from "react-apexcharts";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  taskStatusChartOptions,
  taskStatusChartSeries,
  taskTrendChartOptions,
  taskTrendChartSeries,
} from "./charts/taskCompletionReportCharts";

const TaskCompletionReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[21px]">
              Task Completion Report
            </h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              Task status across all boards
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
        {/* ============ Secondary Metrics Strip ============ */}
        <div className="surface-card p-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="rounded-lg p-2.5 u-background-surface-sunken">
              <p className="text-[10px] uppercase tracking-wide u-color-text-tertiary">
                On-Time Rate
              </p>
              <p className="text-[15px] font-display font-bold leading-tight mt-0.5">
                77.4%
                <span className="badge-soft badge-success !text-[9px] !py-0 !px-1 ml-1 inline-flex align-middle">
                  <i className="icon-arrow-up-right text-[9px]" />
                  3.2%
                </span>
              </p>
            </div>
            <div className="rounded-lg p-2.5 u-background-surface-sunken">
              <p className="text-[10px] uppercase tracking-wide u-color-text-tertiary">
                Avg. Completion Time
              </p>
              <p className="text-[15px] font-display font-bold leading-tight mt-0.5">
                3.6 days
                <span className="text-[10px] font-medium u-color-text-tertiary">
                  {" "}
                  avg
                </span>
              </p>
            </div>
            <div className="rounded-lg p-2.5 u-background-surface-sunken">
              <p className="text-[10px] uppercase tracking-wide u-color-text-tertiary">
                Active Boards
              </p>
              <p className="text-[15px] font-display font-bold leading-tight mt-0.5">
                10
                <span className="text-[10px] font-medium u-color-text-tertiary">
                  {" "}
                  boards
                </span>
              </p>
            </div>
            <div className="rounded-lg p-2.5 u-background-surface-sunken">
              <p className="text-[10px] uppercase tracking-wide u-color-text-tertiary">
                Blocked Tasks
              </p>
              <p className="text-[15px] font-display font-bold leading-tight mt-0.5">
                17
                <span className="badge-soft badge-danger !text-[9px] !py-0 !px-1 ml-1 inline-flex align-middle">
                  <i className="icon-arrow-up-right text-[9px]" />5
                </span>
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-5">
            <h2 className="font-display font-bold text-[14px] mb-1">
              Task Status Mix
            </h2>
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <Chart
                  options={taskStatusChartOptions(palette)}
                  series={taskStatusChartSeries}
                  type="donut"
                  height={130}
                  width={130}
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[12.5px]">
                  <span className="size-2.5 rounded-full u-background-color-success-500" />
                  Done · 48%
                </div>
                <div className="flex items-center gap-2 text-[12.5px]">
                  <span className="size-2.5 rounded-full u-background-color-primary-500" />
                  In Progress · 28%
                </div>
                <div className="flex items-center gap-2 text-[12.5px]">
                  <span className="size-2.5 rounded-full u-background-color-danger-500" />
                  Overdue · 14%
                </div>
                <div className="flex items-center gap-2 text-[12.5px]">
                  <span className="size-2.5 rounded-full u-background-color-warning-500" />
                  To Do · 10%
                </div>
              </div>
            </div>
          </div>
          <div className="surface-card p-5 xl:col-span-7">
            <h2 className="font-display font-bold text-[14px] mb-1">
              Tasks Completed · Last 6 Weeks
            </h2>
            <Chart
              options={taskTrendChartOptions(palette)}
              series={taskTrendChartSeries}
              type="bar"
              height={220}
            />
          </div>
        </div>
        {/* ============ Top Performers Leaderboard + Overdue Breakdown ============ */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card !p-0 overflow-hidden xl:col-span-7">
            <div className="flex items-center justify-between p-4 pb-0">
              <h2 className="font-display font-bold text-[15px]">
                Top Performers · Tasks Completed
              </h2>
              <span className="text-[11px] u-color-text-tertiary">
                This month
              </span>
            </div>
            <div className="p-4 space-y-1.5">
              <div className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                <span className="grid place-items-center size-6 rounded-full text-[11px] font-bold shrink-0 u-background-color-warning-500_color-fff">
                  <i className="icon-trophy text-[11px] leading-none" />
                </span>
                <span className="grid place-items-center size-8 rounded-full shrink-0 text-[11px] font-bold badge-solid-primary">
                  AM
                </span>
                <span className="flex-1 min-w-0">
                  <span className="flex items-center gap-1.5">
                    <span className="font-medium text-[12.5px] truncate">
                      Arjun Mehta
                    </span>
                    <span className="badge-soft badge-accent !text-[9px] !py-0 !px-1">
                      Lead
                    </span>
                  </span>
                  <span className="text-[10.5px] u-color-text-tertiary">
                    Atlas CRM Revamp · 96% on-time
                  </span>
                  <span className="block h-1 rounded-full overflow-hidden mt-1 u-background-surface-base max-w-[160px]">
                    <span className="block h-full rounded-full w-[100%] bg-[var(--color-warning-500)]" />
                  </span>
                </span>
                <span className="text-end shrink-0">
                  <span className="block text-[12.5px] font-semibold">
                    58 tasks
                  </span>
                  <span className="badge-soft badge-success !text-[10px] !py-0 !px-1 mt-0.5 inline-flex">
                    <i className="icon-arrow-up-right text-[9px]" />
                    +6
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-3 p-2.5 rounded-lg">
                <span className="grid place-items-center size-6 rounded-full text-[11px] font-bold shrink-0 u-background-color-neutral-400_color-fff">
                  2
                </span>
                <span className="grid place-items-center size-8 rounded-full shrink-0 text-[11px] font-bold badge-solid-info">
                  PN
                </span>
                <span className="flex-1 min-w-0">
                  <span className="flex items-center gap-1.5">
                    <span className="font-medium text-[12.5px] truncate">
                      Priya Nair
                    </span>
                  </span>
                  <span className="text-[10.5px] u-color-text-tertiary">
                    Orion Billing Platform · 91% on-time
                  </span>
                  <span className="block h-1 rounded-full overflow-hidden mt-1 u-background-surface-sunken max-w-[160px]">
                    <span className="block h-full rounded-full w-[88%] bg-[var(--color-neutral-400)]" />
                  </span>
                </span>
                <span className="text-end shrink-0">
                  <span className="block text-[12.5px] font-semibold">
                    51 tasks
                  </span>
                  <span className="badge-soft badge-success !text-[10px] !py-0 !px-1 mt-0.5 inline-flex">
                    <i className="icon-arrow-up-right text-[9px]" />
                    +3
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                <span className="grid place-items-center size-6 rounded-full text-[11px] font-bold shrink-0 u-background-color-neutral-400_color-fff">
                  3
                </span>
                <span className="grid place-items-center size-8 rounded-full shrink-0 text-[11px] font-bold badge-solid-accent">
                  DO
                </span>
                <span className="flex-1 min-w-0">
                  <span className="flex items-center gap-1.5">
                    <span className="font-medium text-[12.5px] truncate">
                      Daniel Osei
                    </span>
                  </span>
                  <span className="text-[10.5px] u-color-text-tertiary">
                    Falcon Inventory Sync · 88% on-time
                  </span>
                  <span className="block h-1 rounded-full overflow-hidden mt-1 u-background-surface-base max-w-[160px]">
                    <span className="block h-full rounded-full w-[78%] bg-[var(--color-neutral-400)]" />
                  </span>
                </span>
                <span className="text-end shrink-0">
                  <span className="block text-[12.5px] font-semibold">
                    44 tasks
                  </span>
                  <span className="badge-soft badge-success !text-[10px] !py-0 !px-1 mt-0.5 inline-flex">
                    <i className="icon-arrow-up-right text-[9px]" />
                    +1
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-3 p-2.5 rounded-lg">
                <span className="grid place-items-center size-6 rounded-full text-[11px] font-bold shrink-0 u-background-color-neutral-400_color-fff">
                  4
                </span>
                <span className="grid place-items-center size-8 rounded-full shrink-0 text-[11px] font-bold badge-solid-success">
                  SK
                </span>
                <span className="flex-1 min-w-0">
                  <span className="flex items-center gap-1.5">
                    <span className="font-medium text-[12.5px] truncate">
                      Sara Kim
                    </span>
                  </span>
                  <span className="text-[10.5px] u-color-text-tertiary">
                    Zenith Marketing Hub · 84% on-time
                  </span>
                  <span className="block h-1 rounded-full overflow-hidden mt-1 u-background-surface-sunken max-w-[160px]">
                    <span className="block h-full rounded-full w-[65%] bg-[var(--color-neutral-400)]" />
                  </span>
                </span>
                <span className="text-end shrink-0">
                  <span className="block text-[12.5px] font-semibold">
                    37 tasks
                  </span>
                  <span className="badge-soft badge-danger !text-[10px] !py-0 !px-1 mt-0.5 inline-flex">
                    <i className="icon-arrow-up-right text-[9px]" />
                    -2
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                <span className="grid place-items-center size-6 rounded-full text-[11px] font-bold shrink-0 u-background-color-neutral-400_color-fff">
                  5
                </span>
                <span className="grid place-items-center size-8 rounded-full shrink-0 text-[11px] font-bold badge-solid-warning">
                  RL
                </span>
                <span className="flex-1 min-w-0">
                  <span className="flex items-center gap-1.5">
                    <span className="font-medium text-[12.5px] truncate">
                      Ravi Lal
                    </span>
                  </span>
                  <span className="text-[10.5px] u-color-text-tertiary">
                    Compass Analytics Suite · 79% on-time
                  </span>
                  <span className="block h-1 rounded-full overflow-hidden mt-1 u-background-surface-base max-w-[160px]">
                    <span className="block h-full rounded-full w-[52%] bg-[var(--color-neutral-400)]" />
                  </span>
                </span>
                <span className="text-end shrink-0">
                  <span className="block text-[12.5px] font-semibold">
                    29 tasks
                  </span>
                  <span className="badge-soft badge-success !text-[10px] !py-0 !px-1 mt-0.5 inline-flex">
                    <i className="icon-arrow-up-right text-[9px]" />
                    +1
                  </span>
                </span>
              </div>
            </div>
          </div>
          <div className="surface-card p-5 xl:col-span-5">
            <h2 className="font-display font-bold text-[14px] mb-1">
              Overdue Tasks by Priority
            </h2>
            <p className="text-[11.5px] u-color-text-tertiary mb-3">
              54 overdue tasks across all boards
            </p>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span className="font-medium flex items-center gap-1.5">
                    <i className="icon-flame text-[12px] text-[var(--color-danger-600)]" />
                    بحرانی
                  </span>
                  <span className="font-semibold">19</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <span className="block h-full rounded-full w-[35%] bg-[var(--color-danger-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span className="font-medium flex items-center gap-1.5">
                    <i className="icon-target text-[12px] text-[var(--color-warning-600)]" />
                    زیاد
                  </span>
                  <span className="font-semibold">21</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <span className="block h-full rounded-full w-[39%] bg-[var(--color-warning-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span className="font-medium flex items-center gap-1.5">
                    <i className="icon-medal text-[12px] text-[var(--color-info-600)]" />
                    متوسط
                  </span>
                  <span className="font-semibold">10</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <span className="block h-full rounded-full w-[19%] bg-[var(--color-info-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span className="font-medium flex items-center gap-1.5">
                    <i className="icon-user-round text-[12px] text-[var(--color-neutral-500)]" />
                    کم
                  </span>
                  <span className="font-semibold">4</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <span className="block h-full rounded-full w-[7%] bg-[var(--color-neutral-400)]" />
                </div>
              </div>
            </div>
            <div className="mt-4 pt-3 flex items-center justify-between text-[12px] border-t border-[var(--border-subtle)]">
              <span className="u-color-text-tertiary">Oldest overdue task</span>
              <span className="font-semibold">14 days</span>
            </div>
          </div>
        </div>
        {/* ============ Board Breakdown ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex items-center justify-between p-4 pb-0">
            <h2 className="font-display font-bold text-[15px]">
              Tasks by Board
            </h2>
          </div>
          <div className="overflow-x-auto scroll-thin p-4">
            <table className="data-table w-full min-w-[600px]">
              <thead>
                <tr>
                  <th scope="col">Board</th>
                  <th scope="col">مجموع</th>
                  <th scope="col">تکمیل‌شده</th>
                  <th scope="col">سررسید گذشته</th>
                  <th scope="col">Completion Rate</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">Atlas CRM Revamp</td>
                  <td>96</td>
                  <td>62</td>
                  <td>8</td>
                  <td>
                    <span className="badge-soft badge-success">65%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Nimbus Mobile App</td>
                  <td>84</td>
                  <td>34</td>
                  <td>18</td>
                  <td>
                    <span className="badge-soft badge-warning">40%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Helios Data Migration</td>
                  <td>62</td>
                  <td>22</td>
                  <td>16</td>
                  <td>
                    <span className="badge-soft badge-danger">35%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Orion Billing Platform</td>
                  <td>78</td>
                  <td>52</td>
                  <td>6</td>
                  <td>
                    <span className="badge-soft badge-success">67%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Vertex Design System</td>
                  <td>66</td>
                  <td>15</td>
                  <td>6</td>
                  <td>
                    <span className="badge-soft badge-warning">23%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Zenith Marketing Hub</td>
                  <td>54</td>
                  <td>41</td>
                  <td>3</td>
                  <td>
                    <span className="badge-soft badge-success">76%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Pinnacle HR Onboarding</td>
                  <td>48</td>
                  <td>18</td>
                  <td>10</td>
                  <td>
                    <span className="badge-soft badge-danger">38%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Falcon Inventory Sync</td>
                  <td>72</td>
                  <td>50</td>
                  <td>4</td>
                  <td>
                    <span className="badge-soft badge-success">69%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Compass Analytics Suite</td>
                  <td>58</td>
                  <td>27</td>
                  <td>9</td>
                  <td>
                    <span className="badge-soft badge-warning">47%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Summit Support Portal</td>
                  <td>44</td>
                  <td>28</td>
                  <td>2</td>
                  <td>
                    <span className="badge-soft badge-success">64%</span>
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
        entity="Task Data"
      />
    </>
  );
};

export default TaskCompletionReport;
