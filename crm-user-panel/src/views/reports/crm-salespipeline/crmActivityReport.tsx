import { useState } from "react";
import ExportModal from "../../../components/import-export/ExportModal";

const CrmActivityReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  return (
    <><main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="font-display font-bold text-[21px]">Activity Report</h1>
      <p className="text-[12.5px] mt-1 u-color-text-tertiary">
        Logged CRM activity · Last 30 days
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
          <i className="icon-phone text-[16px] leading-none" />
        </span>
        <span className="badge-soft badge-success !text-[10.5px] flex items-center gap-0.5">
          <i className="icon-trending-up text-[10px] leading-none" />
          +8.2%
        </span>
      </div>
      <p className="text-[20px] font-display font-bold leading-none">2,148</p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">Total Calls</p>
    </div>
    <div className="surface-card is-interactive p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="icon-chip is-info size-9">
          <i className="icon-mail text-[16px] leading-none" />
        </span>
        <span className="badge-soft badge-success !text-[10.5px] flex items-center gap-0.5">
          <i className="icon-trending-up text-[10px] leading-none" />
          +12.4%
        </span>
      </div>
      <p className="text-[20px] font-display font-bold leading-none">3,562</p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">Total Emails</p>
    </div>
    <div className="surface-card is-interactive p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="icon-chip is-accent size-9">
          <i className="icon-calendar-check text-[16px] leading-none" />
        </span>
        <span className="badge-soft badge-danger !text-[10.5px] flex items-center gap-0.5">
          <i className="icon-trending-down text-[10px] leading-none" />
          -3.1%
        </span>
      </div>
      <p className="text-[20px] font-display font-bold leading-none">614</p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">Total Meetings</p>
    </div>
    <div className="surface-card is-interactive p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="icon-chip is-success size-9">
          <i className="icon-clock text-[16px] leading-none" />
        </span>
        <span className="badge-soft badge-success !text-[10.5px] flex items-center gap-0.5">
          <i className="icon-trending-up text-[10px] leading-none" />
          -14m
        </span>
      </div>
      <p className="text-[20px] font-display font-bold leading-none">42m</p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">
        Avg Response Time
      </p>
    </div>
  </div>
  {/* ============ Activity Heatmap ============ */}
  <div className="surface-card p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">
        Activity Heatmap · By Day &amp; Hour
      </h2>
      <div className="flex items-center gap-1.5 text-[10.5px] u-color-text-tertiary">
        <span>Less</span>
        <span className="size-3 rounded-sm u-background-color-primary-100" />
        <span className="size-3 rounded-sm u-background-color-primary-300" />
        <span className="size-3 rounded-sm u-background-color-primary-500" />
        <span className="size-3 rounded-sm u-background-color-primary-700" />
        <span>More</span>
      </div>
    </div>
    <div className="overflow-x-auto scroll-thin">
      <table className="w-full text-[10.5px] min-w-[640px] [border-collapse:separate] [border-spacing:3px]">
        <thead>
          <tr>
            <th className="w-10" scope="col" />
            <th scope="col">9a</th>
            <th scope="col">10a</th>
            <th scope="col">11a</th>
            <th scope="col">12p</th>
            <th scope="col">1p</th>
            <th scope="col">2p</th>
            <th scope="col">3p</th>
            <th scope="col">4p</th>
            <th scope="col">5p</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-semibold pe-2 u-color-text-tertiary">دوشنبه</td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-300" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-500" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-600" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-100" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-400" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-600" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-700" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-400" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-200" />
            </td>
          </tr>
          <tr>
            <td className="font-semibold pe-2 u-color-text-tertiary">سه‌شنبه</td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-400" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-600" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-500" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-200" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-300" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-700" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-600" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-500" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-300" />
            </td>
          </tr>
          <tr>
            <td className="font-semibold pe-2 u-color-text-tertiary">چهارشنبه</td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-500" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-700" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-600" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-100" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-400" />
            </td>
            <td>
              <div className="rounded-sm h-6 bg-[var(--color-primary-800)]" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-700" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-500" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-200" />
            </td>
          </tr>
          <tr>
            <td className="font-semibold pe-2 u-color-text-tertiary">پنجشنبه</td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-300" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-500" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-600" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-100" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-300" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-600" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-500" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-400" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-200" />
            </td>
          </tr>
          <tr>
            <td className="font-semibold pe-2 u-color-text-tertiary">جمعه</td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-200" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-400" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-500" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-100" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-200" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-400" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-300" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-200" />
            </td>
            <td>
              <div className="rounded-sm h-6 u-background-color-primary-100" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  {/* ============ Top Reps + Activity Mix ============ */}
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
    <div className="surface-card p-5 lg:col-span-2">
      <h2 className="font-display font-bold text-[14px] mb-3.5">
        Top Reps by Activity
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="flex items-center gap-3">
          <span className="icon-chip is-primary size-10 text-[12px] font-bold shrink-0">
            MD
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-[12.5px] font-semibold">Marco Diaz</p>
            <div className="h-1.5 rounded-full overflow-hidden mt-1 u-background-surface-sunken">
              <div className="h-full rounded-full u-width-100_background-color-primary-500" />
            </div>
          </div>
          <span className="text-[12px] font-semibold shrink-0">412</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="icon-chip is-info size-10 text-[12px] font-bold shrink-0">
            PS
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-[12.5px] font-semibold">Priya Sharma</p>
            <div className="h-1.5 rounded-full overflow-hidden mt-1 u-background-surface-sunken">
              <div className="h-full rounded-full u-width-89_background-color-info-500" />
            </div>
          </div>
          <span className="text-[12px] font-semibold shrink-0">368</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="icon-chip is-accent size-10 text-[12px] font-bold shrink-0">
            JM
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-[12.5px] font-semibold">James Miller</p>
            <div className="h-1.5 rounded-full overflow-hidden mt-1 u-background-surface-sunken">
              <div className="h-full rounded-full w-[71%] bg-[var(--color-accent-500)]" />
            </div>
          </div>
          <span className="text-[12px] font-semibold shrink-0">294</span>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-4 border-t border-[var(--border-subtle)]">
        <div>
          <p className="text-[15px] font-display font-bold leading-none">116</p>
          <p className="text-[10.5px] mt-1 u-color-text-tertiary">
            Avg activities / rep
          </p>
        </div>
        <div>
          <p className="text-[15px] font-display font-bold leading-none">6.4</p>
          <p className="text-[10.5px] mt-1 u-color-text-tertiary">
            Avg per rep / day
          </p>
        </div>
        <div>
          <p className="text-[15px] font-display font-bold leading-none">34%</p>
          <p className="text-[10.5px] mt-1 u-color-text-tertiary">
            Calls converted to meeting
          </p>
        </div>
        <div>
          <p className="text-[15px] font-display font-bold leading-none">2</p>
          <p className="text-[10.5px] mt-1 u-color-text-tertiary">
            Reps below quota
          </p>
        </div>
      </div>
    </div>
    <div className="surface-card p-5">
      <h2 className="font-display font-bold text-[14px] mb-3.5">
        Activity Mix
      </h2>
      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between text-[11.5px] mb-1">
            <span className="flex items-center gap-1.5 font-medium">
              <i className="icon-mail text-[12px] leading-none" />
              Emails
            </span>
            <span className="font-semibold">54%</span>
          </div>
          <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
            <div className="h-full rounded-full w-[54%] bg-[var(--color-info-500)]" />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between text-[11.5px] mb-1">
            <span className="flex items-center gap-1.5 font-medium">
              <i className="icon-phone text-[12px] leading-none" />
              تماس‌ها
            </span>
            <span className="font-semibold">33%</span>
          </div>
          <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
            <div className="h-full rounded-full w-[33%] bg-[var(--color-primary-500)]" />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between text-[11.5px] mb-1">
            <span className="flex items-center gap-1.5 font-medium">
              <i className="icon-calendar-check text-[12px] leading-none" />
              Meetings
            </span>
            <span className="font-semibold">13%</span>
          </div>
          <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
            <div className="h-full rounded-full w-[13%] bg-[var(--color-accent-500)]" />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-[var(--border-subtle)] text-[11.5px]">
        <span className="u-color-text-tertiary">Peak activity window</span>
        <span className="badge-soft badge-primary">Wed, 2p–3p</span>
      </div>
    </div>
  </div>
  {/* ============ Recent Activity Table ============ */}
  <div className="surface-card !p-0 overflow-hidden">
    <div className="flex items-center justify-between p-4 pb-0">
      <h2 className="font-display font-bold text-[15px]">فعالیت‌های اخیر</h2>
    </div>
    <div className="overflow-x-auto scroll-thin p-4">
      <table className="data-table w-full min-w-[650px]">
        <thead>
          <tr>
            <th scope="col">Rep</th>
            <th scope="col">نوع</th>
            <th scope="col">تماس</th>
            <th scope="col">تاریخ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-semibold">Marco Diaz</td>
            <td>
              <span className="badge-soft badge-primary">تماس</span>
            </td>
            <td className="u-color-text-tertiary">Renee Foster</td>
            <td className="u-color-text-tertiary">Jul 22, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">Priya Sharma</td>
            <td>
              <span className="badge-soft badge-info">ایمیل</span>
            </td>
            <td className="u-color-text-tertiary">Tom Baxter</td>
            <td className="u-color-text-tertiary">Jul 22, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">James Miller</td>
            <td>
              <span className="badge-soft badge-warning">جلسه</span>
            </td>
            <td className="u-color-text-tertiary">Linda Park</td>
            <td className="u-color-text-tertiary">Jul 21, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">Marco Diaz</td>
            <td>
              <span className="badge-soft badge-info">ایمیل</span>
            </td>
            <td className="u-color-text-tertiary">Carlos Mendez</td>
            <td className="u-color-text-tertiary">Jul 21, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">Priya Sharma</td>
            <td>
              <span className="badge-soft badge-primary">تماس</span>
            </td>
            <td className="u-color-text-tertiary">Sofia Reyes</td>
            <td className="u-color-text-tertiary">Jul 20, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">James Miller</td>
            <td>
              <span className="badge-soft badge-info">ایمیل</span>
            </td>
            <td className="u-color-text-tertiary">Derek Osei</td>
            <td className="u-color-text-tertiary">Jul 20, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">Marco Diaz</td>
            <td>
              <span className="badge-soft badge-warning">جلسه</span>
            </td>
            <td className="u-color-text-tertiary">Renee Foster</td>
            <td className="u-color-text-tertiary">Jul 19, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">Priya Sharma</td>
            <td>
              <span className="badge-soft badge-primary">تماس</span>
            </td>
            <td className="u-color-text-tertiary">Tom Baxter</td>
            <td className="u-color-text-tertiary">Jul 19, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">James Miller</td>
            <td>
              <span className="badge-soft badge-primary">تماس</span>
            </td>
            <td className="u-color-text-tertiary">Linda Park</td>
            <td className="u-color-text-tertiary">Jul 18, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">Marco Diaz</td>
            <td>
              <span className="badge-soft badge-info">ایمیل</span>
            </td>
            <td className="u-color-text-tertiary">Carlos Mendez</td>
            <td className="u-color-text-tertiary">Jul 18, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">Priya Sharma</td>
            <td>
              <span className="badge-soft badge-warning">جلسه</span>
            </td>
            <td className="u-color-text-tertiary">Derek Osei</td>
            <td className="u-color-text-tertiary">Jul 17, 2026</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</main>
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="CRM Activities"
      />
</>
  )
}

export default CrmActivityReport