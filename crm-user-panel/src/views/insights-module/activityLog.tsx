import { useState } from "react";
import ExportModal from "../../components/import-export/ExportModal";
const ActivityLog = () => {
  const [exportOpen, setExportOpen] = useState(false);

  return (
    <><main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="font-display font-bold text-[19px]">گزارش فعالیت</h1>
      <p className="text-[12px] mt-0.5 text-tertiary">
        System-wide user actions
      </p>
    </div>
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative">
        <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[13px] text-tertiary" />
        <input
          type="text"
          placeholder="Search actions…"
          className="ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
        />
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
  </div>
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
    <div className="surface-card p-4">
      <div className="flex items-center gap-2.5">
        <span className="icon-chip is-primary size-9 shrink-0">
          <i className="icon-activity text-[15px]" />
        </span>
        <p className="text-[11px] text-tertiary">Actions Today</p>
      </div>
      <p className="text-[19px] font-bold mt-2.5">1,284</p>
      <p className="text-[11px] mt-0.5 inline-flex items-center gap-1 text-success-600">
        <i className="icon-trending-up text-[11px]" />
        +9.2%
      </p>
    </div>
    <div className="surface-card p-4">
      <div className="flex items-center gap-2.5">
        <span className="icon-chip is-info size-9 shrink-0">
          <i className="icon-users text-[15px]" />
        </span>
        <p className="text-[11px] text-tertiary">Active Users</p>
      </div>
      <p className="text-[19px] font-bold mt-2.5">42</p>
      <p className="text-[11px] mt-0.5 text-tertiary">last 24 hours</p>
    </div>
    <div className="surface-card p-4">
      <div className="flex items-center gap-2.5">
        <span className="icon-chip is-danger size-9 shrink-0">
          <i className="icon-shield-alert text-[15px]" />
        </span>
        <p className="text-[11px] text-tertiary">Failed Logins</p>
      </div>
      <p className="text-[19px] font-bold mt-2.5">6</p>
      <p className="text-[11px] mt-0.5 inline-flex items-center gap-1 text-danger-600">
        <i className="icon-alert-triangle text-[11px]" />
        بررسی
      </p>
    </div>
    <div className="surface-card p-4">
      <div className="flex items-center gap-2.5">
        <span className="icon-chip is-warning size-9 shrink-0">
          <i className="icon-triangle-alert text-[15px]" />
        </span>
        <p className="text-[11px] text-tertiary">Critical Events</p>
      </div>
      <p className="text-[19px] font-bold mt-2.5">2</p>
      <p className="text-[11px] mt-0.5 text-warning-600">Permission changes</p>
    </div>
  </div>
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
    <div className="xl:col-span-8 space-y-4">
      <div className="surface-card !p-0 overflow-hidden">
        <h2 className="font-display font-bold text-[13px] px-5 pt-5 pb-3 uppercase tracking-wide text-tertiary">
          امروز
        </h2>
        <div>
          <div className="flex items-start gap-3 px-5 py-3 hover:bg-[var(--surface-sunken)] border-top-subtle">
            <span className="icon-chip is-primary size-9 shrink-0">
              <i className="icon-edit text-[14px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold truncate">
                  Sofia Reyes approved Invoice INV-3421
                </p>
                <span className="text-[11px] whitespace-nowrap shrink-0 text-tertiary">
                  10 min ago
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 text-tertiary">
                Finance · IP 192.168.4.21 · Chrome / macOS
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 px-5 py-3 hover:bg-[var(--surface-sunken)] border-t border-solid border-[var(--border-subtle)] bg-[color-mix(in_oklab,var(--color-danger-500)_5%,transparent)]">
            <span className="icon-chip is-danger size-9 shrink-0">
              <i className="icon-shield-alert text-[14px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold truncate">
                  Failed login attempt for admin@dreamserp.com
                </p>
                <span className="text-[11px] whitespace-nowrap shrink-0 text-tertiary">
                  38 min ago
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 text-tertiary">
                Security · IP 84.201.9.6 · Unrecognized device
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 px-5 py-3 hover:bg-[var(--surface-sunken)] border-top-subtle">
            <span className="icon-chip is-success size-9 shrink-0">
              <i className="icon-check text-[14px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold truncate">
                  Lena Novak posted Journal Entry JE-08421
                </p>
                <span className="text-[11px] whitespace-nowrap shrink-0 text-tertiary">
                  2 hours ago
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 text-tertiary">
                Accounting · IP 192.168.4.44 · Firefox / Windows
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 px-5 py-3 hover:bg-[var(--surface-sunken)] border-top-subtle">
            <span className="icon-chip is-neutral size-9 shrink-0">
              <i className="icon-user-plus text-[14px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold truncate">
                  Amelia Hart invited a new user (grace.ok@dreamserp.com)
                </p>
                <span className="text-[11px] whitespace-nowrap shrink-0 text-tertiary">
                  5 hours ago
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 text-tertiary">
                User Management · Role: Editor
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 px-5 py-3 hover:bg-[var(--surface-sunken)] border-t border-solid border-[var(--border-subtle)] bg-[color-mix(in_oklab,var(--color-warning-500)_5%,transparent)]">
            <span className="icon-chip is-warning size-9 shrink-0">
              <i className="icon-key text-[14px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold truncate">
                  Marcus Lee changed permissions for Sales Team role
                </p>
                <span className="text-[11px] whitespace-nowrap shrink-0 text-tertiary">
                  6 hours ago
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 text-tertiary">
                Security · Critical · requires review
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 px-5 py-3 hover:bg-[var(--surface-sunken)] border-top-subtle">
            <span className="icon-chip is-danger size-9 shrink-0">
              <i className="icon-trash-2 text-[14px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold truncate">
                  David Kim deleted Product “Legacy Router V2”
                </p>
                <span className="text-[11px] whitespace-nowrap shrink-0 text-tertiary">
                  8 hours ago
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 text-tertiary">
                Catalog · SKU-4821
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="surface-card !p-0 overflow-hidden">
        <h2 className="font-display font-bold text-[13px] px-5 pt-5 pb-3 uppercase tracking-wide text-tertiary">
          دیروز
        </h2>
        <div>
          <div className="flex items-start gap-3 px-5 py-3 hover:bg-[var(--surface-sunken)] border-top-subtle">
            <span className="icon-chip is-primary size-9 shrink-0">
              <i className="icon-edit text-[14px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold truncate">
                  Priya Nair updated Product “Aurora Wireless Speaker”
                </p>
                <span className="text-[11px] whitespace-nowrap shrink-0 text-tertiary">
                  Yesterday, 4:12 PM
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 text-tertiary">
                Catalog · Price &amp; inventory changed
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 px-5 py-3 hover:bg-[var(--surface-sunken)] border-top-subtle">
            <span className="icon-chip is-info size-9 shrink-0">
              <i className="icon-log-in text-[14px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold truncate">
                  Jordan Blake signed in from a new device
                </p>
                <span className="text-[11px] whitespace-nowrap shrink-0 text-tertiary">
                  Yesterday, 9:03 AM
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 text-tertiary">
                Security · Safari / iOS · verified
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 px-5 py-3 hover:bg-[var(--surface-sunken)] border-top-subtle">
            <span className="icon-chip is-success size-9 shrink-0">
              <i className="icon-check-circle text-[14px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold truncate">
                  Renee Foster approved Purchase Order PO-1092
                </p>
                <span className="text-[11px] whitespace-nowrap shrink-0 text-tertiary">
                  Yesterday, 8:47 AM
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 text-tertiary">
                Procurement · $18,400.00
              </p>
            </div>
          </div>
        </div>
        <div className="p-4">
          <button type="button" className="btn btn-outline !text-[12px] w-full">
            Load Older Activity
          </button>
        </div>
      </div>
    </div>
    <div className="xl:col-span-4 space-y-4">
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-4">
          Activity by Type
        </h2>
        <div className="space-y-3.5">
          <div>
            <div className="flex items-center justify-between text-[12.5px] mb-1">
              <span>Edits</span>
              <span className="font-semibold">38%</span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden bg-sunken">
              <div className="h-full rounded-full w-[38%] bg-[var(--color-primary-500)]" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-[12.5px] mb-1">
              <span>Logins</span>
              <span className="font-semibold">27%</span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden bg-sunken">
              <div className="h-full rounded-full u-width-27_background-color-info-500" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-[12.5px] mb-1">
              <span>Approvals</span>
              <span className="font-semibold">19%</span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden bg-sunken">
              <div className="h-full rounded-full w-[19%] bg-[var(--color-success-500)]" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-[12.5px] mb-1">
              <span>Deletes</span>
              <span className="font-semibold">9%</span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden bg-sunken">
              <div className="h-full rounded-full u-width-9_background-color-danger-500" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-[12.5px] mb-1">
              <span>امنیت</span>
              <span className="font-semibold">7%</span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden bg-sunken">
              <div className="h-full rounded-full w-[7%] bg-[var(--color-warning-500)]" />
            </div>
          </div>
        </div>
      </div>
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-4">
          Most Active Users
        </h2>
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <img
              src="assets/img/avatar/avatar-25.jpg"
              className="size-8 rounded-full"
              alt="Sofia Reyes profile photo"
            />
            <div className="flex-1 min-w-0">
              <p className="text-[12.5px] font-semibold truncate">
                Sofia Reyes
              </p>
              <p className="text-[11px] text-tertiary">142 actions this week</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <img
              src="assets/img/avatar/avatar-20.jpg"
              className="size-8 rounded-full"
              alt="Lena Novak profile photo"
            />
            <div className="flex-1 min-w-0">
              <p className="text-[12.5px] font-semibold truncate">Lena Novak</p>
              <p className="text-[11px] text-tertiary">118 actions this week</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <img
              src="assets/img/avatar/avatar-22.jpg"
              className="size-8 rounded-full"
              alt="Marcus Lee profile photo"
            />
            <div className="flex-1 min-w-0">
              <p className="text-[12.5px] font-semibold truncate">Marcus Lee</p>
              <p className="text-[11px] text-tertiary">96 actions this week</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <img
              src="assets/img/avatar/avatar-16.jpg"
              className="size-8 rounded-full"
              alt="Priya Nair profile photo"
            />
            <div className="flex-1 min-w-0">
              <p className="text-[12.5px] font-semibold truncate">Priya Nair</p>
              <p className="text-[11px] text-tertiary">74 actions this week</p>
            </div>
          </div>
        </div>
      </div>
      <div className="ai-callout p-4">
        <div className="flex items-center gap-2 mb-1.5">
          <i className="icon-sparkle text-[14px]" />
          <p className="text-[12.5px] font-bold">AI Anomaly Watch</p>
        </div>
        <p className="text-[12px] leading-relaxed">
          6 failed logins from a new IP range were detected for{" "}
          <strong>admin@dreamserp.com</strong> in the last hour. Consider
          enforcing MFA or temporarily locking the account.
        </p>
        <button
          type="button"
          className="btn btn-outline !text-[11.5px] !py-1.5 mt-3"
        >
          Review Security Log
        </button>
      </div>
    </div>
  </div>
</main>
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Activity Log"
      />
</>
  )
}

export default ActivityLog