import { useState } from "react";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { AMORTIZATION_SCHEDULE, PAYMENT_HISTORY } from "./loanWorkspaceData";
import { EmiCalendarModal, ExtraPaymentModal, LoanSuccessModal } from "./loanWorkspaceModal";

const LoanWorkspace = () => {
  const [emiCalendarOpen, setEmiCalendarOpen] = useState(false);
  const [extraPaymentOpen, setExtraPaymentOpen] = useState(false);
  const [loanSuccessOpen, setLoanSuccessOpen] = useState(false);

  const submitExtraPayment = () => {
    setExtraPaymentOpen(false);
    setLoanSuccessOpen(true);
  };

  return (
    <>
      <Breadcrumb title="Loan Workspace" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">Loan Workspace</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Equipment Financing Loan · Silicon Valley Bank · Loan #EQ-88214
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setEmiCalendarOpen(true)}
            >
              <i className="icon-calendar-days text-[13px]" />
              EMI Calendar
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={() => setExtraPaymentOpen(true)}
            >
              <i className="icon-plus text-[13px]" />
              Make Extra Payment
            </button>
          </div>
        </div>
        {/* ============ KPI Strip ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-5">
            <div className="p-4 lg:p-5 u-border-color-border-subtle sm:border-e lg:border-e last:border-e-0">
              <div className="flex items-center justify-between mb-2">
                <span className="icon-chip is-primary size-9">
                  <i className="icon-landmark text-[16px]" />
                </span>
              </div>
              <p className="text-[19px] font-display font-bold leading-none">$500,000</p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">Principal</p>
            </div>
            <div className="p-4 lg:p-5 u-border-color-border-subtle sm:border-e-0 lg:border-e last:border-e-0">
              <div className="flex items-center justify-between mb-2">
                <span className="icon-chip is-warning size-9">
                  <i className="icon-wallet text-[16px]" />
                </span>
                <span className="badge-soft badge-warning !text-[10px]">64%</span>
              </div>
              <p className="text-[19px] font-display font-bold leading-none u-color-color-warning-600">
                $318,400
              </p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">Outstanding</p>
            </div>
            <div className="p-4 lg:p-5 u-border-color-border-subtle sm:border-e lg:border-e last:border-e-0">
              <div className="flex items-center justify-between mb-2">
                <span className="icon-chip is-info size-9">
                  <i className="icon-percent text-[16px]" />
                </span>
              </div>
              <p className="text-[19px] font-display font-bold leading-none">6.4%</p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">Interest Rate · Fixed</p>
            </div>
            <div className="p-4 lg:p-5 u-border-color-border-subtle sm:border-e-0 lg:border-e last:border-e-0">
              <div className="flex items-center justify-between mb-2">
                <span className="icon-chip is-success size-9">
                  <i className="icon-calendar-check text-[16px]" />
                </span>
              </div>
              <p className="text-[19px] font-display font-bold leading-none">Aug 1</p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">Next EMI · $5,818.00</p>
            </div>
            <div className="p-4 lg:p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="icon-chip is-accent size-9">
                  <i className="icon-hourglass text-[16px]" />
                </span>
              </div>
              <p className="text-[19px] font-display font-bold leading-none">38 mo</p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">Remaining Term</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-7">
            <div className="flex items-center justify-between mb-3.5">
              <span className="text-[12.5px] font-semibold">Repayment Progress</span>
              <span className="text-[12.5px]">$181,600 of $500,000 repaid</span>
            </div>
            <div className="relative w-full h-2.5 rounded-full u-background-surface-sunken">
              <div className="h-full rounded-full w-[36%] bg-[var(--color-primary-500)]" />
              <span
                className="absolute top-1/2 -translate-y-1/2 size-3 rounded-full ring-2 ring-[var(--surface-card)] left-[25%] bg-[var(--color-primary-500)]"
                title="25% milestone"
              />
              <span
                className="absolute top-1/2 -translate-y-1/2 size-3 rounded-full ring-2 ring-[var(--surface-card)] left-[50%] bg-[var(--border-subtle)]"
                title="50% milestone"
              />
              <span
                className="absolute top-1/2 -translate-y-1/2 size-3 rounded-full ring-2 ring-[var(--surface-card)] left-[75%] bg-[var(--border-subtle)]"
                title="75% milestone"
              />
            </div>
            <div className="flex items-center justify-between mt-1.5 text-[9.5px] u-color-text-tertiary">
              <span>0%</span>
              <span>25%</span>
              <span>50%</span>
              <span>75%</span>
              <span>100%</span>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t u-border-color-border-subtle text-center">
              <div>
                <p className="text-[15px] font-display font-bold">36%</p>
                <p className="text-[10.5px] u-color-text-tertiary">Repaid</p>
              </div>
              <div>
                <p className="text-[15px] font-display font-bold">42</p>
                <p className="text-[10.5px] u-color-text-tertiary">Payments made</p>
              </div>
              <div>
                <p className="text-[15px] font-display font-bold">38</p>
                <p className="text-[10.5px] u-color-text-tertiary">Payments remaining</p>
              </div>
            </div>
          </div>
          <div className="surface-card p-5 xl:col-span-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[13.5px]">On-Time Payment Score</h2>
              <span className="badge-soft badge-success !text-[10px]">100%</span>
            </div>
            <div
              className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1"
              id="loanOnTimeStreak"
              title="42 of 42 payments on time"
            >
              {Array.from({ length: 40 }).map((_, index) => (
                <span key={index} className="aspect-square rounded-[3px] u-background-color-success-500" />
              ))}
            </div>
            <div className="flex items-center justify-between mt-3 text-[10px] u-color-text-tertiary">
              <span className="flex items-center gap-1">
                <span className="size-2 rounded-[2px] u-background-color-success-500" />
                On time
              </span>
              <span className="flex items-center gap-1">
                <span className="size-2 rounded-[2px] u-background-surface-sunken" />
                پیش‌رو
              </span>
            </div>
          </div>
          {/* ============ Amortization Ledger ============ */}
          <div className="surface-card p-5 xl:col-span-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[13.5px]">Amortization Schedule · Year by Year</h2>
              <span className="text-[11px] u-color-text-tertiary">$500,000 principal · 6.4% fixed</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {AMORTIZATION_SCHEDULE.map((entry) => (
                <div key={entry.id} className="rounded-xl p-4 u-background-surface-sunken">
                  <div className="flex items-center justify-between">
                    <span className="text-[12.5px] font-display font-bold">{entry.year}</span>
                    <span className="text-[12.5px] font-semibold">{entry.totalPayment}</span>
                  </div>
                  <div className="mt-3 space-y-1.5">
                    <div className="flex items-center justify-between text-[11.5px]">
                      <span className="u-color-text-tertiary">Principal</span>
                      <span className="font-semibold">{entry.principal}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11.5px]">
                      <span className="u-color-text-tertiary">Interest</span>
                      <span className="font-semibold u-color-color-warning-600">{entry.interest}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-2.5 border-t u-border-color-border-subtle text-[11.5px]">
                    <span className="u-color-text-tertiary">Balance remaining</span>
                    <span className="font-semibold">{entry.balanceRemaining}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* ============ Payment History ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="p-4 border-b flex items-center justify-between u-border-color-border-subtle">
            <h2 className="font-display font-bold text-[14px]">Payment History</h2>
            <button type="button" className="text-[11.5px] font-semibold u-color-color-primary-600">
              View all →
            </button>
          </div>
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[720px]">
              <thead>
                <tr>
                  <th scope="col">Payment #</th>
                  <th scope="col">تاریخ</th>
                  <th scope="col">Principal</th>
                  <th scope="col">Interest</th>
                  <th scope="col">مجموع</th>
                  <th scope="col">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                {PAYMENT_HISTORY.map((row) => (
                  <tr key={row.id}>
                    <td className="font-semibold">{row.paymentNumber}</td>
                    <td className="u-color-text-tertiary">{row.date}</td>
                    <td>{row.principal}</td>
                    <td>{row.interest}</td>
                    <td className="font-semibold">{row.total}</td>
                    <td>
                      <span className={row.badgeClass}>{row.statusLabel}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <EmiCalendarModal open={emiCalendarOpen} onClose={() => setEmiCalendarOpen(false)} />
      <ExtraPaymentModal
        open={extraPaymentOpen}
        onClose={() => setExtraPaymentOpen(false)}
        onSubmit={submitExtraPayment}
      />
      <LoanSuccessModal open={loanSuccessOpen} onClose={() => setLoanSuccessOpen(false)} />
    </>
  );
};

export default LoanWorkspace;
