import { useState } from "react";
import Chart from "react-apexcharts";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  attendanceDonutChartOptions,
  attendanceDonutChartSeries,
  attendanceTrendChartOptions,
  attendanceTrendChartSeries,
} from "./charts/hrAttendanceReportCharts";

const HrAttendanceReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <><main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="font-display font-bold text-[21px]">Attendance Report</h1>
      <p className="text-[12.5px] mt-1 u-color-text-tertiary">
        Staff attendance summary for July 2026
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
        <span className="icon-chip is-success size-9">
          <i className="icon-check-circle-2 text-[16px]" />
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold u-color-color-success-600_font-weight-600">
          <i className="icon-trending-up text-[11px] leading-none" />
          +2.1%
        </span>
      </div>
      <p className="text-[20px] font-display font-bold leading-none">78%</p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">حاضر</p>
      <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">
        176 of 226 staff · vs. 75.9% in Jun
      </p>
    </div>
    <div className="surface-card is-interactive p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="icon-chip is-warning size-9">
          <i className="icon-clock text-[16px]" />
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold u-color-color-danger-600_font-weight-600">
          <i className="icon-trending-down text-[11px] leading-none" />
          +1.3%
        </span>
      </div>
      <p className="text-[20px] font-display font-bold leading-none">10%</p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">دیرکرد</p>
      <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">
        23 staff · avg. 18 min late
      </p>
    </div>
    <div className="surface-card is-interactive p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="grid place-items-center size-9 rounded-lg u-background-color-danger-100_color-color-danger-700">
          <i className="icon-x-circle text-[16px]" />
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold u-color-color-success-600_font-weight-600">
          <i className="icon-trending-down text-[11px] leading-none" />
          -0.8%
        </span>
      </div>
      <p className="text-[20px] font-display font-bold leading-none">7%</p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">غایب</p>
      <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">
        16 staff · 5 unexcused
      </p>
    </div>
    <div className="surface-card is-interactive p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="icon-chip is-info size-9">
          <i className="icon-plane text-[16px]" />
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold u-color-color-success-600_font-weight-600">
          <i className="icon-trending-up text-[11px] leading-none" />
          +0.4%
        </span>
      </div>
      <p className="text-[20px] font-display font-bold leading-none">5%</p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">در مرخصی</p>
      <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">
        11 staff · 6 planned, 5 sick
      </p>
    </div>
  </div>
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
    <div className="surface-card p-5 xl:col-span-5">
      <h2 className="font-display font-bold text-[14px] mb-1">
        Attendance Breakdown
      </h2>
      <div className="flex items-center gap-4">
        <div className="shrink-0">
          <Chart
            options={attendanceDonutChartOptions(palette)}
            series={attendanceDonutChartSeries}
            type="donut"
            height={130}
            width={130}
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[12.5px]">
            <span className="size-2.5 rounded-full u-background-color-primary-500" />
            Present · 78%
          </div>
          <div className="flex items-center gap-2 text-[12.5px]">
            <span className="size-2.5 rounded-full u-background-color-warning-400" />
            Late · 10%
          </div>
          <div className="flex items-center gap-2 text-[12.5px]">
            <span className="size-2.5 rounded-full u-background-color-danger-400" />
            Absent · 7%
          </div>
          <div className="flex items-center gap-2 text-[12.5px]">
            <span className="size-2.5 rounded-full u-background-color-info-400" />
            Leave · 5%
          </div>
        </div>
      </div>
    </div>
    <div className="surface-card p-5 xl:col-span-7">
      <h2 className="font-display font-bold text-[14px] mb-1">
        Attendance Trend · Last 7 Days
      </h2>
      <Chart
        options={attendanceTrendChartOptions(palette)}
        series={attendanceTrendChartSeries}
        type="bar"
        height={200}
      />
    </div>
  </div>
  {/* ============ Detail Table ============ */}
  <div className="surface-card !p-0 overflow-hidden">
    <div className="flex items-center justify-between p-4 pb-0">
      <h2 className="font-display font-bold text-[15px]">Attendance Log</h2>
    </div>
    <div className="overflow-x-auto scroll-thin p-4">
      <table className="data-table w-full min-w-[640px]">
        <thead>
          <tr>
            <th scope="col">Employee</th>
            <th scope="col">تاریخ</th>
            <th scope="col">Check-In</th>
            <th scope="col">Check-Out</th>
            <th scope="col">وضعیت</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-semibold">Michael Carter</td>
            <td className="u-color-text-tertiary">Jul 21, 2026</td>
            <td className="u-color-text-tertiary">09:02 AM</td>
            <td className="u-color-text-tertiary">06:05 PM</td>
            <td>
              <span className="badge-soft badge-success">حاضر</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Sophia Nguyen</td>
            <td className="u-color-text-tertiary">Jul 21, 2026</td>
            <td className="u-color-text-tertiary">09:24 AM</td>
            <td className="u-color-text-tertiary">06:10 PM</td>
            <td>
              <span className="badge-soft badge-warning">دیرکرد</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Daniel Reyes</td>
            <td className="u-color-text-tertiary">Jul 21, 2026</td>
            <td className="u-color-text-tertiary">—</td>
            <td className="u-color-text-tertiary">—</td>
            <td>
              <span className="badge-soft badge-danger">غایب</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Priya Sharma</td>
            <td className="u-color-text-tertiary">Jul 21, 2026</td>
            <td className="u-color-text-tertiary">—</td>
            <td className="u-color-text-tertiary">—</td>
            <td>
              <span className="badge-soft badge-info">در مرخصی</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">James O'Brien</td>
            <td className="u-color-text-tertiary">Jul 20, 2026</td>
            <td className="u-color-text-tertiary">08:58 AM</td>
            <td className="u-color-text-tertiary">06:01 PM</td>
            <td>
              <span className="badge-soft badge-success">حاضر</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Marco Diaz</td>
            <td className="u-color-text-tertiary">Jul 20, 2026</td>
            <td className="u-color-text-tertiary">09:05 AM</td>
            <td className="u-color-text-tertiary">06:12 PM</td>
            <td>
              <span className="badge-soft badge-success">حاضر</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Sofia Reyes</td>
            <td className="u-color-text-tertiary">Jul 20, 2026</td>
            <td className="u-color-text-tertiary">09:31 AM</td>
            <td className="u-color-text-tertiary">06:08 PM</td>
            <td>
              <span className="badge-soft badge-warning">دیرکرد</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Derek Osei</td>
            <td className="u-color-text-tertiary">Jul 19, 2026</td>
            <td className="u-color-text-tertiary">—</td>
            <td className="u-color-text-tertiary">—</td>
            <td>
              <span className="badge-soft badge-danger">غایب</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Linda Park</td>
            <td className="u-color-text-tertiary">Jul 19, 2026</td>
            <td className="u-color-text-tertiary">08:52 AM</td>
            <td className="u-color-text-tertiary">05:58 PM</td>
            <td>
              <span className="badge-soft badge-success">حاضر</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Carlos Mendez</td>
            <td className="u-color-text-tertiary">Jul 19, 2026</td>
            <td className="u-color-text-tertiary">—</td>
            <td className="u-color-text-tertiary">—</td>
            <td>
              <span className="badge-soft badge-info">در مرخصی</span>
            </td>
          </tr>
          <tr>
            <td className="font-semibold">Renee Foster</td>
            <td className="u-color-text-tertiary">Jul 18, 2026</td>
            <td className="u-color-text-tertiary">09:12 AM</td>
            <td className="u-color-text-tertiary">06:04 PM</td>
            <td>
              <span className="badge-soft badge-warning">دیرکرد</span>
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
        entity="HR Attendance Records"
      />
</>
  )
}

export default HrAttendanceReport