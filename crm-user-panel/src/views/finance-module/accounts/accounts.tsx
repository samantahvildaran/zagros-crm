import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DateRangePicker from "../../../components/date-range-picker/DateRangePicker";
import type { DateRange } from "../../../components/date-range-picker/rangePresets";
import {
  matchesGroup,
  matchesRange,
  matchesSelect,
  useFilterDrawer,
  type FilterValues,
} from "../../../components/filter-drawer/useFilterDrawer";
import ExportModal from "../../../components/import-export/ExportModal";
import ImportModal from "../../../components/import-export/ImportModal";
import ActionModal, { type ActionRequest } from "../../../components/modal/ActionModal";
import ShareModal from "../../../components/modal/ShareModal";
import Select from "../../../components/select/Select";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import {
  ACCOUNT_ACTIONS,
  ACCOUNT_FILTERS,
  ACCOUNTS,
  balanceValue,
  shareLink,
  STATUS_BADGE,
  STATUS_OPTIONS,
  TYPE_OPTIONS,
  type Account,
  type AccountAction,
} from "./accountsData";
import { AccountsFilterDrawer } from "./accountsModal";

const MENU_ITEM =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const MENU_BUTTON = `w-full ${MENU_ITEM} text-start`;
const BULK_BUTTON = "btn btn-outline !text-[12px] !py-1.5";

// The toolbar range picker starts on this range.
const DEFAULT_RANGE: DateRange = [new Date(2026, 6, 1), new Date(2026, 6, 20)];

const matchesDrawer = (account: Account, values: FilterValues | null) =>
  !values ||
  (matchesGroup(values.checks.Status, account.status) &&
    matchesGroup(values.checks.Currency, account.currency) &&
    matchesSelect(values.selects.department, "All Departments", account.department) &&
    matchesRange(values.ranges.balance, Math.abs(balanceValue(account.balance)), ACCOUNT_FILTERS.ranges.balance) &&
    (values.tags.length === 0 || values.tags.includes(account.type)));

