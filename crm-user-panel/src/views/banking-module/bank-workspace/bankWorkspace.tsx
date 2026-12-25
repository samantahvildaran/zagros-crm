import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import {
  ACCOUNTS_OVERVIEW,
  CASH_FLOW_SNAPSHOT,
  OPERATING_ACCOUNT,
  RECENT_ACTIVITY,
  SPENDING_BY_CATEGORY,
  SPENDING_TOTAL_DISPLAY,
  UPCOMING_PAYMENTS,
  UPCOMING_PAYMENTS_TOTAL_DISPLAY,
  type AccountOverviewRow,
} from "./bankWorkspaceData";
import { AllAccountsModal, FreezeModal, FreezeSuccessModal, StatementsModal } from "./bankWorkspaceModal";

interface FreezeRequest {
  name: string;
  number: string;
}

const BankWorkspace = () => {
  const [balanceHidden, setBalanceHidden] = useState(false);
  const [allAccountsOpen, setAllAccountsOpen] = useState(false);
  const [statementsOpen, setStatementsOpen] = useState(false);
  const [freezeRequest, setFreezeRequest] = useState<FreezeRequest | null>(null);
  const [freezeSuccessName, setFreezeSuccessName] = useState<string | null>(null);

  usePrelineDropdowns(ACCOUNTS_OVERVIEW.map((account) => account.id).join());

  const confirmFreeze = () => {
    if (freezeRequest) setFreezeSuccessName(freezeRequest.name);
    setFreezeRequest(null);
  };

  const accountRowMenu = (account: AccountOverviewRow) => (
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
        className="hidden hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration mt-1 w-44 surface-card !p-1.5 z-50"
        role="menu"
        aria-orientation="vertical"
      >
        <Link
          to={all_routes.accountStatements}
          className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
        >
          <i className="icon-file-text text-[13px]" />
          صورتحساب‌ها
        </Link>
        <Link
          to={all_routes.transactionTimeline}
          className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
        >
          <i className="icon-history text-[13px]" />
          تراکنش‌ها
        </Link>
        {account.freeze && (
          <button
            type="button"
            className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
            onClick={() => setFreezeRequest(account.freeze!)}
          >
            <i className="icon-snowflake text-[13px]" />
            Freeze
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      <Breadcrumb title="Bank Workspace" />
      <div className="sticky top-0 z-30 border-b u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-3 flex flex-wrap items-center justify-between gap-3 max-w-[1700px] mx-auto">
          <div>
            <h1 className="font-display font-bold text-[17px]">Bank Workspace</h1>
            <p className="text-[11.5px] text-tertiary">
              4 accounts · $1.28M total balance
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setAllAccountsOpen(true)}
            >
              <i className="icon-building-2 text-[13px]" />
              All Accounts
            </button>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setStatementsOpen(true)}
            >
              <i className="icon-file-text text-[13px]" />
              صورتحساب‌ها
            </button>
            <Link to={all_routes.transferCenter} className="btn btn-primary !text-[12.5px]">
              <i className="icon-send-to-back text-[13px]" />
              New Transfer
            </Link>
          </div>
        </div>
      </div>
      <main className="p-4 lg:p-6 max-w-full mx-auto space-y-4 w-full">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* ============ Virtual Card + Balance Hero ============ */}
          <div className="xl:col-span-4">
            <div className="surface-card !p-0 overflow-hidden h-full">
              <div className="relative p-5 overflow-hidden u-background-radial-gradient-120-140-at-15-10-2f3a3a-0-12181a">
                {/* Metallic sheen + fine noise */}
                <div className="pointer-events-none absolute inset-0 bank-workspace-card-sheen" />
                <div className="pointer-events-none absolute -top-16 -end-16 size-52 rounded-full u-background-radial-gradient-circle-rgba-147-197-114-0-16-tran" />
                <div className="relative flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full u-background-linear-gradient-135deg-d4af37-f4e5a1" />
                    <p className="text-[10.5px] font-semibold tracking-[0.12em] uppercase u-color-rgba-255-255-255-0-65">
                      Operating Account
                    </p>
                  </div>
                  <span className="flex items-center gap-1.5 text-[10px] font-semibold px-2.5 py-1 rounded-full u-background-rgba-255-255-255-0-08_border-1px-solid-rgba-255-2">
                    <span className="size-1.5 rounded-full animate-pulse bg-[#4ADE80]" />
                    فعال
                  </span>
                </div>
                {/* Chip */}
                <div className="relative flex items-center gap-3 mb-5">
                  <div className="w-9 h-7 rounded-md bank-workspace-chip-gradient" />
                  <i className="icon-wifi text-[16px] text-[rgba(255,255,255,0.55)] rotate-90" />
                </div>
                <div className="relative flex items-center gap-2.5">
                  <p className="font-display font-bold text-[30px] tracking-tight">
                    {balanceHidden ? OPERATING_ACCOUNT.balanceHidden : OPERATING_ACCOUNT.balanceVisible}
                  </p>
                  <button
                    type="button"
                    className="grid place-items-center size-6 rounded-full shrink-0 u-background-rgba-255-255-255-0-08"
                    aria-label="مشاهده"
                    onClick={() => setBalanceHidden((current) => !current)}
                  >
                    <i
                      className={`${balanceHidden ? "icon-eye-off" : "icon-eye"} text-[11px] u-color-rgba-255-255-255-0-75`}
                    />
                  </button>
                </div>
                <p className="text-[13px] mt-2 tracking-[0.18em] text-[rgba(255,255,255,0.55)] tabular-nums">
                  {OPERATING_ACCOUNT.numberDisplay}
                </p>
                <div className="relative flex items-end justify-between mt-6 pt-4 u-border-top-1px-solid-rgba-255-255-255-0-1">
                  <div>
                    <p className="text-[8.5px] uppercase tracking-[0.14em] u-color-rgba-255-255-255-0-4">
                      Bank
                    </p>
                    <p className="text-[12px] font-semibold mt-0.5 [font-family:var(--font-display,inherit)] tracking-[0.02em]">
                      {OPERATING_ACCOUNT.bank}
                    </p>
                  </div>
                  <div className="flex items-center -space-x-2.5">
                    <span className="size-6 rounded-full bg-[#eb5757] opacity-90" />
                    <span className="size-6 rounded-full bg-[#f2c94c] opacity-[0.85] mix-blend-screen" />
                  </div>
                </div>
              </div>
              <div className="p-3.5 grid grid-cols-4">
                <Link
                  to={all_routes.accountStatements}
                  className="group flex flex-col items-center gap-1.5 py-2.5 rounded-lg text-[11px] font-semibold transition-colors hover:bg-sunken"
                >
                  <span className="grid place-items-center size-8 rounded-full bg-sunken transition-transform group-hover:-translate-y-0.5">
                    <i className="icon-file-text text-[14px] text-primary-600" />
                  </span>
                  صورتحساب‌ها
                </Link>
                <button
                  type="button"
                  className="group flex flex-col items-center gap-1.5 py-2.5 rounded-lg text-[11px] font-semibold transition-colors hover:bg-sunken"
                  onClick={() =>
                    setFreezeRequest({ name: OPERATING_ACCOUNT.name, number: OPERATING_ACCOUNT.numberLabel })
                  }
                >
                  <span className="grid place-items-center size-8 rounded-full bg-sunken transition-transform group-hover:-translate-y-0.5">
                    <i className="icon-snowflake text-[14px] text-primary-600" />
                  </span>
                  Freeze
                </button>
                <Link
                  to={all_routes.transferCenter}
                  className="group flex flex-col items-center gap-1.5 py-2.5 rounded-lg text-[11px] font-semibold transition-colors hover:bg-sunken"
                >
                  <span className="grid place-items-center size-8 rounded-full bg-sunken transition-transform group-hover:-translate-y-0.5">
                    <i className="icon-send-to-back text-[14px] text-primary-600" />
                  </span>
                  Transfer
                </Link>
                <Link
                  to={all_routes.cardGallery}
                  className="group flex flex-col items-center gap-1.5 py-2.5 rounded-lg text-[11px] font-semibold transition-colors hover:bg-sunken"
                >
                  <span className="grid place-items-center size-8 rounded-full bg-sunken transition-transform group-hover:-translate-y-0.5">
                    <i className="icon-credit-card text-[14px] text-primary-600" />
                  </span>
                  کارت‌ها
                </Link>
              </div>
            </div>
          </div>
          {/* ============ Recent Activity ============ */}
          <div className="xl:col-span-8">
            <div className="surface-card p-5 h-full">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">
                  فعالیت‌های اخیر
                </h2>
                <Link to={all_routes.transactionsList} className="text-[11.5px] font-semibold text-primary-600">
                  مشاهده همه
                </Link>
              </div>
              <div className="space-y-2">
                {RECENT_ACTIVITY.map((txn) => (
                  <div key={txn.id} className="flex items-center justify-between p-2.5 rounded-lg bg-sunken">
                    <div className="flex items-center gap-2.5">
                      <span className={txn.iconChipClass}>
                        <i className={txn.iconClass} />
                      </span>
                      <div>
                        <p className="text-[12.5px] font-semibold">{txn.merchant}</p>
                        <p className="text-[11px] text-tertiary">
                          {txn.date} · {txn.category}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`font-semibold text-[12.5px]${txn.isCredit ? " text-success-600" : ""}`}
                    >
                      {txn.amountDisplay}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* ============ Accounts Overview ============ */}
          <div className="surface-card !p-0 overflow-hidden xl:col-span-7">
            <div className="flex items-center justify-between p-5 pb-3">
              <h2 className="font-display font-bold text-[14px]">All Accounts</h2>
              <Link to={all_routes.accountDirectory} className="text-[11.5px] font-semibold text-primary-600">
                مدیریت
              </Link>
            </div>
            <div>
              {ACCOUNTS_OVERVIEW.map((account, index) => (
                <div
                  key={account.id}
                  className={`flex items-center gap-3 px-5 py-3${index > 0 ? " border-t border-[var(--border-subtle)]" : ""}`}
                >
                  <span className={account.iconChipClass}>
                    <i className={account.iconClass} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">{account.name}</p>
                    <p className="text-[11px] text-tertiary">{account.numberLabel}</p>
                  </div>
                  <span className={`text-[13px] font-semibold shrink-0${account.balanceColorClass ? ` ${account.balanceColorClass}` : ""}`}>
                    {account.balanceDisplay}
                  </span>
                  {accountRowMenu(account)}
                </div>
              ))}
            </div>
          </div>
          {/* ============ Spending by Category ============ */}
          <div className="surface-card p-5 xl:col-span-5">
            <h2 className="font-display font-bold text-[14px] mb-4">
              Spending by Category
            </h2>
            <div className="space-y-3">
              {SPENDING_BY_CATEGORY.map((category) => (
                <div key={category.label}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12.5px]">{category.label}</span>
                    <span className="text-[12px] font-semibold">{category.amountDisplay}</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                    <div className={category.barClassName} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 flex items-center justify-between text-[12.5px] border-top-subtle">
              <span className="text-tertiary">Total this month</span>
              <span className="font-semibold">{SPENDING_TOTAL_DISPLAY}</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* ============ Upcoming Payments (Outflow Timeline) ============ */}
          <div className="surface-card p-5 xl:col-span-7">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[14px]">
                Upcoming Payments
              </h2>
              <span className="text-[11.5px] text-tertiary">
                Total due:{" "}
                <span className="font-semibold text-[var(--text-primary)]">
                  {UPCOMING_PAYMENTS_TOTAL_DISPLAY}
                </span>
              </span>
            </div>
            <div className="relative ps-1">
              <div className="absolute top-1 bottom-1 left-[15px] w-px u-background-border-subtle" />
              {UPCOMING_PAYMENTS.map((payment, index) => (
                <div
                  key={payment.id}
                  className={`relative flex items-start gap-3.5${index < UPCOMING_PAYMENTS.length - 1 ? " pb-4" : ""}`}
                >
                  <span className={payment.badgeClassName}>
                    <i className={payment.iconClass} />
                  </span>
                  <div className="flex-1 min-w-0 flex items-center justify-between gap-2 pt-1">
                    <div>
                      <p className="text-[12.5px] font-semibold">{payment.label}</p>
                      <p className="text-[11px] text-tertiary flex items-center gap-1.5">
                        {payment.dueLabel}
                        <span className={payment.daysBadgeClassName}>{payment.daysLabel}</span>
                      </p>
                    </div>
                    <span className="text-[12.5px] font-semibold shrink-0">{payment.amountDisplay}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* ============ Cash Flow Snapshot ============ */}
          <div className="surface-card p-5 xl:col-span-5">
            <h2 className="font-display font-bold text-[14px] mb-4">
              Cash Flow Snapshot
            </h2>
            <div className="flex items-center gap-4">
              <div className="relative shrink-0 size-20 rounded-full grid place-items-center bank-workspace-donut">
                <div className="absolute inset-2 rounded-full grid place-items-center text-center u-background-surface-card">
                  <p className="text-[15px] font-display font-bold leading-none">
                    {CASH_FLOW_SNAPSHOT.runwayMonthsLabel}
                  </p>
                  <p className="text-[9px] text-tertiary mt-0.5">months</p>
                </div>
              </div>
              <div className="flex-1 space-y-2.5">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="text-tertiary">This week's outflow</span>
                  <span className="font-semibold">{CASH_FLOW_SNAPSHOT.weeklyOutflowDisplay}</span>
                </div>
                <div className="flex items-center justify-between text-[12px]">
                  <span className="text-tertiary">Reserve Savings balance</span>
                  <span className="font-semibold">{CASH_FLOW_SNAPSHOT.reserveSavingsBalanceDisplay}</span>
                </div>
                <div className="flex items-center justify-between text-[12px]">
                  <span className="text-tertiary">Runway at current burn</span>
                  <span className="font-semibold u-color-color-success-600">
                    {CASH_FLOW_SNAPSHOT.runwayDisplay}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <FreezeModal
        open={!!freezeRequest}
        accountName={freezeRequest?.name ?? ""}
        accountNumber={freezeRequest?.number ?? ""}
        onClose={() => setFreezeRequest(null)}
        onConfirm={confirmFreeze}
      />
      <FreezeSuccessModal
        open={!!freezeSuccessName}
        accountName={freezeSuccessName ?? ""}
        onClose={() => setFreezeSuccessName(null)}
      />
      <AllAccountsModal open={allAccountsOpen} onClose={() => setAllAccountsOpen(false)} />
      <StatementsModal open={statementsOpen} onClose={() => setStatementsOpen(false)} />
    </>
  );
};

export default BankWorkspace;
