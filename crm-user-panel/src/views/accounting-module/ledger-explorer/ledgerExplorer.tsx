import { Fragment, useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ConfirmDeleteModal, { type DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import { LEDGER_GROUPS, LEDGER_PULSE, STATUS_BADGE_CLASS, type LedgerDayGroup, type LedgerEntry } from "./ledgerExplorerData";
import { QuickViewDrawer } from "./ledgerExplorerModal";

const MENU_ITEM =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const MENU_BUTTON = `w-full ${MENU_ITEM} text-start`;

const LedgerExplorer = () => {
  const [groups, setGroups] = useState<LedgerDayGroup[]>(LEDGER_GROUPS);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<DeleteRequest | null>(null);

  usePrelineDropdowns(groups.flatMap((group) => group.entries.map((entry) => entry.id)).join());

  const askDeleteEntry = (entry: LedgerEntry) =>
    setPendingDelete({
      title: "Delete Journal Entry?",
      message: `This will permanently remove entry ${entry.id} from the ledger. This cannot be undone.`,
      onConfirm: () =>
        setGroups((current) =>
          current
            .map((group) => ({ ...group, entries: group.entries.filter((item) => item.id !== entry.id) }))
            .filter((group) => group.entries.length > 0),
        ),
    });

  const rowMenu = (entry: LedgerEntry) => (
    <div className="hs-dropdown [--placement:bottom-end] relative shrink-0">
      <button
        type="button"
        className="hs-dropdown-toggle header-icon-btn !size-8"
        aria-haspopup="menu"
        aria-expanded="false"
        aria-label="گزینه‌های بیشتر"
      >
        <i className="icon-more-vertical text-[14px]" />
      </button>
      <div
        className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
        role="menu"
        aria-orientation="vertical"
      >
        <Link to={all_routes.ledgerEntries} className={MENU_ITEM}>
          <i className="icon-eye text-[13px]" />
          View Entries
        </Link>
        <Link to={all_routes.ledgerDocuments} className={MENU_ITEM}>
          <i className="icon-file-text text-[13px]" />
          اسناد
        </Link>
        <Link to={all_routes.ledgerAuditTrail} className={MENU_ITEM}>
          <i className="icon-history text-[13px]" />
          ردپای ممیزی
        </Link>
        <div className="my-1 u-border-top-1px-solid-border-subtle" />
        <button type="button" className={`${MENU_BUTTON} u-color-color-danger-600`} onClick={() => askDeleteEntry(entry)}>
          <i className="icon-trash-2 text-[13px]" />
          حذف
        </button>
      </div>
    </div>
  );

  return (
    <>
      <Breadcrumb title="Ledger Explorer" />
      <div className="sticky top-0 z-30 border-b u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-3 flex flex-wrap items-center justify-between gap-3 max-w-[1700px] mx-auto">
          <div className="flex items-center gap-3">
            <h1 className="font-display font-bold text-[17px]">Ledger Explorer</h1>
            <span className="badge-soft badge-neutral">FY 2026</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to={all_routes.chartOfAccounts} className="btn btn-outline !text-[12.5px]">
              <i className="icon-list-tree text-[13px]" />
              Chart of Accounts
            </Link>
            <Link to={all_routes.journalEntries} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              New Journal Entry
            </Link>
          </div>
        </div>
      </div>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Ledger Pulse ============ */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
          {LEDGER_PULSE.map((stat) => (
            <div key={stat.label} className="surface-card p-4">
              <div className="flex items-center gap-1.5 u-color-text-tertiary">
                <i className={stat.icon} />
                <p className="text-[11px]">{stat.label}</p>
              </div>
              <p
                className={`text-[19px] font-display font-bold mt-1${
                  stat.valueColorClass ? ` ${stat.valueColorClass}` : ""
                }`}
              >
                {stat.value}
              </p>
            </div>
          ))}
        </div>
        {/* ============ Filter Rail ============ */}
        <div className="surface-card !p-3 overflow-hidden">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="px-3 py-1.5 rounded-full text-[12px] font-semibold u-background-color-primary-600_color-fff"
            >
              All Entries <span className="opacity-80">4,812</span>
            </button>
            <button
              type="button"
              className="px-3 py-1.5 rounded-full text-[12px] font-medium u-background-surface-sunken"
            >
              Unposted{" "}
              <span className="badge-soft badge-warning !text-[9.5px] ms-1">
                18
              </span>
            </button>
            <button
              type="button"
              className="px-3 py-1.5 rounded-full text-[12px] font-medium u-background-surface-sunken"
            >
              Flagged{" "}
              <span className="badge-soft badge-danger !text-[9.5px] ms-1">4</span>
            </button>
            <button
              type="button"
              className="px-3 py-1.5 rounded-full text-[12px] font-medium u-background-surface-sunken"
            >
              This Quarter <span className="opacity-70 ms-1">1,204</span>
            </button>
            <span className="w-px h-5 mx-1 u-background-border-subtle" />
            <label className="flex items-center gap-1.5 text-[12px] font-medium px-2.5 py-1.5 rounded-full u-background-surface-sunken">
              <input
                type="checkbox"
                defaultChecked
                className="size-3.5 rounded u-accent-color-color-primary-600"
              />
              دارایی‌ها
            </label>
            <label className="flex items-center gap-1.5 text-[12px] font-medium px-2.5 py-1.5 rounded-full u-background-surface-sunken">
              <input
                type="checkbox"
                defaultChecked
                className="size-3.5 rounded u-accent-color-color-primary-600"
              />
              Liabilities
            </label>
            <label className="flex items-center gap-1.5 text-[12px] font-medium px-2.5 py-1.5 rounded-full u-background-surface-sunken">
              <input
                type="checkbox"
                className="size-3.5 rounded u-accent-color-color-primary-600"
              />
              Equity
            </label>
            <label className="flex items-center gap-1.5 text-[12px] font-medium px-2.5 py-1.5 rounded-full u-background-surface-sunken">
              <input
                type="checkbox"
                defaultChecked
                className="size-3.5 rounded u-accent-color-color-primary-600"
              />
              درآمد
            </label>
            <label className="flex items-center gap-1.5 text-[12px] font-medium px-2.5 py-1.5 rounded-full u-background-surface-sunken">
              <input
                type="checkbox"
                defaultChecked
                className="size-3.5 rounded u-accent-color-color-primary-600"
              />
              هزینه‌ها
            </label>
          </div>
        </div>
        {/* ============ AI Anomaly Banner ============ */}
        <div className="ai-callout !p-4 rounded-2xl relative overflow-hidden">
          <div className="absolute -top-8 -end-8 size-24 rounded-full opacity-[0.12] blur-2xl pointer-events-none u-background-linear-gradient-135deg-color-primary-600-color-ac" />
          <div className="flex items-center gap-3 flex-wrap relative">
            <span className="grid place-items-center size-9 rounded-lg shrink-0 text-white shadow-sm u-background-linear-gradient-135deg-color-primary-600-color-ac">
              <i className="icon-sparkles text-[15px]" />
            </span>
            <p className="text-[12.5px] flex-1 min-w-[220px]">
              4 entries this week have unusual posting patterns compared to your
              12-month baseline.
            </p>
            <Link
              to={all_routes.ledgerAuditTrail}
              className="btn btn-outline !text-[11.5px] !py-1.5 shrink-0"
            >
              Review Anomalies
            </Link>
          </div>
        </div>
        {/* ============ Ledger Timeline ============ */}
        <div className="space-y-4">
          {groups.map((group) => (
            <div key={group.label}>
              <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary">
                {group.label}
              </p>
              <div className="surface-card !p-0 overflow-hidden">
                {group.entries.map((entry, index) => (
                  <Fragment key={entry.id}>
                    {index > 0 && <div className="h-px u-background-border-subtle" />}
                    {entry.status === "Flagged" ? (
                      <div
                        className="w-full text-start p-4 flex items-center gap-3 hover:bg-[var(--surface-sunken)] u-border-inline-start-3px-solid-color-danger-500"
                      >
                        <span className={entry.iconChipClass}>
                          <i className={entry.iconClass} />
                        </span>
                        <div
                          className="flex-1 min-w-0 cursor-pointer"
                          onClick={() => setQuickViewOpen(true)}
                        >
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-display font-bold text-[13.5px]">{entry.id}</span>
                            <span className={STATUS_BADGE_CLASS[entry.status]}>{entry.status}</span>
                          </div>
                          <p className="text-[12px] mt-0.5 u-color-text-tertiary truncate">
                            {entry.accountCode} · {entry.accountName} · {entry.memo}
                          </p>
                        </div>
                        <div
                          className="text-end shrink-0 cursor-pointer"
                          onClick={() => setQuickViewOpen(true)}
                        >
                          <p className={`font-display font-bold text-[14px] ${entry.amountColorClass}`}>
                            {entry.amountDisplay}
                          </p>
                          <p className="text-[10.5px] u-color-text-tertiary">{entry.amountType}</p>
                        </div>
                        {rowMenu(entry)}
                      </div>
                    ) : (
                      <div
                        role="button"
                        tabIndex={0}
                        className="w-full text-start p-4 flex items-center gap-3 hover:bg-[var(--surface-sunken)] cursor-pointer"
                        onClick={(event) => {
                          if ((event.target as HTMLElement).closest(".hs-dropdown-toggle, .hs-dropdown-menu")) return;
                          setQuickViewOpen(true);
                        }}
                      >
                        <span className={entry.iconChipClass}>
                          <i className={entry.iconClass} />
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-display font-bold text-[13.5px]">{entry.id}</span>
                            <span className={STATUS_BADGE_CLASS[entry.status]}>{entry.status}</span>
                          </div>
                          <p className="text-[12px] mt-0.5 u-color-text-tertiary truncate">
                            {entry.accountCode} · {entry.accountName} · {entry.memo}
                          </p>
                        </div>
                        <div className="text-end shrink-0">
                          <p className={`font-display font-bold text-[14px] ${entry.amountColorClass}`}>
                            {entry.amountDisplay}
                          </p>
                          <p className="text-[10.5px] u-color-text-tertiary">{entry.amountType}</p>
                        </div>
                        {rowMenu(entry)}
                      </div>
                    )}
                  </Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>

      <QuickViewDrawer open={quickViewOpen} onClose={() => setQuickViewOpen(false)} />
      <ConfirmDeleteModal request={pendingDelete} onClose={() => setPendingDelete(null)} />
    </>
  );
};

export default LedgerExplorer;
