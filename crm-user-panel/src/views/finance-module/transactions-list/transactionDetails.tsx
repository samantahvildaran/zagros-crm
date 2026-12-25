import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Modal from "../../../components/modal/Modal";
import SuccessModal, {
  type SuccessNotice,
} from "../../../components/modal/SuccessModal";
import { all_routes } from "../../../routes/all_routes";

type Status = "completed" | "disputed" | "voided";

const STATUS_BADGE: Record<
  Status,
  { className: string; icon: string; label: string }
> = {
  completed: {
    className: "badge-soft badge-success",
    icon: "icon-check",
    label: "Completed",
  },
  disputed: {
    className: "badge-soft badge-warning !bg-white/15 !text-white",
    icon: "icon-flag",
    label: "Disputed",
  },
  voided: {
    className: "badge-soft badge-danger !bg-white/15 !text-white",
    icon: "icon-x",
    label: "Voided",
  },
};

const ACTIVITY_LOG = [
  {
    chip: "is-success",
    icon: "icon-badge-check",
    title: "Payment settled with bank",
    time: "Jul 20, 10:26 AM",
  },
  {
    chip: "is-info",
    icon: "icon-shield-check",
    title: "Fraud screening cleared · risk score 12",
    time: "Jul 20, 10:24 AM",
  },
  {
    chip: "is-success",
    icon: "icon-badge-check",
    title: "Marco Diaz approved this transaction",
    time: "Jul 19, 4:10 PM",
  },
  {
    chip: "is-neutral",
    icon: "icon-sparkle",
    title: "Transaction created",
    time: "Jul 19, 2:30 PM",
  },
];

