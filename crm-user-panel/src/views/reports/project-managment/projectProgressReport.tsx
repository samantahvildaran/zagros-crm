import { useState } from "react";
import Chart from "react-apexcharts";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  projectProgressChartOptions,
  projectProgressChartSeries,
  projectStatusChartOptions,
  projectStatusChartSeries,
} from "./charts/projectProgressReportCharts";

const ProjectProgressReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <><main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="font-display font-bold text-[21px]">
        Project Progress Report
      </h1>
      <p className="text-[12.5px] mt-1 u-color-text-tertiary">
        Progress across active projects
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
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
    <div className="surface-card p-5 xl:col-span-8">
      <h2 className="font-display font-bold text-[14px] mb-1">
        Completion by Project
      </h2>
      <Chart
        options={projectProgressChartOptions(palette)}
        series={projectProgressChartSeries}
        type="bar"
        height={260}
      />
    </div>
    <div className="surface-card p-5 xl:col-span-4">
      <h2 className="font-display font-bold text-[14px] mb-1">Status Mix</h2>
      <Chart
        options={projectStatusChartOptions(palette)}
        series={projectStatusChartSeries}
        type="donut"
        height={220}
      />
    </div>
  </div>
  {/* ============ Team Workload & Budget ============ */}
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
    <div className="surface-card p-5 xl:col-span-7">
      <h2 className="font-display font-bold text-[14px] mb-3 flex items-center gap-1.5">
        <i className="icon-users text-[14px] leading-none text-[var(--color-primary-600)]" />
        Team Workload
      </h2>
      <div className="divide-y divide-[var(--border-subtle)]">
        <div className="flex items-center justify-between py-2.5">
          <div>
            <p className="text-[12.5px] font-semibold">Michael Carter</p>
            <p className="text-[11px] u-color-text-tertiary">
              2 active projects
            </p>
          </div>
          <div className="flex items-center gap-2 w-32">
            <div className="w-20 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[70%] bg-[var(--color-primary-500)]" />
            </div>
            <span className="text-[11.5px] font-semibold">70%</span>
          </div>
        </div>
        <div className="flex items-center justify-between py-2.5">
          <div>
            <p className="text-[12.5px] font-semibold">Sarah Jennings</p>
            <p className="text-[11px] u-color-text-tertiary">
              1 active project
            </p>
          </div>
          <div className="flex items-center gap-2 w-32">
            <div className="w-20 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[95%] bg-[var(--color-danger-500)]" />
            </div>
            <span className="text-[11.5px] font-semibold">95%</span>
          </div>
        </div>
        <div className="flex items-center justify-between py-2.5">
          <div>
            <p className="text-[12.5px] font-semibold">David Okafor</p>
            <p className="text-[11px] u-color-text-tertiary">
              1 active project
            </p>
          </div>
          <div className="flex items-center gap-2 w-32">
            <div className="w-20 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[88%] bg-[var(--color-warning-500)]" />
            </div>
            <span className="text-[11.5px] font-semibold">88%</span>
          </div>
        </div>
        <div className="flex items-center justify-between py-2.5">
          <div>
            <p className="text-[12.5px] font-semibold">Priya Nair</p>
            <p className="text-[11px] u-color-text-tertiary">
              2 active projects
            </p>
          </div>
          <div className="flex items-center gap-2 w-32">
            <div className="w-20 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[55%] bg-[var(--color-success-500)]" />
            </div>
            <span className="text-[11.5px] font-semibold">55%</span>
          </div>
        </div>
        <div className="flex items-center justify-between py-2.5">
          <div>
            <p className="text-[12.5px] font-semibold">Liam Fletcher</p>
            <p className="text-[11px] u-color-text-tertiary">
              1 active project
            </p>
          </div>
          <div className="flex items-center gap-2 w-32">
            <div className="w-20 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[62%] bg-[var(--color-primary-500)]" />
            </div>
            <span className="text-[11.5px] font-semibold">62%</span>
          </div>
        </div>
      </div>
    </div>
    <div className="surface-card p-5 xl:col-span-5">
      <h2 className="font-display font-bold text-[14px] mb-3 flex items-center gap-1.5">
        <i className="icon-git-commit text-[14px] leading-none text-[var(--color-accent-600)]" />
        Budget &amp; Velocity
      </h2>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-[12px] u-color-text-tertiary">
            Total budget consumed
          </p>
          <p className="text-[12.5px] font-semibold">$412,600 / $560,000</p>
        </div>
        <div className="w-full h-2 rounded-full overflow-hidden u-background-surface-sunken">
          <div className="h-full rounded-full w-[74%] bg-[var(--color-info-500)]" />
        </div>
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="p-3 rounded-lg bg-[var(--surface-sunken)]">
            <p className="text-[17px] font-display font-bold leading-none">
              4.2
            </p>
            <p className="text-[11px] u-color-text-tertiary mt-1">
              Avg milestones/wk
            </p>
          </div>
          <div className="p-3 rounded-lg bg-[var(--surface-sunken)]">
            <p className="text-[17px] font-display font-bold leading-none">3</p>
            <p className="text-[11px] u-color-text-tertiary mt-1">
              Blockers open
            </p>
          </div>
          <div className="p-3 rounded-lg bg-[var(--surface-sunken)]">
            <p className="text-[17px] font-display font-bold leading-none">
              6.5d
            </p>
            <p className="text-[11px] u-color-text-tertiary mt-1">
              Avg task cycle time
            </p>
          </div>
          <div className="p-3 rounded-lg bg-[var(--surface-sunken)]">
            <p className="text-[17px] font-display font-bold leading-none flex items-center gap-1">
              +8%{" "}
              <i className="icon-trending-up text-[13px] text-[var(--color-success-600)]" />
            </p>
            <p className="text-[11px] u-color-text-tertiary mt-1">
              Velocity vs last sprint
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* ============ Detail Table ============ */}
  <div className="surface-card !p-0 overflow-hidden">
    <div className="flex items-center justify-between p-4 pb-0">
      <h2 className="font-display font-bold text-[15px]">Project Detail</h2>
    </div>
    <div className="overflow-x-auto scroll-thin p-4">
      <table className="data-table w-full min-w-[700px]">
        <thead>
          <tr>
            <th scope="col">Project</th>
            <th scope="col">مالک</th>
            <th scope="col">پیشرفت</th>
            <th scope="col">وضعیت</th>
            <th scope="col">سررسید</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-semibold">Atlas CRM Revamp</td>
            <td className="u-color-text-tertiary">Michael Carter</td>
            <td>
              <div className="flex items-center gap-2">
                <div className="w-24 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[82%] bg-[var(--color-success-500)]" />
                </div>
                <span className="text-[12px] font-semibold">82%</span>
              </div>
            </td>
            <td>
              <span className="badge-soft badge-success">طبق برنامه</span>
            </td>
            <td className="u-color-text-tertiary">2026-08-05</td>
          </tr>
          <tr>
            <td className="font-semibold">Nimbus Mobile App</td>
            <td className="u-color-text-tertiary">Sarah Jennings</td>
            <td>
              <div className="flex items-center gap-2">
                <div className="w-24 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[54%] bg-[var(--color-warning-500)]" />
                </div>
                <span className="text-[12px] font-semibold">54%</span>
              </div>
            </td>
            <td>
              <span className="badge-soft badge-warning">در معرض خطر</span>
            </td>
            <td className="u-color-text-tertiary">2026-07-30</td>
          </tr>
          <tr>
            <td className="font-semibold">Helios Data Migration</td>
            <td className="u-color-text-tertiary">David Okafor</td>
            <td>
              <div className="flex items-center gap-2">
                <div className="w-24 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[29%] bg-[var(--color-danger-500)]" />
                </div>
                <span className="text-[12px] font-semibold">29%</span>
              </div>
            </td>
            <td>
              <span className="badge-soft badge-danger">با تأخیر</span>
            </td>
            <td className="u-color-text-tertiary">2026-07-25</td>
          </tr>
          <tr>
            <td className="font-semibold">Orion Billing Platform</td>
            <td className="u-color-text-tertiary">Priya Nair</td>
            <td>
              <div className="flex items-center gap-2">
                <div className="w-24 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[97%] bg-[var(--color-success-500)]" />
                </div>
                <span className="text-[12px] font-semibold">97%</span>
              </div>
            </td>
            <td>
              <span className="badge-soft badge-success">طبق برنامه</span>
            </td>
            <td className="u-color-text-tertiary">2026-07-24</td>
          </tr>
          <tr>
            <td className="font-semibold">Vertex Design System</td>
            <td className="u-color-text-tertiary">Liam Fletcher</td>
            <td>
              <div className="flex items-center gap-2">
                <div className="w-24 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[68%] bg-[var(--color-primary-500)]" />
                </div>
                <span className="text-[12px] font-semibold">68%</span>
              </div>
            </td>
            <td>
              <span className="badge-soft badge-info">در حال انجام</span>
            </td>
            <td className="u-color-text-tertiary">2026-08-14</td>
          </tr>
          <tr>
            <td className="font-semibold">Zenith Analytics Suite</td>
            <td className="u-color-text-tertiary">Priya Sharma</td>
            <td>
              <div className="flex items-center gap-2">
                <div className="w-24 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[45%] bg-[var(--color-warning-500)]" />
                </div>
                <span className="text-[12px] font-semibold">45%</span>
              </div>
            </td>
            <td>
              <span className="badge-soft badge-warning">در معرض خطر</span>
            </td>
            <td className="u-color-text-tertiary">2026-08-02</td>
          </tr>
          <tr>
            <td className="font-semibold">Falcon Inventory Sync</td>
            <td className="u-color-text-tertiary">Marco Diaz</td>
            <td>
              <div className="flex items-center gap-2">
                <div className="w-24 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[73%] bg-[var(--color-success-500)]" />
                </div>
                <span className="text-[12px] font-semibold">73%</span>
              </div>
            </td>
            <td>
              <span className="badge-soft badge-success">طبق برنامه</span>
            </td>
            <td className="u-color-text-tertiary">2026-08-09</td>
          </tr>
          <tr>
            <td className="font-semibold">Compass HR Portal</td>
            <td className="u-color-text-tertiary">Sofia Reyes</td>
            <td>
              <div className="flex items-center gap-2">
                <div className="w-24 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[88%] bg-[var(--color-success-500)]" />
                </div>
                <span className="text-[12px] font-semibold">88%</span>
              </div>
            </td>
            <td>
              <span className="badge-soft badge-success">طبق برنامه</span>
            </td>
            <td className="u-color-text-tertiary">2026-07-28</td>
          </tr>
          <tr>
            <td className="font-semibold">Pulse Support Desk</td>
            <td className="u-color-text-tertiary">Daniel Reyes</td>
            <td>
              <div className="flex items-center gap-2">
                <div className="w-24 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-18_background-color-danger-500" />
                </div>
                <span className="text-[12px] font-semibold">18%</span>
              </div>
            </td>
            <td>
              <span className="badge-soft badge-danger">با تأخیر</span>
            </td>
            <td className="u-color-text-tertiary">2026-07-27</td>
          </tr>
          <tr>
            <td className="font-semibold">Beacon Payments Gateway</td>
            <td className="u-color-text-tertiary">James O'Brien</td>
            <td>
              <div className="flex items-center gap-2">
                <div className="w-24 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[61%] bg-[var(--color-primary-500)]" />
                </div>
                <span className="text-[12px] font-semibold">61%</span>
              </div>
            </td>
            <td>
              <span className="badge-soft badge-info">در حال انجام</span>
            </td>
            <td className="u-color-text-tertiary">2026-08-20</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</main>
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Project Progress Data"
      />
</>
  )
}

export default ProjectProgressReport