const Accounts = () => {
  const navigate = useNavigate();
  const [accounts, setAccounts] = useState<Account[]>(ACCOUNTS);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  // Accounts are filtered by date only once a range is picked.
  const [dateRange, setDateRange] = useState<DateRange | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [action, setAction] = useState<ActionRequest | null>(null);
  const [share, setShare] = useState({ open: false, name: ACCOUNTS[0].name });
  const [importOpen, setImportOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const filters = useFilterDrawer(ACCOUNT_FILTERS);

  const term = search.trim().toLowerCase();
  const inRange = (updated: string) => {
    if (!dateRange) return true;
    const date = new Date(updated).getTime();
    const last = new Date(dateRange[1]);
    last.setHours(23, 59, 59, 999);
    return date >= dateRange[0].getTime() && date <= last.getTime();
  };
  const matchesToolbar = (account: Account) =>
    (!term || account.name.toLowerCase().includes(term) || account.mask.toLowerCase().includes(term)) &&
    matchesSelect(typeFilter, "All Types", account.type) &&
    matchesSelect(statusFilter, "All Statuses", account.status) &&
    inRange(account.updated);
  const visible = accounts.filter((account) => matchesToolbar(account) && matchesDrawer(account, filters.applied));
  const draftCount = accounts.filter(
    (account) => matchesToolbar(account) && matchesDrawer(account, filters.values),
  ).length;
  usePrelineDropdowns(visible.map((account) => `${account.id}:${account.status}`).join());

  const applyAction = (kind: AccountAction, id: number) => {
    if (kind === "delete") {
      setAccounts((current) => current.filter((account) => account.id !== id));
      return;
    }
    const status = kind === "freeze" ? "Frozen" : kind === "unfreeze" ? "Active" : "Closed";
    setAccounts((current) =>
      current.map((account) =>
        account.id === id ? { ...account, status, statusBadge: STATUS_BADGE[status] } : account,
      ),
    );
  };

  const openAction = (kind: AccountAction, account: Account) => {
    const { title, message, icon, bg, color, confirmBg, confirmLabel } = ACCOUNT_ACTIONS[kind];
    setAction({
      title,
      message,
      icon,
      bg,
      color,
      confirmBg,
      confirmLabel,
      onConfirm: () => applyAction(kind, account.id),
    });
  };

  return (
    <>
      <Breadcrumb title="حساب‌ها" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">حساب‌ها</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">86 ledger accounts · $2.16M total balance</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setImportOpen(true)}>
              <i className="icon-file-up text-[13px]" />
              ورود اطلاعات
            </button>
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setExportOpen(true)}>
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <Link to={all_routes.accountAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Account
            </Link>
          </div>
        </div>

        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[220px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
              <input
                type="text"
                placeholder="Search accounts…"
                aria-label="Search accounts"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <Select
              aria-label="Account type"
              options={TYPE_OPTIONS}
              value={typeFilter}
              onChange={(value) => setTypeFilter(value ?? "All Types")}
            />
            <Select
              aria-label="وضعیت"
              options={STATUS_OPTIONS}
              value={statusFilter}
              onChange={(value) => setStatusFilter(value ?? "All Statuses")}
            />
            <DateRangePicker aria-label="بازهٔ زمانی" defaultValue={DEFAULT_RANGE} onChange={setDateRange} />
            <button
              type="button"
              className="btn btn-outline !text-[12.5px] ms-auto"
              onClick={() => setDrawerOpen(true)}
            >
              <i className="icon-sliders-horizontal text-[13px]" />
              Filters
              {filters.appliedCount > 0 && (
                <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">{filters.appliedCount}</span>
              )}
            </button>
          </div>
        </div>

        {/* ============ Bulk Actions Bar (hidden until rows selected) ============ */}
        <div className="hidden surface-card !p-3 u-border-color-color-primary-300">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-[12.5px] font-semibold">
              <span>0</span> accounts selected
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className={BULK_BUTTON}>
                <i className="icon-lock text-[12px]" />
                Freeze
              </button>
              <button type="button" className={BULK_BUTTON}>
                <i className="icon-lock-open text-[12px]" />
                Unfreeze
              </button>
              <button type="button" className={BULK_BUTTON}>
                <i className="icon-file-down text-[12px]" />
                خروجی
              </button>
              <button type="button" className={BULK_BUTTON}>
                <i className="icon-circle-slash text-[12px]" />
                بستن
              </button>
              <button type="button" className={`${BULK_BUTTON} u-color-color-danger-600_border-color-color-danger-200`}>
                <i className="icon-trash-2 text-[12px]" />
                حذف
              </button>
            </div>
          </div>
        </div>

        {/* ============ Accounts Grid ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visible.map((account) => (
            <div
              key={account.id}
              className={`surface-card p-4 overflow-hidden${account.cardExtra} acct-card-nav cursor-pointer`}
              onClick={(event) => {
                if ((event.target as HTMLElement).closest("a, button, .hs-dropdown-menu")) return;
                navigate(all_routes.accountDetails);
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className={`icon-chip ${account.chip} size-9 shrink-0`}>
                    <i className={`${account.icon} text-[15px]`} />
                  </span>
                  <div>
                    <Link to={all_routes.accountDetails} className="text-[13.5px] font-semibold hover:underline">
                      {account.name}
                    </Link>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">{account.mask}</p>
                  </div>
                </div>
                <div className="hs-dropdown [--placement:bottom-end] relative shrink-0">
                  <button
                    type="button"
                    className="hs-dropdown-toggle header-icon-btn !size-8"
                    aria-haspopup="menu"
                    aria-expanded="false"
                    aria-label="گزینه‌های بیشتر"
                  >
                    <i className="icon-more-vertical text-[15px]" />
                  </button>
                  <div
                    className="hidden mt-1 w-44 surface-card !p-1.5 z-50 hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration"
                    role="menu"
                    aria-orientation="vertical"
                  >
                    <Link to={all_routes.accountDetails} className={MENU_ITEM}>
                      <i className="icon-eye text-[13px]" />
                      مشاهده
                    </Link>
                    {account.status !== "Closed" && (
                      <Link to={all_routes.accountEdit} className={MENU_ITEM}>
                        <i className="icon-edit text-[13px]" />
                        ویرایش
                      </Link>
                    )}
                    <Link to={all_routes.accountActivityLog} className={MENU_ITEM}>
                      <i className="icon-history text-[13px]" />
                      گزارش فعالیت
                    </Link>
                    {account.canShare && (
                      <button
                        type="button"
                        className={MENU_BUTTON}
                        onClick={() => setShare({ open: true, name: account.name })}
                      >
                        <i className="icon-share-2 text-[13px]" />
                        اشتراک‌گذاری
                      </button>
                    )}
                    <div className="h-px my-1 u-background-border-subtle" />
                    {account.status !== "Closed" &&
                      (account.status === "Frozen" ? (
                        <button type="button" className={MENU_BUTTON} onClick={() => openAction("unfreeze", account)}>
                          <i className="icon-lock-open text-[13px]" />
                          Unfreeze
                        </button>
                      ) : (
                        <button type="button" className={MENU_BUTTON} onClick={() => openAction("freeze", account)}>
                          <i className="icon-lock text-[13px]" />
                          Freeze
                        </button>
                      ))}
                    <button
                      type="button"
                      className={`${MENU_BUTTON} u-color-color-danger-600`}
                      onClick={() => openAction("delete", account)}
                    >
                      <i className="icon-trash-2 text-[13px]" />
                      حذف
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between mt-3.5">
                <span className="text-[12px] u-color-text-tertiary">موجودی</span>
                <span className={`text-[15px] font-bold${account.balanceClass ? ` ${account.balanceClass}` : ""}`}>
                  {account.balance}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 mt-2 p-2 rounded-lg u-background-surface-sunken">
                <div>
                  <p className="text-[9.5px] u-color-text-tertiary">6mo ago</p>
                  <p className="text-[12px] font-semibold">{account.sixMonthsAgo}</p>
                </div>
                <i className="icon-arrow-right text-[12px] u-color-text-tertiary shrink-0" />
                <div className="text-end">
                  <p className="text-[9.5px] u-color-text-tertiary">Now</p>
                  <p className={`text-[12px] font-semibold${account.nowClass ? ` ${account.nowClass}` : ""}`}>
                    {account.nowValue}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-2 text-[11.5px] u-color-text-tertiary">
                <span>
                  {account.department} · {account.currency}
                </span>
                <span>{account.updated}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3">
                <div className="rounded-lg p-2 u-background-surface-sunken">
                  <p className="flex items-center gap-1 text-[10px] u-color-text-tertiary">
                    <i
                      className={`icon-arrow-down-left text-[9px]${
                        account.moneyInIconClass ? ` ${account.moneyInIconClass}` : ""
                      }`}
                    />
                    Money In
                  </p>
                  <p className={`text-[12.5px] font-semibold${account.moneyInClass ? ` ${account.moneyInClass}` : ""}`}>
                    {account.moneyIn}
                  </p>
                </div>
                <div className="rounded-lg p-2 u-background-surface-sunken">
                  <p className="flex items-center gap-1 text-[10px] u-color-text-tertiary">
                    <i
                      className={`icon-arrow-up-right text-[9px]${
                        account.moneyOutIconClass ? ` ${account.moneyOutIconClass}` : ""
                      }`}
                    />
                    Money Out
                  </p>
                  <p
                    className={`text-[12.5px] font-semibold${account.moneyOutClass ? ` ${account.moneyOutClass}` : ""}`}
                  >
                    {account.moneyOut}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-3">
                <span className={`badge-soft ${account.statusBadge}`}>{account.status}</span>
                {account.trend && (
                  <span className={`flex items-center gap-1 text-[11px] font-semibold ${account.trend.className}`}>
                    <i className={`${account.trend.icon} text-[10px]`} />
                    {account.trend.text}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* ============ Empty State ============ */}
        <div
          className={`${visible.length === 0 ? "flex" : "hidden"} surface-card p-10 flex-col items-center text-center`}
        >
          <span className="grid place-items-center size-14 rounded-2xl mb-4 u-background-surface-sunken">
            <i className="icon-landmark text-[24px] u-color-text-tertiary" />
          </span>
          <h2 className="font-display font-bold text-[15px]">No accounts found</h2>
          <p className="text-[12.5px] mt-1 max-w-sm u-color-text-tertiary">
            Try adjusting your search or filters, or add your first account.
          </p>
          <Link to={all_routes.accountAdd} className="btn btn-primary !text-[12.5px] mt-4">
            <i className="icon-plus text-[13px]" />
            Add Account
          </Link>
        </div>
      </main>

      <AccountsFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
      />
      <ActionModal request={action} onClose={() => setAction(null)} />
      <ShareModal
        open={share.open}
        onClose={() => setShare((current) => ({ ...current, open: false }))}
        title="Share Account"
        link={shareLink(share.name)}
      />
      <ImportModal open={importOpen} onClose={() => setImportOpen(false)} entity="Accounts" />
      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} entity="Accounts" />
    </>
  );
};

export default Accounts;
