import { useState } from "react";
import ExportModal from "../../../components/import-export/ExportModal";

const DealsPipelineReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  return (
    <><main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="font-display font-bold text-[21px]">
        Deals Pipeline Report
      </h1>
      <p className="text-[12.5px] mt-1 u-color-text-tertiary">
        Open pipeline value by stage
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
  {/* ============ Comparison Strip: Last Period vs This Period ============ */}
  <div className="surface-card p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">
        Period-over-Period Comparison
      </h2>
      <span className="text-[11.5px] u-color-text-tertiary">
        Jul 2026 → Aug 2026 (MTD)
      </span>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <div className="rounded-xl p-4 flex items-center gap-3 bg-[var(--surface-sunken)] border border-[var(--border-subtle)]">
        <span className="icon-chip is-primary size-9 shrink-0">
          <i className="icon-handshake text-[15px] leading-none" />
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-[11px] u-color-text-tertiary mb-1">
            Open Pipeline Value
          </p>
          <div className="flex items-center gap-2">
            <span className="text-[15px] font-display font-bold u-color-text-tertiary">
              $1.04M
            </span>
            <i className="icon-arrow-right text-[12px] u-color-text-tertiary" />
            <span className="text-[17px] font-display font-bold">$1.21M</span>
          </div>
          <p className="text-[11px] mt-1 font-semibold text-[var(--color-success-600)]">
            <i className="icon-trending-up text-[11px] leading-none" /> +16.3%
          </p>
        </div>
      </div>
      <div className="rounded-xl p-4 flex items-center gap-3 bg-[var(--surface-sunken)] border border-[var(--border-subtle)]">
        <span className="icon-chip is-info size-9 shrink-0">
          <i className="icon-layers text-[15px] leading-none" />
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-[11px] u-color-text-tertiary mb-1">
            Open Deal Count
          </p>
          <div className="flex items-center gap-2">
            <span className="text-[15px] font-display font-bold u-color-text-tertiary">
              37
            </span>
            <i className="icon-arrow-right text-[12px] u-color-text-tertiary" />
            <span className="text-[17px] font-display font-bold">42</span>
          </div>
          <p className="text-[11px] mt-1 font-semibold text-[var(--color-success-600)]">
            <i className="icon-trending-up text-[11px] leading-none" /> +13.5%
          </p>
        </div>
      </div>
      <div className="rounded-xl p-4 flex items-center gap-3 bg-[var(--surface-sunken)] border border-[var(--border-subtle)]">
        <span className="icon-chip is-success size-9 shrink-0">
          <i className="icon-percent text-[15px] leading-none" />
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-[11px] u-color-text-tertiary mb-1">نرخ موفقیت</p>
          <div className="flex items-center gap-2">
            <span className="text-[15px] font-display font-bold u-color-text-tertiary">
              31%
            </span>
            <i className="icon-arrow-right text-[12px] u-color-text-tertiary" />
            <span className="text-[17px] font-display font-bold">28%</span>
          </div>
          <p className="text-[11px] mt-1 font-semibold text-[var(--color-danger-600)]">
            <i className="icon-trending-down text-[11px] leading-none" /> -3.0
            pts
          </p>
        </div>
      </div>
      <div className="rounded-xl p-4 flex items-center gap-3 bg-[var(--surface-sunken)] border border-[var(--border-subtle)]">
        <span className="icon-chip is-accent size-9 shrink-0">
          <i className="icon-timer text-[15px] leading-none" />
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-[11px] u-color-text-tertiary mb-1">
            Avg. Sales Cycle
          </p>
          <div className="flex items-center gap-2">
            <span className="text-[15px] font-display font-bold u-color-text-tertiary">
              38 days
            </span>
            <i className="icon-arrow-right text-[12px] u-color-text-tertiary" />
            <span className="text-[17px] font-display font-bold">34 days</span>
          </div>
          <p className="text-[11px] mt-1 font-semibold text-[var(--color-success-600)]">
            <i className="icon-trending-up text-[11px] leading-none" /> -10.5%
            faster
          </p>
        </div>
      </div>
    </div>
  </div>
  {/* ============ Secondary Metrics ============ */}
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
    <div className="surface-card p-4">
      <div className="flex items-center gap-2 mb-1">
        <i className="icon-target text-[13px] u-color-text-tertiary leading-none" />
        <span className="text-[11.5px] u-color-text-tertiary">
          Avg. Deal Size
        </span>
      </div>
      <p className="text-[17px] font-display font-bold">$28,810</p>
    </div>
    <div className="surface-card p-4">
      <div className="flex items-center gap-2 mb-1">
        <i className="icon-users text-[13px] u-color-text-tertiary leading-none" />
        <span className="text-[11.5px] u-color-text-tertiary">
          Active Accounts
        </span>
      </div>
      <p className="text-[17px] font-display font-bold">9</p>
    </div>
    <div className="surface-card p-4">
      <div className="flex items-center gap-2 mb-1">
        <i className="icon-calendar text-[13px] u-color-text-tertiary leading-none" />
        <span className="text-[11.5px] u-color-text-tertiary">
          Closing This Month
        </span>
      </div>
      <p className="text-[17px] font-display font-bold">27 deals</p>
    </div>
    <div className="surface-card p-4">
      <div className="flex items-center gap-2 mb-1">
        <i className="icon-clock text-[13px] u-color-text-tertiary leading-none" />
        <span className="text-[11.5px] u-color-text-tertiary">
          Stalled &gt;14 Days
        </span>
      </div>
      <p className="text-[17px] font-display font-bold text-[var(--color-warning-600)]">
        6 deals
      </p>
    </div>
  </div>
  {/* ============ Pipeline Funnel ============ */}
  <div className="surface-card p-5">
    <h2 className="font-display font-bold text-[15px] mb-5">
      Pipeline Funnel · Value by Stage
    </h2>
    <div className="flex flex-col items-center gap-1.5 max-w-2xl mx-auto">
      <div className="w-full flex items-center justify-between rounded-lg px-4 py-3 w-[100%] bg-[var(--color-primary-500)] text-[#fff]">
        <span className="text-[12.5px] font-semibold">مذاکره</span>
        <span className="text-[12.5px] font-bold">$412,000 · 34%</span>
      </div>
      <div className="w-full flex items-center justify-between rounded-lg px-4 py-3 w-[88%] bg-[var(--color-info-500)] text-[#fff]">
        <span className="text-[12.5px] font-semibold">پیشنهاد ارسال‌شده</span>
        <span className="text-[12.5px] font-bold">$315,400 · 26%</span>
      </div>
      <div className="w-full flex items-center justify-between rounded-lg px-4 py-3 w-[74%] bg-[var(--color-accent-500)] text-[#fff]">
        <span className="text-[12.5px] font-semibold">Discovery</span>
        <span className="text-[12.5px] font-bold">$266,800 · 22%</span>
      </div>
      <div className="w-full flex items-center justify-between rounded-lg px-4 py-3 u-width-60_background-color-success-500_color-fff">
        <span className="text-[12.5px] font-semibold">بررسی قرارداد</span>
        <span className="text-[12.5px] font-bold">$218,200 · 18%</span>
      </div>
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-5 border-t border-[var(--border-subtle)]">
      <div className="text-center">
        <p className="text-[11px] u-color-text-tertiary mb-1">
          Discovery → Proposal
        </p>
        <p className="text-[15px] font-display font-bold">71%</p>
      </div>
      <div className="text-center">
        <p className="text-[11px] u-color-text-tertiary mb-1">
          Proposal → Negotiation
        </p>
        <p className="text-[15px] font-display font-bold">64%</p>
      </div>
      <div className="text-center">
        <p className="text-[11px] u-color-text-tertiary mb-1">
          Negotiation → Contract
        </p>
        <p className="text-[15px] font-display font-bold">52%</p>
      </div>
      <div className="text-center">
        <p className="text-[11px] u-color-text-tertiary mb-1">
          Contract → Closed Won
        </p>
        <p className="text-[15px] font-display font-bold">88%</p>
      </div>
    </div>
  </div>
  {/* ============ Open Deals Table ============ */}
  <div className="surface-card !p-0 overflow-hidden">
    <div className="flex items-center justify-between p-4 pb-0">
      <h2 className="font-display font-bold text-[15px]">معاملات باز</h2>
    </div>
    <div className="overflow-x-auto scroll-thin p-4">
      <table className="data-table w-full min-w-[640px]">
        <thead>
          <tr>
            <th scope="col">معامله</th>
            <th scope="col">شرکت</th>
            <th scope="col">مرحله</th>
            <th scope="col">مقدار</th>
            <th scope="col">تاریخ بستن</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-semibold">Enterprise Rollout</td>
            <td className="u-color-text-tertiary">Nimbus Retail Group</td>
            <td>
              <span className="badge-soft badge-primary">مذاکره</span>
            </td>
            <td>$86,000.00</td>
            <td className="u-color-text-tertiary">Aug 04, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">IoT Fleet Upgrade</td>
            <td className="u-color-text-tertiary">Cascade Logistics</td>
            <td>
              <span className="badge-soft badge-info">پیشنهاد ارسال‌شده</span>
            </td>
            <td>$54,200.00</td>
            <td className="u-color-text-tertiary">Aug 11, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">Smart Warehouse Pilot</td>
            <td className="u-color-text-tertiary">Orbit Manufacturing</td>
            <td>
              <span className="badge-soft badge-warning">Discovery</span>
            </td>
            <td>$38,900.00</td>
            <td className="u-color-text-tertiary">Aug 19, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">Annual Platform Renewal</td>
            <td className="u-color-text-tertiary">Harborline Foods</td>
            <td>
              <span className="badge-soft badge-success">بررسی قرارداد</span>
            </td>
            <td>$71,500.00</td>
            <td className="u-color-text-tertiary">Jul 29, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">Regional POS Integration</td>
            <td className="u-color-text-tertiary">Northwind Corp</td>
            <td>
              <span className="badge-soft badge-primary">مذاکره</span>
            </td>
            <td>$64,300.00</td>
            <td className="u-color-text-tertiary">Aug 06, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">Cold Chain Monitoring Suite</td>
            <td className="u-color-text-tertiary">Marco Diaz Distribution</td>
            <td>
              <span className="badge-soft badge-info">پیشنهاد ارسال‌شده</span>
            </td>
            <td>$47,800.00</td>
            <td className="u-color-text-tertiary">Aug 14, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">Retail Analytics Dashboard</td>
            <td className="u-color-text-tertiary">Sofia Reyes Holdings</td>
            <td>
              <span className="badge-soft badge-warning">Discovery</span>
            </td>
            <td>$29,600.00</td>
            <td className="u-color-text-tertiary">Aug 22, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">Multi-Site Rollout Phase 2</td>
            <td className="u-color-text-tertiary">Priya Sharma Textiles</td>
            <td>
              <span className="badge-soft badge-success">بررسی قرارداد</span>
            </td>
            <td>$92,400.00</td>
            <td className="u-color-text-tertiary">Jul 31, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">Loyalty Program Migration</td>
            <td className="u-color-text-tertiary">Cascade Logistics</td>
            <td>
              <span className="badge-soft badge-primary">مذاکره</span>
            </td>
            <td>$35,900.00</td>
            <td className="u-color-text-tertiary">Aug 09, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">Custom Reporting API</td>
            <td className="u-color-text-tertiary">Orbit Manufacturing</td>
            <td>
              <span className="badge-soft badge-info">پیشنهاد ارسال‌شده</span>
            </td>
            <td>$21,150.00</td>
            <td className="u-color-text-tertiary">Aug 17, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">Mobile Field Service App</td>
            <td className="u-color-text-tertiary">Harborline Foods</td>
            <td>
              <span className="badge-soft badge-warning">Discovery</span>
            </td>
            <td>$56,700.00</td>
            <td className="u-color-text-tertiary">Aug 25, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">Data Warehouse Expansion</td>
            <td className="u-color-text-tertiary">Nimbus Retail Group</td>
            <td>
              <span className="badge-soft badge-success">بررسی قرارداد</span>
            </td>
            <td>$68,250.00</td>
            <td className="u-color-text-tertiary">Aug 02, 2026</td>
          </tr>
          <tr>
            <td className="font-semibold">Global Payment Gateway</td>
            <td className="u-color-text-tertiary">Northwind Corp</td>
            <td>
              <span className="badge-soft badge-primary">مذاکره</span>
            </td>
            <td>$84,000.00</td>
            <td className="u-color-text-tertiary">Aug 12, 2026</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</main>
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Deals Pipeline Data"
      />
</>
  )
}

export default DealsPipelineReport