const TransactionDetails = () => {
  const [status, setStatus] = useState<Status>("completed");
  const [activityOpen, setActivityOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [refundOpen, setRefundOpen] = useState(false);
  const [disputeOpen, setDisputeOpen] = useState(false);
  const [voidOpen, setVoidOpen] = useState(false);
  const [successNotice, setSuccessNotice] = useState<SuccessNotice | null>(
    null,
  );
  const badge = STATUS_BADGE[status];

  const issueRefund = () => {
    setRefundOpen(false);
    setSuccessNotice({
      title: "Refund issued",
      message: "$48,200.00 has been refunded to Nova Components Ltd.",
    });
  };

  const flagDisputed = () => {
    setDisputeOpen(false);
    setStatus("disputed");
    setSuccessNotice({
      title: "Transaction flagged",
      message: "TXN-88231 has been routed to the risk team for review.",
    });
  };

  const voidTxn = () => {
    setVoidOpen(false);
    setStatus("voided");
    setSuccessNotice({
      title: "Transaction voided",
      message: "TXN-88231 has been voided and funds reversed.",
    });
  };

  return (
    <>
      <Breadcrumb title="Transaction Details" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto]">
            <div className="p-5 lg:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <Link
                    to={all_routes.transactionsList}
                    className="header-icon-btn"
                    aria-label="بازگشت"
                  >
                    <i className="icon-arrow-left text-[16px]" />
                  </Link>
                  <span className="icon-chip is-primary size-12 shrink-0">
                    <i className="icon-arrow-up-from-line text-[20px]" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h1 className="font-display font-bold text-[20px]">
                        TXN-88231
                      </h1>
                      <span className={badge.className}>
                        <i className={`${badge.icon} text-[9px]`} />
                        {badge.label}
                      </span>
                      <span className="badge-soft badge-info">
                        <i className="icon-shield-check text-[9px]" />
                        Risk: Low
                      </span>
                    </div>
                    <p className="text-[12.5px] mt-1 u-color-text-tertiary">
                      Payment to Nova Components Ltd · Jul 20, 2026, 10:24 AM ·
                      Wire Transfer
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    className="btn btn-outline !text-[12.5px]"
                    onClick={() => setActivityOpen(true)}
                  >
                    <i className="icon-history text-[13px]" />
                    گزارش فعالیت
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline !text-[12.5px]"
                    onClick={() => setSettingsOpen(true)}
                  >
                    <i className="icon-settings-2 text-[13px]" />
                    تنظیمات
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline !text-[12.5px]"
                    onClick={() => window.print()}
                  >
                    <i className="icon-printer text-[13px]" />
                    چاپ
                  </button>
                  <div className="hs-dropdown [--placement:bottom-end] relative">
                    <button
                      type="button"
                      className="hs-dropdown-toggle btn btn-primary !text-[12.5px]"
                      aria-haspopup="menu"
                      aria-expanded="false"
                    >
                      عملیات
                      <i className="icon-chevron-down text-[9px] opacity-70" />
                    </button>
                    <div
                      className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-2 w-56 surface-card p-1.5 z-50"
                      role="menu"
                      aria-orientation="vertical"
                    >
                      <Link
                        to={all_routes.transactionEdit}
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                      >
                        <i className="icon-edit text-[14px] u-color-color-primary-600" />
                        Edit Transaction
                      </Link>
                      <button
                        type="button"
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                        onClick={() => setRefundOpen(true)}
                      >
                        <i className="icon-rotate-ccw text-[14px] u-color-color-primary-600" />
                        ثبت بازپرداخت
                      </button>
                      <button
                        type="button"
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                        onClick={() => setDisputeOpen(true)}
                      >
                        <i className="icon-flag text-[14px] u-color-color-primary-600" />
                        Flag as Disputed
                      </button>
                      <div className="my-1 h-px u-background-border-subtle" />
                      <button
                        type="button"
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                        onClick={() => setVoidOpen(true)}
                      >
                        <i className="icon-ban text-[14px]" />
                        Void Transaction
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 pt-4 border-t u-border-color-border-subtle text-[12px]">
                <span className="flex items-center gap-1.5">
                  <i className="icon-percent text-[12px] u-color-text-tertiary" />
                  Fee <span className="font-semibold">$120.50</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <i className="icon-check-check text-[12px] u-color-text-tertiary" />
                  Net settled{" "}
                  <span className="font-semibold u-color-color-primary-600">
                    $48,079.50
                  </span>
                </span>
                <span className="flex items-center gap-1.5">
                  <i className="icon-clock text-[12px] u-color-text-tertiary" />
                  Settlement <span className="font-semibold">T+1 day</span>
                </span>
              </div>
            </div>
            <div className="p-5 lg:p-6 flex flex-col justify-center items-center text-center lg:w-56 u-background-linear-gradient-135deg-color-primary-700-color-pr">
              <p className="text-[10.5px] font-semibold uppercase tracking-wide u-color-rgb-255-255-255-0-72">
                مبلغ
              </p>
              <p className="font-display font-bold text-[28px] mt-1 u-color-fff">
                $48,200
              </p>
              <div className="flex items-center gap-1.5 mt-2 text-[11px] font-semibold px-2 py-1 rounded-full bg-white/15 u-color-fff">
                <i className="icon-shield-check text-[11px]" />
                Risk Score 12/100
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Transaction Details
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <p className="text-[11px] u-color-text-tertiary">مبلغ</p>
                  <p className="text-[14px] font-semibold mt-0.5">$48,200.00</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">نوع</p>
                  <p className="text-[14px] font-semibold mt-0.5">بدهکار</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">حساب کاربری</p>
                  <p className="text-[14px] font-semibold mt-0.5">
                    Operating Account
                  </p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">روش</p>
                  <p className="text-[14px] font-semibold mt-0.5">
                    Wire Transfer
                  </p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">مرجع</p>
                  <p className="text-[14px] font-semibold mt-0.5">PO-8821</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    Processed By
                  </p>
                  <p className="text-[14px] font-semibold mt-0.5">Marco Diaz</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">ارز</p>
                  <p className="text-[14px] font-semibold mt-0.5">ریال</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    Exchange Rate
                  </p>
                  <p className="text-[14px] font-semibold mt-0.5">1.00</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Batch ID</p>
                  <p className="text-[14px] font-semibold mt-0.5 font-mono">
                    BAT-4102
                  </p>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Payment Gateway
              </h2>
              <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken mb-4">
                <span className="icon-chip is-neutral size-10 shrink-0">
                  <i className="icon-landmark text-[16px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold">
                    JPMorgan Chase Commercial Wire · ACH Gateway
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                    Routing: ••••0021 · Account: ••••7743
                  </p>
                </div>
                <span className="badge-soft badge-success shrink-0">
                  Authorized
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[12.5px]">
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    Gateway ID
                  </p>
                  <p className="font-semibold font-mono mt-0.5">
                    wire_3P8kNQ2L
                  </p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Auth Code</p>
                  <p className="font-semibold font-mono mt-0.5">AUTH-77291</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    SWIFT / BIC
                  </p>
                  <p className="font-semibold font-mono mt-0.5">CHASUS33</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    Response Time
                  </p>
                  <p className="font-semibold mt-0.5">340ms</p>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Fraud &amp; Risk Signals
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                <div className="p-3 rounded-lg u-background-surface-sunken text-center">
                  <p className="text-[20px] font-display font-bold u-color-color-success-600">
                    12
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                    Risk Score / 100
                  </p>
                </div>
                <div className="p-3 rounded-lg u-background-surface-sunken text-center">
                  <p className="text-[20px] font-display font-bold u-color-color-success-600">
                    Pass
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                    AVS / CVV Check
                  </p>
                </div>
                <div className="p-3 rounded-lg u-background-surface-sunken text-center">
                  <p className="text-[20px] font-display font-bold">0</p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                    Chargebacks (12mo)
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                    <i className="icon-map-pin text-[13px] u-color-text-tertiary" />
                    IP geolocation matches billing country
                  </span>
                  <span className="badge-soft badge-success !text-[10.5px]">
                    Cleared
                  </span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                    <i className="icon-history text-[13px] u-color-text-tertiary" />
                    Payee verified · 14 prior clean settlements
                  </span>
                  <span className="badge-soft badge-success !text-[10.5px]">
                    Cleared
                  </span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                    <i className="icon-scale text-[13px] u-color-text-tertiary" />
                    Amount within approved threshold ($50,000)
                  </span>
                  <span className="badge-soft badge-success !text-[10.5px]">
                    Cleared
                  </span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                    <i className="icon-users text-[13px] u-color-text-tertiary" />
                    Dual approval requirement
                  </span>
                  <span className="badge-soft badge-warning !text-[10.5px]">
                    Reviewed
                  </span>
                </div>
              </div>
            </div>

            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-4 pb-0">
                <h2 className="font-display font-bold text-[14px]">
                  Related Purchase Order
                </h2>
              </div>
              <div className="p-4">
                <Link
                  to={all_routes.purchaseOrders}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-[var(--surface-sunken)]"
                >
                  <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                    <i className="icon-clipboard-check text-[14px] u-color-text-tertiary" />
                    PO-8821 · Nova Components Ltd
                  </span>
                  <i className="icon-arrow-right text-[13px] u-color-text-tertiary" />
                </Link>
              </div>
            </div>

            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">
                  Related Transactions · Nova Components Ltd
                </h2>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                <Link
                  to={all_routes.transactionDetails}
                  className="flex items-center gap-3 px-5 py-3 hover:bg-[var(--surface-sunken)]"
                >
                  <span className="icon-chip is-neutral size-9 shrink-0">
                    <i className="icon-arrow-up-from-line text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      TXN-88104 · Deposit · PO-8790
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Jun 30, 2026
                    </p>
                  </div>
                  <p className="text-[12.5px] font-semibold shrink-0">
                    $16,000.00
                  </p>
                  <span className="badge-soft badge-success shrink-0">
                    تکمیل‌شده
                  </span>
                </Link>
                <Link
                  to={all_routes.transactionDetails}
                  className="flex items-center gap-3 px-5 py-3 hover:bg-[var(--surface-sunken)]"
                >
                  <span className="icon-chip is-neutral size-9 shrink-0">
                    <i className="icon-arrow-up-from-line text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      TXN-87920 · Progress payment · PO-8790
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Jun 12, 2026
                    </p>
                  </div>
                  <p className="text-[12.5px] font-semibold shrink-0">
                    $22,500.00
                  </p>
                  <span className="badge-soft badge-success shrink-0">
                    تکمیل‌شده
                  </span>
                </Link>
                <Link
                  to={all_routes.transactionDetails}
                  className="flex items-center gap-3 px-5 py-3 hover:bg-[var(--surface-sunken)]"
                >
                  <span className="icon-chip is-neutral size-9 shrink-0">
                    <i className="icon-rotate-ccw text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      TXN-87811 · Refund · Overpayment adjustment
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      May 28, 2026
                    </p>
                  </div>
                  <p className="text-[12.5px] font-semibold shrink-0 u-color-color-danger-600">
                    –$1,200.00
                  </p>
                  <span className="badge-soft badge-neutral shrink-0">
                    Refunded
                  </span>
                </Link>
              </div>
            </div>

            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">
                  Refund History
                </h2>
              </div>
              <div className="overflow-x-auto scroll-thin">
                <table className="w-full text-[12.5px]">
                  <thead>
                    <tr className="u-border-top-1px-solid-border-subtle u-border-bottom-1px-solid-border-subtle">
                      <th
                        className="text-start font-semibold px-5 py-2 u-color-text-tertiary"
                        scope="col"
                      >
                        Refund ID
                      </th>
                      <th
                        className="text-start font-semibold px-5 py-2 u-color-text-tertiary"
                        scope="col"
                      >
                        تاریخ
                      </th>
                      <th
                        className="text-start font-semibold px-5 py-2 u-color-text-tertiary"
                        scope="col"
                      >
                        دلیل
                      </th>
                      <th
                        className="text-end font-semibold px-5 py-2 u-color-text-tertiary"
                        scope="col"
                      >
                        مبلغ
                      </th>
                      <th
                        className="text-end font-semibold px-5 py-2 u-color-text-tertiary"
                        scope="col"
                      >
                        وضعیت
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    <tr>
                      <td className="px-5 py-2.5 font-mono">RFD-2291</td>
                      <td className="px-5 py-2.5 u-color-text-tertiary">
                        May 28, 2026
                      </td>
                      <td className="px-5 py-2.5">Overpayment adjustment</td>
                      <td className="px-5 py-2.5 text-end font-semibold">
                        $1,200.00
                      </td>
                      <td className="px-5 py-2.5 text-end">
                        <span className="badge-soft badge-success">
                          پردازش‌شده
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td
                        className="px-5 py-2.5 text-center py-6 u-color-text-tertiary"
                        colSpan={5}
                      >
                        No further refunds on this transaction
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Timeline
              </h2>
              <div className="step-rail">
                <div className="flex items-start gap-3 pb-4">
                  <span className="icon-chip is-success size-6 shrink-0">
                    <i className="icon-check text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Payment settled
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Jul 20, 10:26 AM
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pb-4">
                  <span className="icon-chip is-info size-6 shrink-0">
                    <i className="icon-loader text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Wire submitted to bank
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Jul 20, 10:24 AM
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pb-4">
                  <span className="icon-chip is-success size-6 shrink-0">
                    <i className="icon-shield-check text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Fraud screening cleared · risk score 12
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Jul 20, 10:24 AM
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="icon-chip is-primary size-6 shrink-0">
                    <i className="icon-check text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Approved by finance
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Jul 19, 4:10 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">
                Internal Notes
              </h2>
              <div className="space-y-3 mb-3">
                <div className="flex items-start gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Marco Diaz profile photo"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">Marco Diaz</span>{" "}
                      <span className="u-color-text-tertiary">
                        · Jul 19, 4:10 PM
                      </span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Final payment for PO-8821. Confirmed with supplier via
                      email on Jul 19.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="افزودن یادداشت داخلی…"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
                <button type="button" className="btn btn-primary !text-[12px]">
                  افزودن
                </button>
              </div>
            </div>
          </div>

          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13px]">
                  Counterparty
                </h2>
                <Link
                  to={all_routes.companyView}
                  className="text-[11px] font-semibold u-color-color-primary-600"
                >
                  View Profile
                </Link>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="icon-chip is-neutral size-10 shrink-0">
                  <i className="icon-building-2 text-[16px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">
                    Nova Components Ltd
                  </span>
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">
                    billing@novacomponents.com
                  </span>
                </span>
              </div>
              <div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-phone text-[12px]" />
                  +44 20 7946 0821
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-history text-[12px]" />
                  14 prior transactions · $284,600 lifetime
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-calendar text-[12px]" />
                  Vendor since Jan 2023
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
                  to={all_routes.voiceCall}
                  className="btn btn-outline !text-[11.5px] flex-1"
                >
                  <i className="icon-phone text-[12px]" />
                  Call
                </Link>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Originating Account
              </h2>
              <p className="text-[12.5px] leading-relaxed">
                Operating Account
                <br />
                •••• 7743
                <br />
                JPMorgan Chase, New York
              </p>
              <p className="text-[11.5px] mt-2 flex items-center gap-1.5 u-color-text-tertiary">
                <i className="icon-landmark text-[11px]" />
                Wire Transfer (Domestic)
              </p>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                پیوست‌ها
              </h2>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <i className="icon-file-text text-[15px] u-color-text-tertiary" />
                  <span className="text-[12.5px] flex-1">
                    Wire_Confirmation_88231.pdf
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[12px]" />
                  </button>
                </div>
                <div className="flex items-center gap-2.5">
                  <i className="icon-file-text text-[15px] u-color-text-tertiary" />
                  <span className="text-[12.5px] flex-1">
                    Invoice_PO-8821.pdf
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[12px]" />
                  </button>
                </div>
                <div className="flex items-center gap-2.5">
                  <i className="icon-file-text text-[15px] u-color-text-tertiary" />
                  <span className="text-[12.5px] flex-1">
                    Fraud_Screening_Report.pdf
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[12px]" />
                  </button>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                پرداخت
              </h2>
              <div className="flex items-center gap-2.5">
                <span className="icon-chip is-neutral size-9">
                  <i className="icon-landmark text-[15px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-semibold">
                    Wire •••• 7743
                  </span>
                  <span className="block text-[11px] u-color-text-tertiary">
                    Charged $48,200.00 · Jul 20
                  </span>
                </span>
                <span className="badge-soft badge-success ms-auto">
                  تسویه‌شده
                </span>
              </div>
              <div className="mt-3 pt-3 flex items-center justify-between text-[11.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
                <span>شناسه تراکنش</span>
                <span className="font-mono u-color-text-secondary">
                  wire_3P8kNQ2L
                </span>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                گزارش فعالیت
              </h2>
              <div className="space-y-2.5 text-[12px]">
                <p>
                  <span className="font-semibold">Marco Diaz</span> approved
                  this transaction
                </p>
                <p className="u-color-text-tertiary">Jul 19, 4:10 PM</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Modal
        open={activityOpen}
        onClose={() => setActivityOpen(false)}
        dialogClassName="!max-w-[440px] !p-0 overflow-hidden"
      >
        <div className="flex items-center justify-between p-4 border-b u-border-color-border-subtle">
          <div>
            <h2 className="font-display font-bold text-[15px]">
              TXN-88231 Activity
            </h2>
            <p className="text-[11px] mt-0.5 u-color-text-tertiary">4 events</p>
          </div>
          <button
            type="button"
            className="header-icon-btn"
            aria-label="بستن"
            onClick={() => setActivityOpen(false)}
          >
            <i className="icon-x text-[16px]" />
          </button>
        </div>
        <div className="max-h-[420px] overflow-y-auto scroll-thin">
          {ACTIVITY_LOG.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 px-4 py-2.5 hover:bg-[var(--surface-sunken)] transition-colors"
            >
              <span className={`icon-chip ${item.chip} size-8 shrink-0`}>
                <i className={`${item.icon} text-[14px]`} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] font-semibold truncate">
                  {item.title}
                </p>
              </div>
              <span className="text-[10.5px] shrink-0 u-color-text-tertiary">
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </Modal>

      <Modal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        dialogClassName="!max-w-[440px] p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-[15px]">
            Transaction Settings
          </h2>
          <button
            type="button"
            className="header-icon-btn"
            aria-label="بستن"
            onClick={() => setSettingsOpen(false)}
          >
            <i className="icon-x text-[16px]" />
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-[11.5px] font-semibold block mb-1.5" htmlFor="transactionDetails_1">
              دسته‌بندی
            </label>
            <Select
              inputId="transactionDetails_1"
              options={[
                { value: "Supplier Payment", label: "Supplier Payment" },
                { value: "Payroll", label: "Payroll" },
                { value: "Refund", label: "Refund" },
                { value: "Other", label: "Other" },
              ]}
              defaultValue="Supplier Payment"
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[12.5px] font-semibold">Flag for review</p>
              <p className="text-[11px] u-color-text-tertiary">
                Require a second approver before settlement
              </p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" />
              <span className="toggle-track" />
              <span className="toggle-thumb" />
            </label>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[12.5px] font-semibold">Lock transaction</p>
              <p className="text-[11px] u-color-text-tertiary">
                Prevent further edits once settled
              </p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="toggle-track" />
              <span className="toggle-thumb" />
            </label>
          </div>
          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px] order-last ms-auto"
              onClick={() => setSettingsOpen(false)}
            >
              انصراف
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={() => setSettingsOpen(false)}
            >
              ذخیره تغییرات
            </button>
          </div>
        </div>
      </Modal>

      <Modal
        open={refundOpen}
        onClose={() => setRefundOpen(false)}
        dialogClassName="!max-w-[400px] p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-[15px]">ثبت بازپرداخت</h2>
          <button
            type="button"
            className="header-icon-btn"
            aria-label="بستن"
            onClick={() => setRefundOpen(false)}
          >
            <i className="icon-x text-[16px]" />
          </button>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
              Refund Amount (ریال)
            </label>
            <div className="relative mt-1.5">
              <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">
                ریال
              </span>
              <AmountInput
                defaultValue="48200.00"
                className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
              />
            </div>
            <p className="text-[11px] mt-1 u-color-text-tertiary">
              Maximum refundable: $48,200.00
            </p>
          </div>
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="transactionDetails_2">
              دلیل
            </label>
            <Select
              inputId="transactionDetails_2"
              options={[
                { value: "Overpayment", label: "Overpayment" },
                { value: "Duplicate payment", label: "Duplicate payment" },
                { value: "Order cancelled", label: "Order cancelled" },
                { value: "Other", label: "Other" },
              ]}
              defaultValue="Overpayment"
            />
          </div>
        </div>
        <div className="flex items-center gap-2 w-full mt-5">
          <button
            type="button"
            className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
            onClick={() => setRefundOpen(false)}
          >
            انصراف
          </button>
          <button
            type="button"
            className="btn btn-primary !text-[12.5px] flex-1"
            onClick={issueRefund}
          >
            <i className="icon-rotate-ccw text-[13px]" />
            ثبت بازپرداخت
          </button>
        </div>
      </Modal>

      <Modal
        open={disputeOpen}
        onClose={() => setDisputeOpen(false)}
        dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
      >
        <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-warning">
          <i className="icon-flag text-[20px]" />
        </span>
        <p className="font-display font-bold text-[15px]">Flag as disputed?</p>
        <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
          TXN-88231 will be marked disputed and routed to the risk team for
          review.
        </p>
        <div className="flex items-center gap-2 w-full mt-5">
          <button
            type="button"
            className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
            onClick={() => setDisputeOpen(false)}
          >
            انصراف
          </button>
          <button
            type="button"
            className="btn btn-primary !text-[12.5px] flex-1"
            onClick={flagDisputed}
          >
            Flag Disputed
          </button>
        </div>
      </Modal>

      <Modal
        open={voidOpen}
        onClose={() => setVoidOpen(false)}
        dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
      >
        <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-danger">
          <i className="icon-triangle-alert text-[20px]" />
        </span>
        <p className="font-display font-bold text-[15px]">
          Void this transaction?
        </p>
        <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
          This will void TXN-88231 for $48,200.00 to Nova Components Ltd. This
          action cannot be undone.
        </p>
        <div className="flex items-center gap-2 w-full mt-5">
          <button
            type="button"
            className="btn btn-outline !text-[12.5px] flex-1"
            onClick={() => setVoidOpen(false)}
          >
            Keep Transaction
          </button>
          <button
            type="button"
            className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
            onClick={voidTxn}
          >
            Void Transaction
          </button>
        </div>
      </Modal>

      <SuccessModal
        notice={successNotice}
        onClose={() => setSuccessNotice(null)}
      />
    </>
  );
};

export default TransactionDetails;
