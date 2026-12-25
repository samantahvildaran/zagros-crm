import { useState } from "react";
import SuccessModal from "../../../components/modal/SuccessModal";
import type { SuccessNotice } from "../../../components/modal/SuccessModal";
import { DisputeModal, DownloadModal } from "./payslipDetailsModal";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
const PayslipDetails = () => {
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [disputeOpen, setDisputeOpen] = useState(false);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero ============ */}
        <div className="surface-card p-5 lg:p-6 animate-rise-in">
          <div className="flex flex-wrap items-start justify-between gap-6 pb-5 border-b u-border-color-border-subtle">
            <div className="flex items-start gap-3.5">
              <Link
                to={all_routes.payrollList}
                className="header-icon-btn mt-0.5"
                aria-label="بازگشت"
              >
                <i className="icon-arrow-left text-[16px]" />
              </Link>
              <div>
                <p className="text-[10.5px] font-bold tracking-wide uppercase u-color-color-primary-600">
                  Pay Period Jul 01–31, 2026
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <h1 className="font-display font-bold text-[20px]">
                    Jordan Blake
                  </h1>
                  <span
                    id="payslipStatusBadge"
                    className="badge-soft badge-success"
                  >
                    <i className="icon-check text-[9px]" />
                    پردازش‌شده
                  </span>
                </div>
                <p className="text-[12px] mt-1 u-color-text-tertiary">
                  Payslip #PS-2026-0731 · Engineering · Emp ID EMP-1042
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-3">
                  <button
                    type="button"
                    className="btn btn-outline !text-[12px]"
                    data-print-page=""
                  >
                    <i className="icon-printer text-[12.5px]" />
                    چاپ
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary !text-[12px]"
                    onClick={() => setDownloadOpen(true)}
                  >
                    <i className="icon-download text-[12.5px]" />
                    دانلود PDF
                  </button>
                  <Link
                    to={all_routes.payslipEdit}
                    className="btn btn-outline !text-[12px]"
                  >
                    <i className="icon-edit text-[12.5px]" />
                    ویرایش
                  </Link>
                </div>
              </div>
            </div>
            <div className="text-end shrink-0">
              <p className="text-[11px] u-color-text-tertiary">خالص پرداختی</p>
              <p className="font-display font-extrabold text-[34px] leading-tight u-color-color-primary-600">
                $8,893.00
              </p>
              <p className="text-[11px] mt-1 u-color-text-tertiary">
                Disbursed Jul 31, 2026
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-5">
            <div>
              <p className="text-[11px] u-color-text-tertiary">Gross Pay</p>
              <p className="text-[15px] font-display font-bold mt-1">
                $11,833.33
              </p>
            </div>
            <div>
              <p className="text-[11px] u-color-text-tertiary">
                Total Deductions
              </p>
              <p className="text-[15px] font-display font-bold mt-1 u-color-color-danger-600">
                –$2,940.33
              </p>
            </div>
            <div>
              <p className="text-[11px] u-color-text-tertiary">Tax Withheld</p>
              <p className="text-[15px] font-display font-bold mt-1">
                $2,540.00
              </p>
            </div>
            <div>
              <p className="text-[11px] u-color-text-tertiary">YTD Net Pay</p>
              <p className="text-[15px] font-display font-bold mt-1">
                $61,251.00
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            {/* Earnings & Deductions */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)]">
                <div className="p-5">
                  <h2 className="font-display font-bold text-[13px] mb-3.5 u-color-color-success-600">
                    Earnings
                  </h2>
                  <div className="space-y-2.5 text-[12.5px]">
                    <div className="flex items-center justify-between">
                      <span className="u-color-text-tertiary">حقوق پایه</span>
                      <span className="font-semibold">$11,000.00</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="u-color-text-tertiary">
                        Overtime (6 hrs)
                      </span>
                      <span className="font-semibold">$333.33</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="u-color-text-tertiary">
                        Performance Bonus
                      </span>
                      <span className="font-semibold">$400.00</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="u-color-text-tertiary">
                        Transport Allowance
                      </span>
                      <span className="font-semibold">$100.00</span>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t font-bold u-border-color-border-subtle">
                      <span>Gross Pay</span>
                      <span>$11,833.33</span>
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h2 className="font-display font-bold text-[13px] mb-3.5 u-color-color-danger-600">
                    کسورات
                  </h2>
                  <div className="space-y-2.5 text-[12.5px]">
                    <div className="flex items-center justify-between">
                      <span className="u-color-text-tertiary">Federal Tax</span>
                      <span className="font-semibold">$1,890.00</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="u-color-text-tertiary">State Tax</span>
                      <span className="font-semibold">$650.00</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="u-color-text-tertiary">
                        Health Insurance
                      </span>
                      <span className="font-semibold">$400.00</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="u-color-text-tertiary">
                        401(k) Contribution
                      </span>
                      <span className="font-semibold">$0.33</span>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t font-bold u-border-color-border-subtle">
                      <span>Total Deductions</span>
                      <span>$2,940.33</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-5 pt-4 flex items-center justify-between u-border-top-1px-solid-border-subtle u-background-surface-sunken">
                <span className="text-[13px] font-semibold">خالص پرداختی</span>
                <span className="text-[18px] font-display font-bold u-color-color-primary-600">
                  $8,893.00
                </span>
              </div>
            </div>
            {/* Tax Withholding Details */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Tax Withholding Details
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    Filing Status
                  </p>
                  <p className="text-[13px] font-semibold mt-0.5">Single</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    Allowances
                  </p>
                  <p className="text-[13px] font-semibold mt-0.5">1</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    Federal Rate
                  </p>
                  <p className="text-[13px] font-semibold mt-0.5">16.0%</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    State Rate
                  </p>
                  <p className="text-[13px] font-semibold mt-0.5">5.5%</p>
                </div>
              </div>
              <div className="mt-4 pt-4 space-y-1.5 text-[12.5px] u-border-top-1px-solid-border-subtle">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">
                    YTD Taxable Wages
                  </span>
                  <span className="font-semibold">$82,833.33</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">
                    YTD Federal Tax Withheld
                  </span>
                  <span className="font-semibold">$13,253.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">
                    YTD State Tax Withheld
                  </span>
                  <span className="font-semibold">$4,551.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">
                    Social Security &amp; Medicare (YTD)
                  </span>
                  <span className="font-semibold">$6,336.75</span>
                </div>
              </div>
            </div>
            {/* YTD Summary */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Year-to-Date Summary
              </h2>
              <div className="space-y-3.5 text-[12.5px]">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="u-color-text-tertiary">
                      Gross Earnings
                    </span>
                    <span className="font-semibold">
                      $82,833.33 / $142,000 annual
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full u-background-surface-sunken">
                    <div className="h-full rounded-full w-[58%] bg-[var(--color-primary-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="u-color-text-tertiary">Tax Withheld</span>
                    <span className="font-semibold">$17,804.00</span>
                  </div>
                  <div className="h-1.5 rounded-full u-background-surface-sunken">
                    <div className="h-full rounded-full w-[21%] bg-[var(--color-danger-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="u-color-text-tertiary">
                      Retirement Contributions
                    </span>
                    <span className="font-semibold">$2.31</span>
                  </div>
                  <div className="h-1.5 rounded-full u-background-surface-sunken">
                    <div className="h-full rounded-full w-[4%] bg-[var(--color-warning-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="u-color-text-tertiary">
                      Net Pay Received
                    </span>
                    <span className="font-semibold">$61,251.00</span>
                  </div>
                  <div className="h-1.5 rounded-full u-background-surface-sunken">
                    <div className="h-full rounded-full w-[74%] bg-[var(--color-success-500)]" />
                  </div>
                </div>
              </div>
            </div>
            {/* Payslip History */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3 flex items-center justify-between">
                <h2 className="font-display font-bold text-[14px]">
                  Payslip History
                </h2>
                <Link
                  to={all_routes.payrollList}
                  className="text-[11px] font-semibold u-color-color-primary-600"
                >
                  مشاهده همه
                </Link>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-neutral size-9 shrink-0">
                    <i className="icon-file-text text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">
                      June 2026 · PS-2026-0630
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Paid Jun 30, 2026
                    </p>
                  </div>
                  <span className="badge-soft badge-success">پرداخت‌شده</span>
                  <p className="text-[13px] font-semibold shrink-0 w-20 text-end">
                    $8,741.50
                  </p>
                </div>
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-neutral size-9 shrink-0">
                    <i className="icon-file-text text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">
                      May 2026 · PS-2026-0531
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Paid May 31, 2026
                    </p>
                  </div>
                  <span className="badge-soft badge-success">پرداخت‌شده</span>
                  <p className="text-[13px] font-semibold shrink-0 w-20 text-end">
                    $8,655.00
                  </p>
                </div>
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-neutral size-9 shrink-0">
                    <i className="icon-file-text text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">
                      April 2026 · PS-2026-0430
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Paid Apr 30, 2026
                    </p>
                  </div>
                  <span className="badge-soft badge-success">پرداخت‌شده</span>
                  <p className="text-[13px] font-semibold shrink-0 w-20 text-end">
                    $8,655.00
                  </p>
                </div>
              </div>
            </div>
            {/* HR Notes */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">
                HR Comments
              </h2>
              <div className="space-y-3 mb-3">
                <div className="flex items-start gap-2.5">
                  <img
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Amelia Hart avatar"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">Amelia Hart</span>{" "}
                      <span className="u-color-text-tertiary">
                        · Payroll Admin · Jul 29
                      </span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Bonus approved by department lead prior to processing.
                      Overtime hours verified against timesheet TS-4471.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Add an HR comment…"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
                <button type="button" className="btn btn-primary !text-[12px]">
                  افزودن
                </button>
              </div>
            </div>
          </div>
          {/* Right rail */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13px]">Employee</h2>
                <Link
                  to={all_routes.employeeDetails}
                  className="text-[11px] font-semibold u-color-color-primary-600"
                >
                  View Profile
                </Link>
              </div>
              <div className="flex items-center gap-2.5">
                <img
                  src="assets/img/avatar/avatar-03.jpg"
                  className="size-10 rounded-full object-cover"
                  alt="Jordan Blake avatar"
                />
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">
                    Jordan Blake
                  </span>
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">
                    jordan.blake@dreamstechnologies.com
                  </span>
                </span>
              </div>
              <div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-briefcase text-[12px]" />
                  Senior Software Engineer · Engineering
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-hash text-[12px]" />
                  Employee ID EMP-1042
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-calendar text-[12px]" />
                  Joined Mar 2021 · 5.4 yrs tenure
                </p>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <Link
                  to={all_routes.email}
                  className="btn btn-outline !text-[11.5px] flex-1"
                >
                  <i className="icon-mail text-[12px]" />
                  ایمیل
                </Link>
                <Link
                  to={all_routes.chat}
                  className="btn btn-outline !text-[11.5px] flex-1"
                >
                  <i className="icon-message-square text-[12px]" />
                  پیام
                </Link>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Payment Details
              </h2>
              <div className="flex items-center gap-2.5">
                <span className="icon-chip is-neutral size-9">
                  <i className="icon-landmark text-[15px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-semibold">
                    First National Bank
                  </span>
                  <span className="block text-[11px] u-color-text-tertiary">
                    Checking ···· 4821
                  </span>
                </span>
                <span className="badge-soft badge-success ms-auto">پرداخت‌شده</span>
              </div>
              <div className="mt-3 pt-3 space-y-1.5 text-[11.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
                <div className="flex items-center justify-between">
                  <span>تاریخ پرداخت</span>
                  <span className="font-semibold u-color-text-secondary">
                    Jul 31, 2026
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>روش پرداخت</span>
                  <span className="font-semibold u-color-text-secondary">
                    واریز مستقیم
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>شناسه تراکنش</span>
                  <span className="font-mono font-semibold u-color-text-secondary">
                    txn_8k3Lp9
                  </span>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                مانده مرخصی
              </h2>
              <div className="space-y-3 text-[12.5px]">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="u-color-text-tertiary">Annual Leave</span>
                    <span className="font-semibold">14 / 20 days</span>
                  </div>
                  <div className="h-1.5 rounded-full u-background-surface-sunken">
                    <div className="h-full rounded-full w-[70%] bg-[var(--color-primary-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="u-color-text-tertiary">مرخصی استعلاجی</span>
                    <span className="font-semibold">7 / 10 days</span>
                  </div>
                  <div className="h-1.5 rounded-full u-background-surface-sunken">
                    <div className="h-full rounded-full w-[70%] bg-[var(--color-info-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="u-color-text-tertiary">
                      Unpaid Leave Taken
                    </span>
                    <span className="font-semibold">1 day</span>
                  </div>
                  <div className="h-1.5 rounded-full u-background-surface-sunken">
                    <div className="h-full rounded-full w-[10%] bg-[var(--color-warning-500)]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Payroll Run
              </h2>
              <div className="space-y-1.5 text-[12px]">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-play text-[12px]" />
                  Run ID: PR-2026-07
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-user text-[12px]" />
                  Processed by: Amelia Hart
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-users text-[12px]" />
                  142 employees in this run
                </p>
              </div>
              <button
                type="button"
                className="btn btn-outline !text-[11.5px] w-full justify-center mt-3"
                onClick={() => setDisputeOpen(true)}
              >
                <i className="icon-flag text-[12px]" />
                Raise a Dispute
              </button>
            </div>
          </div>
        </div>
      </main>
          <DownloadModal
        open={downloadOpen}
        onClose={() => setDownloadOpen(false)}
        onConfirm={() => {
          setDownloadOpen(false);
          setNotice({
            title: "Payslip downloading",
            message:
              "PS-2026-0731 is being generated and will download shortly.",
          });
        }}
      />
      <DisputeModal
        open={disputeOpen}
        onClose={() => setDisputeOpen(false)}
        onConfirm={() => {
          setDisputeOpen(false);
          setNotice({
            title: "Dispute submitted",
            message:
              "The payroll team has been notified and will review your payslip.",
          });
        }}
      />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
</>
  );
};

export default PayslipDetails;
