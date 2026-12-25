import { useState } from "react";
import ExportModal from "../../components/import-export/ExportModal";
const AUDIT_CATEGORIES = [
  "role",
  "permissions",
  "tokens",
  "deletions",
  "config",
] as const;

const AUDIT_TABS = [
  { filter: "all", label: "All" },
  { filter: "role", label: "Role Changes" },
  { filter: "permissions", label: "Permissions" },
  { filter: "tokens", label: "API Tokens" },
  { filter: "deletions", label: "Deletions" },
  { filter: "config", label: "Config" },
] as const;

const AuditLog = () => {
  const [category, setCategory] =
    useState<(typeof AUDIT_TABS)[number]["filter"]>("all");
  const [exportOpen, setExportOpen] = useState(false);
  const visibleCount =
    category === "all"
      ? AUDIT_CATEGORIES.length
      : AUDIT_CATEGORIES.filter((entry) => entry === category).length;

  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">گزارش ممیزی</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">
              Security-sensitive changes with before/after comparison
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[13px] text-tertiary" />
              <input
                type="text"
                placeholder="Search changes…"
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
                <i className="icon-history text-[15px]" />
              </span>
              <p className="text-[11px] text-tertiary">Changes Today</p>
            </div>
            <p className="text-[19px] font-bold mt-2.5">37</p>
            <p className="text-[11px] mt-0.5 inline-flex items-center gap-1 text-success-600">
              <i className="icon-trending-up text-[11px]" />
              +4.8%
            </p>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-center gap-2.5">
              <span className="icon-chip is-danger size-9 shrink-0">
                <i className="icon-shield-alert text-[15px]" />
              </span>
              <p className="text-[11px] text-tertiary">High-Risk Changes</p>
            </div>
            <p className="text-[19px] font-bold mt-2.5">5</p>
            <p className="text-[11px] mt-0.5 text-danger-600">
              Role &amp; permission edits
            </p>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-center gap-2.5">
              <span className="icon-chip is-info size-9 shrink-0">
                <i className="icon-rotate-ccw text-[15px]" />
              </span>
              <p className="text-[11px] text-tertiary">Restored Values</p>
            </div>
            <p className="text-[19px] font-bold mt-2.5">3</p>
            <p className="text-[11px] mt-0.5 text-tertiary">last 30 days</p>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-center gap-2.5">
              <span className="icon-chip is-success size-9 shrink-0">
                <i className="icon-user-check text-[15px]" />
              </span>
              <p className="text-[11px] text-tertiary">Active Admins</p>
            </div>
            <p className="text-[19px] font-bold mt-2.5">9</p>
            <p className="text-[11px] mt-0.5 text-tertiary">
              made a change this week
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {AUDIT_TABS.map(({ filter, label }) => (
            <button
              key={filter}
              type="button"
              className={`btn !text-[11.5px] !py-1.5 !px-3 ${
                category === filter ? "btn-primary is-active" : "btn-outline"
              }`}
              onClick={() => setCategory(filter)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            <div
              className="surface-card p-5"
              hidden={category !== "all" && category !== "role"}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src="assets/img/avatar/avatar-03.jpg"
                    className="size-7 rounded-full"
                    alt="Amelia Hart profile photo"
                  />
                  <p className="text-[12.5px]">
                    <span className="font-semibold">Amelia Hart</span> changed
                    Sofia Reyes' role ·{" "}
                    <span className="text-tertiary">Jul 20, 2026, 3:12 PM</span>
                  </p>
                </div>
                <span className="badge-soft badge-danger">ریسک بالا</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg p-3.5 u-background-color-danger-50_border-1px-solid-color-danger-200">
                  <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-1.5 text-danger-600">
                    قبل
                  </p>
                  <p className="text-[13px] u-color-color-danger-700">
                    Accountant
                  </p>
                </div>
                <div className="rounded-lg p-3.5 u-background-color-success-50_border-1px-solid-color-success-2">
                  <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-1.5 text-success-600">
                    بعد
                  </p>
                  <p className="text-[13px] font-semibold u-color-color-success-700">
                    Finance Manager
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-outline !text-[11.5px] !py-1.5 mt-3.5"
              >
                <i className="icon-rotate-cw text-[11px]" />
                Restore Previous Value
              </button>
            </div>
            <div
              className="surface-card p-5"
              hidden={category !== "all" && category !== "permissions"}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src="assets/img/avatar/avatar-22.jpg"
                    className="size-7 rounded-full"
                    alt="Marcus Lee profile photo"
                  />
                  <p className="text-[12.5px]">
                    <span className="font-semibold">Marcus Lee</span> updated
                    the Sales Team permission set ·{" "}
                    <span className="text-tertiary">Jul 20, 2026, 9:05 AM</span>
                  </p>
                </div>
                <span className="badge-soft badge-danger">ریسک بالا</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg p-3.5 u-background-color-danger-50_border-1px-solid-color-danger-200">
                  <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-1.5 text-danger-600">
                    قبل
                  </p>
                  <p className="text-[13px] u-color-color-danger-700">
                    Orders: View only
                  </p>
                </div>
                <div className="rounded-lg p-3.5 u-background-color-success-50_border-1px-solid-color-success-2">
                  <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-1.5 text-success-600">
                    بعد
                  </p>
                  <p className="text-[13px] font-semibold u-color-color-success-700">
                    Orders: View, Edit, Refund
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-outline !text-[11.5px] !py-1.5 mt-3.5"
              >
                <i className="icon-rotate-cw text-[11px]" />
                Restore Previous Value
              </button>
            </div>
            <div
              className="surface-card p-5"
              hidden={category !== "all" && category !== "tokens"}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <img
                    src="assets/img/avatar/avatar-05.jpg"
                    className="size-7 rounded-full"
                    alt="Sofia Reyes profile photo"
                  />
                  <p className="text-[12.5px]">
                    <span className="font-semibold">Sofia Reyes</span> revoked
                    an API token ·{" "}
                    <span className="text-tertiary">
                      Jul 19, 2026, 11:40 AM
                    </span>
                  </p>
                </div>
                <span className="badge-soft badge-neutral">API Token</span>
              </div>
              <p className="text-[12px] text-tertiary">
                Token “Legacy Reporting Script” (sk_live_····2201) was
                permanently revoked.
              </p>
            </div>
            <div
              className="surface-card p-5"
              hidden={category !== "all" && category !== "deletions"}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <img
                    src="assets/img/avatar/avatar-20.jpg"
                    className="size-7 rounded-full"
                    alt="Lena Novak profile photo"
                  />
                  <p className="text-[12.5px]">
                    <span className="font-semibold">Lena Novak</span> deleted
                    Vendor “Crestline Supplies” ·{" "}
                    <span className="text-tertiary">Jul 19, 2026, 8:52 AM</span>
                  </p>
                </div>
                <span className="badge-soft badge-danger">Deletion</span>
              </div>
              <p className="text-[12px] text-tertiary">
                Vendor record VEN-0847 and 12 linked purchase orders were
                archived, not permanently removed.
              </p>
              <button
                type="button"
                className="btn btn-outline !text-[11.5px] !py-1.5 mt-3.5"
              >
                <i className="icon-rotate-cw text-[11px]" />
                Restore Vendor
              </button>
            </div>
            <div
              className="surface-card p-5"
              hidden={category !== "all" && category !== "config"}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src="assets/img/avatar/avatar-16.jpg"
                    className="size-7 rounded-full"
                    alt="Priya Nair profile photo"
                  />
                  <p className="text-[12.5px]">
                    <span className="font-semibold">Priya Nair</span> changed
                    tax configuration ·{" "}
                    <span className="text-tertiary">Jul 18, 2026, 4:20 PM</span>
                  </p>
                </div>
                <span className="badge-soft badge-warning">Config</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg p-3.5 u-background-color-danger-50_border-1px-solid-color-danger-200">
                  <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-1.5 text-danger-600">
                    قبل
                  </p>
                  <p className="text-[13px] u-color-color-danger-700">
                    Default rate: 7.25%
                  </p>
                </div>
                <div className="rounded-lg p-3.5 u-background-color-success-50_border-1px-solid-color-success-2">
                  <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-1.5 text-success-600">
                    بعد
                  </p>
                  <p className="text-[13px] font-semibold u-color-color-success-700">
                    Default rate: 8.00%
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-outline !text-[11.5px] !py-1.5 mt-3.5"
              >
                <i className="icon-rotate-cw text-[11px]" />
                Restore Previous Value
              </button>
            </div>
            <p
              className="text-center text-[12.5px] py-6 text-tertiary"
              hidden={visibleCount > 0}
            >
              No changes in this category.
            </p>
            <button
              type="button"
              className="btn btn-outline !text-[12px] w-full"
            >
              Load Older Changes
            </button>
          </div>
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Changes by Module
              </h2>
              <div className="space-y-3.5">
                <div>
                  <div className="flex items-center justify-between text-[12.5px] mb-1">
                    <span>Roles &amp; Permissions</span>
                    <span className="font-semibold">34%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden bg-sunken">
                    <div className="h-full rounded-full w-[34%] bg-[var(--color-danger-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12.5px] mb-1">
                    <span>Finance &amp; Tax</span>
                    <span className="font-semibold">26%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden bg-sunken">
                    <div className="h-full rounded-full w-[26%] bg-[var(--color-warning-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12.5px] mb-1">
                    <span>API &amp; Integrations</span>
                    <span className="font-semibold">21%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden bg-sunken">
                    <div className="h-full rounded-full u-width-21_background-color-info-500" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12.5px] mb-1">
                    <span>Vendors &amp; Records</span>
                    <span className="font-semibold">19%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden bg-sunken">
                    <div className="h-full rounded-full w-[19%] bg-[var(--color-primary-500)]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Top Modifiers
              </h2>
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <img
                    src="assets/img/avatar/avatar-03.jpg"
                    className="size-8 rounded-full"
                    alt="Amelia Hart profile photo"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12.5px] font-semibold truncate">
                      Amelia Hart
                    </p>
                    <p className="text-[11px] text-tertiary">
                      11 changes this week
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <img
                    src="assets/img/avatar/avatar-22.jpg"
                    className="size-8 rounded-full"
                    alt="Marcus Lee profile photo"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12.5px] font-semibold truncate">
                      Marcus Lee
                    </p>
                    <p className="text-[11px] text-tertiary">
                      8 changes this week
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <img
                    src="assets/img/avatar/avatar-05.jpg"
                    className="size-8 rounded-full"
                    alt="Sofia Reyes profile photo"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12.5px] font-semibold truncate">
                      Sofia Reyes
                    </p>
                    <p className="text-[11px] text-tertiary">
                      6 changes this week
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="ai-callout p-4">
              <div className="flex items-center gap-2 mb-1.5">
                <i className="icon-sparkle text-[14px]" />
                <p className="text-[12.5px] font-bold">AI Risk Summary</p>
              </div>
              <p className="text-[12px] leading-relaxed">
                2 permission escalations this week granted broader access than
                the requesting role typically needs. Consider a quarterly access
                review for <strong>Sales Team</strong>.
              </p>
              <button
                type="button"
                className="btn btn-outline !text-[11.5px] !py-1.5 mt-3"
              >
                Review Access Policy
              </button>
            </div>
          </div>
        </div>
      </main>
          <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Audit Log"
      />
</>
  );
};

export default AuditLog;
