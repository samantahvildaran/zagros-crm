import { useState } from "react";
import ReportFilterDrawer from "./reportFilterDrawer";
import {
  initialReportFilters,
  type ReportFilters,
} from "./reportFilterConfig";
import ExportModal from "../../../components/import-export/ExportModal";
import Chart from "react-apexcharts";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  auditActionChartOptions,
  auditActionChartSeries,
  auditTrendChartOptions,
  auditTrendChartSeries,
} from "./charts/auditLogReportCharts";

const AUDIT_FILTER_FIELDS = [
  {
    id: "auditFilterAction",
    label: "Action Type",
    options: ["All Actions", "Create", "Update", "Delete", "Login"],
  },
  { label: "Date Range", from: "22-06-2026", to: "22-07-2026" },
];

const AuditLogReport = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState<ReportFilters>(() =>
    initialReportFilters(
      AUDIT_FILTER_FIELDS.filter((f) => "options" in f) as never,
      AUDIT_FILTER_FIELDS.find((f) => !("options" in f)) as never,
    ),
  );
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[21px]">
              Audit Log Report
            </h1>
            <p className="text-[12.5px] mt-1 text-tertiary">
              System changes by type · Last 30 days
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setFilterOpen(true)}
            >
              <i className="icon-sliders-horizontal text-[13px]" />
              فیلترها
            </button>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
            
      onClick={() => setExportOpen(true)}
    >
              <i className="icon-download text-[13px]" />
              خروجی
            </button>
          </div>
        </div>
        <div className="surface-card p-4 flex flex-wrap items-center gap-x-6 gap-y-2">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center size-7 rounded-md badge-soft badge-neutral">
              <i className="icon-trending-up text-[13px] leading-none" />
            </span>
            <p className="text-[12px]">
              <span className="font-display font-bold">281/day</span>{" "}
              <span className="text-tertiary">avg. events</span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="grid place-items-center size-7 rounded-md badge-soft badge-info">
              <i className="icon-clock-4 text-[13px] leading-none" />
            </span>
            <p className="text-[12px]">
              <span className="font-display font-bold">10:00–11:00</span>{" "}
              <span className="text-tertiary">peak activity hour</span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="grid place-items-center size-7 rounded-md badge-soft badge-accent">
              <i className="icon-users text-[13px] leading-none" />
            </span>
            <p className="text-[12px]">
              <span className="font-display font-bold">37</span>{" "}
              <span className="text-tertiary">unique actors</span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="grid place-items-center size-7 rounded-md badge-soft badge-success">
              <i className="icon-shield-alert text-[13px] leading-none" />
            </span>
            <p className="text-[12px]">
              <span className="font-display font-bold">99.8%</span>{" "}
              <span className="text-tertiary">events with valid session</span>
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-8">
            <h2 className="font-display font-bold text-[15px] mb-1">
              Events Over Time · Last 30 Days
            </h2>
            <Chart
              options={auditTrendChartOptions(palette)}
              series={auditTrendChartSeries}
              type="bar"
              height={260}
            />
          </div>
          <div className="surface-card p-5 xl:col-span-4">
            <h2 className="font-display font-bold text-[14px] mb-1">
              Events by Action Type
            </h2>
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <Chart
                  options={auditActionChartOptions(palette)}
                  series={auditActionChartSeries}
                  type="donut"
                  height={110}
                  width={110}
                />
              </div>
              <div className="space-y-1.5 text-[11.5px]">
                <p className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-primary-500" />
                  Create · 40%
                </p>
                <p className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full u-background-color-info-400" />
                  Update · 28%
                </p>
                <p className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full u-background-color-warning-400" />
                  Login · 18%
                </p>
                <p className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full u-background-color-danger-400" />
                  Delete · 14%
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-3.5">
              Most Audited Users
            </h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="icon-chip is-primary size-8 text-[10.5px] font-bold shrink-0">
                  AM
                </span>
                <span className="flex-1 text-[12.5px] font-medium">
                  arjun.mehta
                </span>
                <span className="text-[12px] font-semibold">184</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="icon-chip is-info size-8 text-[10.5px] font-bold shrink-0">
                  PN
                </span>
                <span className="flex-1 text-[12.5px] font-medium">
                  priya.nair
                </span>
                <span className="text-[12px] font-semibold">156</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="icon-chip is-accent size-8 text-[10.5px] font-bold shrink-0">
                  DO
                </span>
                <span className="flex-1 text-[12.5px] font-medium">
                  daniel.osei
                </span>
                <span className="text-[12px] font-semibold">122</span>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[14px]">
                Events by Target Module
              </h2>
              <span className="text-[10.5px] text-tertiary">
                Mutating vs. read-only
              </span>
            </div>
            <div className="space-y-3.5">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12.5px] font-medium">مشتریان</span>
                  <span className="text-[11.5px] text-tertiary">
                    2,358 events ·{" "}
                    <span className="font-semibold text-primary-600">28%</span>
                  </span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-sunken flex">
                  <div
                    className="h-full w-[71%] bg-[var(--color-primary-500)]"
                    title="Mutating: 71%"
                  />
                  <div
                    className="h-full w-[29%] bg-[var(--color-primary-200)]"
                    title="Read-only: 29%"
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12.5px] font-medium">فاکتورها</span>
                  <span className="text-[11.5px] text-tertiary">
                    1,852 events ·{" "}
                    <span className="font-semibold text-[var(--color-info-600)]">
                      22%
                    </span>
                  </span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-sunken flex">
                  <div
                    className="h-full w-[64%] bg-[var(--color-info-500)]"
                    title="Mutating: 64%"
                  />
                  <div
                    className="h-full w-[36%] bg-[var(--color-info-200)]"
                    title="Read-only: 36%"
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12.5px] font-medium">محصولات</span>
                  <span className="text-[11.5px] text-tertiary">
                    1,600 events ·{" "}
                    <span className="font-semibold text-[var(--color-accent-600)]">
                      19%
                    </span>
                  </span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-sunken flex">
                  <div
                    className="h-full w-[55%] bg-[var(--color-accent-500)]"
                    title="Mutating: 55%"
                  />
                  <div
                    className="h-full w-[45%] bg-[var(--color-accent-200)]"
                    title="Read-only: 45%"
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12.5px] font-medium">
                    Roles &amp; Permissions
                  </span>
                  <span className="text-[11.5px] text-tertiary">
                    1,178 events ·{" "}
                    <span className="font-semibold text-[var(--color-success-600)]">
                      14%
                    </span>
                  </span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-sunken flex">
                  <div
                    className="h-full w-[83%] bg-[var(--color-success-500)]"
                    title="Mutating: 83%"
                  />
                  <div
                    className="h-full w-[17%] bg-[var(--color-success-200)]"
                    title="Read-only: 17%"
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12.5px] font-medium">
                    Other Modules
                  </span>
                  <span className="text-[11.5px] text-tertiary">
                    1,432 events ·{" "}
                    <span className="font-semibold text-[var(--color-warning-600)]">
                      17%
                    </span>
                  </span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-sunken flex">
                  <div
                    className="h-full w-[48%] bg-[var(--color-warning-500)]"
                    title="Mutating: 48%"
                  />
                  <div
                    className="h-full w-[52%] bg-[var(--color-warning-200)]"
                    title="Read-only: 52%"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 mt-4 pt-3 border-t border-color-subtle text-[11px] text-tertiary">
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[var(--color-neutral-500)]" />
                Mutating (create/update/delete)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[var(--color-neutral-200)]" />
                Read-only (view/export)
              </span>
            </div>
          </div>
          <div className="surface-card p-5 bg-[var(--color-danger-50)] border-[var(--color-danger-200)]">
            <h2 className="font-display font-bold text-[14px] mb-2 flex items-center gap-2 u-color-color-danger-700">
              <i className="icon-shield-alert text-[15px]" />
              Security Flags
            </h2>
            <div className="space-y-2 text-[12px]">
              <p className="u-color-color-danger-700">
                14 failed login attempts from 3 IPs
              </p>
              <p className="u-color-color-danger-700">
                2 role escalations outside business hours
              </p>
              <p className="u-color-color-danger-700">
                1 bulk delete of 40+ records
              </p>
            </div>
          </div>
        </div>
        {/* ============ Audit Log Table ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex items-center justify-between p-4 pb-0">
            <h2 className="font-display font-bold text-[15px]">ردپای ممیزی</h2>
          </div>
          <div className="overflow-x-auto scroll-thin p-4">
            <table className="data-table w-full min-w-[750px]">
              <thead>
                <tr>
                  <th scope="col">Timestamp</th>
                  <th scope="col">User</th>
                  <th scope="col">عملیات</th>
                  <th scope="col">Target</th>
                  <th scope="col">IP Address</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-tertiary">2026-07-22 09:18:11</td>
                  <td className="font-semibold">arjun.mehta</td>
                  <td>
                    <span className="badge-soft badge-danger">حذف</span>
                  </td>
                  <td>Customer #CUS-3390</td>
                  <td className="text-tertiary">103.27.14.202</td>
                </tr>
                <tr>
                  <td className="text-tertiary">2026-07-22 09:05:44</td>
                  <td className="font-semibold">priya.nair</td>
                  <td>
                    <span className="badge-soft badge-info">به‌روزرسانی</span>
                  </td>
                  <td>Role: Editor</td>
                  <td className="text-tertiary">192.168.1.44</td>
                </tr>
                <tr>
                  <td className="text-tertiary">2026-07-22 08:47:29</td>
                  <td className="font-semibold">daniel.osei</td>
                  <td>
                    <span className="badge-soft badge-warning">ورود</span>
                  </td>
                  <td>Admin Panel</td>
                  <td className="text-tertiary">41.203.72.18</td>
                </tr>
                <tr>
                  <td className="text-tertiary">2026-07-22 08:33:07</td>
                  <td className="font-semibold">wei.zhang</td>
                  <td>
                    <span className="badge-soft badge-primary">Create</span>
                  </td>
                  <td>Product SKU-9021</td>
                  <td className="text-tertiary">203.0.113.55</td>
                </tr>
                <tr>
                  <td className="text-tertiary">2026-07-22 08:11:52</td>
                  <td className="font-semibold">sofia.rossi</td>
                  <td>
                    <span className="badge-soft badge-info">به‌روزرسانی</span>
                  </td>
                  <td>Invoice #INV-2288</td>
                  <td className="text-tertiary">172.16.0.93</td>
                </tr>
                <tr>
                  <td className="text-tertiary">2026-07-22 07:58:20</td>
                  <td className="font-semibold">marco.diaz</td>
                  <td>
                    <span className="badge-soft badge-warning">ورود</span>
                  </td>
                  <td>Admin Panel</td>
                  <td className="text-danger-600">198.51.100.14 (failed)</td>
                </tr>
                <tr>
                  <td className="text-tertiary">2026-07-22 07:40:05</td>
                  <td className="font-semibold">grace.okafor</td>
                  <td>
                    <span className="badge-soft badge-primary">Create</span>
                  </td>
                  <td>User: t.baxter</td>
                  <td className="text-tertiary">10.0.0.22</td>
                </tr>
                <tr>
                  <td className="text-tertiary">2026-07-22 07:22:48</td>
                  <td className="font-semibold">wei.zhang</td>
                  <td>
                    <span className="badge-soft badge-info">به‌روزرسانی</span>
                  </td>
                  <td>Customer #CUS-3102</td>
                  <td className="text-tertiary">203.0.113.55</td>
                </tr>
                <tr>
                  <td className="text-tertiary">2026-07-22 07:04:33</td>
                  <td className="font-semibold">sofia.rossi</td>
                  <td>
                    <span className="badge-soft badge-danger">حذف</span>
                  </td>
                  <td>Invoice #INV-2201</td>
                  <td className="text-tertiary">172.16.0.93</td>
                </tr>
                <tr>
                  <td className="text-tertiary">2026-07-21 22:58:12</td>
                  <td className="font-semibold">arjun.mehta</td>
                  <td>
                    <span className="badge-soft badge-info">به‌روزرسانی</span>
                  </td>
                  <td>Role: Manager</td>
                  <td className="text-tertiary">103.27.14.202</td>
                </tr>
                <tr>
                  <td className="text-tertiary">2026-07-21 19:41:07</td>
                  <td className="font-semibold">marco.diaz</td>
                  <td>
                    <span className="badge-soft badge-primary">Create</span>
                  </td>
                  <td>Product SKU-9187</td>
                  <td className="text-tertiary">198.51.100.14</td>
                </tr>
                <tr>
                  <td className="text-tertiary">2026-07-21 16:15:39</td>
                  <td className="font-semibold">priya.nair</td>
                  <td>
                    <span className="badge-soft badge-warning">ورود</span>
                  </td>
                  <td>Admin Panel</td>
                  <td className="text-tertiary">192.168.1.44</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Audit Log Entries"
      />
      <ReportFilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        title="Filter Audit Log"
        fields={AUDIT_FILTER_FIELDS}
        filters={filters}
        onApply={setFilters}
      />
    </>
  );
};

export default AuditLogReport;
