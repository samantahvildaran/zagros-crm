import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import {
  LIVE_METRICS,
  QUICK_SEND_PAYEES,
  RECENT_TRANSFERS,
  TRANSFER_APPROVALS,
  TRANSFER_STATUS_BADGE,
  TRANSFER_TYPE_BADGE,
  type QuickSendPayee,
} from "./transferCenterData";
import {
  BulkTransferModal,
  ExternalTransferModal,
  InternalTransferModal,
  QuickSendModal,
  ScheduledTransferModal,
  TransferSuccessModal,
} from "./transferCenterModal";

type ModalKey = "internal" | "external" | "scheduled" | "bulk" | "quickSend" | "success";

const TransferCenter = () => {
  const [activeModal, setActiveModal] = useState<ModalKey | null>(null);
  const [quickSendPayee, setQuickSendPayee] = useState<QuickSendPayee | null>(null);

  const closeModal = () => setActiveModal(null);

  const openQuickSend = (payee: QuickSendPayee) => {
    setQuickSendPayee(payee);
    setActiveModal("quickSend");
  };

  const submitTransfer = () => setActiveModal("success");

  return (
    <>
      <Breadcrumb title="Transfer Center" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">Transfer Center</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Move money within and outside the organization
            </p>
          </div>
          <Link to={all_routes.transferHistory} className="btn btn-outline !text-[12.5px]">
            <i className="icon-history text-[13px]" />
            تاریخچه
          </Link>
        </div>
        {/* ============ Send Money ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="p-5 lg:p-6 border-b u-border-color-border-subtle">
            <p className="text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary">
              Move Money
            </p>
            <h2 className="font-display font-bold text-[19px] mt-1">
              Where's it going today?
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4">
            <button
              type="button"
              className="p-4 lg:p-5 border-e border-b lg:border-b-0 u-border-color-border-subtle text-start hover:bg-[var(--surface-sunken)] transition-colors"
              onClick={() => setActiveModal("internal")}
            >
              <span className="icon-chip is-primary size-9 mb-2.5">
                <i className="icon-repeat text-[15px]" />
              </span>
              <span className="block text-[13px] font-semibold">Internal</span>
              <span className="block text-[11px] mt-0.5 u-color-text-tertiary">
                Between your accounts
              </span>
            </button>
            <button
              type="button"
              className="p-4 lg:p-5 lg:border-e border-b lg:border-b-0 u-border-color-border-subtle text-start hover:bg-[var(--surface-sunken)] transition-colors"
              onClick={() => setActiveModal("external")}
            >
              <span className="icon-chip is-info size-9 mb-2.5">
                <i className="icon-send-to-back text-[15px]" />
              </span>
              <span className="block text-[13px] font-semibold">External</span>
              <span className="block text-[11px] mt-0.5 u-color-text-tertiary">
                To a saved payee
              </span>
            </button>
            <button
              type="button"
              className="p-4 lg:p-5 border-e u-border-color-border-subtle text-start hover:bg-[var(--surface-sunken)] transition-colors"
              onClick={() => setActiveModal("scheduled")}
            >
              <span className="icon-chip is-accent size-9 mb-2.5">
                <i className="icon-calendar-range text-[15px]" />
              </span>
              <span className="text-[13px] font-semibold flex items-center gap-1.5">
                Scheduled{" "}
                <span className="badge-soft badge-neutral !text-[9.5px]">4</span>
              </span>
              <span className="block text-[11px] mt-0.5 u-color-text-tertiary">
                Upcoming &amp; recurring
              </span>
            </button>
            <button
              type="button"
              className="p-4 lg:p-5 text-start hover:bg-[var(--surface-sunken)] transition-colors"
              onClick={() => setActiveModal("bulk")}
            >
              <span className="icon-chip is-warning size-9 mb-2.5">
                <i className="icon-layers text-[15px]" />
              </span>
              <span className="block text-[13px] font-semibold">Bulk CSV</span>
              <span className="block text-[11px] mt-0.5 u-color-text-tertiary">
                Batch payments
              </span>
            </button>
          </div>
          <div className="p-4 lg:p-5 border-t u-border-color-border-subtle flex flex-wrap items-center gap-2.5">
            <span className="text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary shrink-0">
              Quick send
            </span>
            {QUICK_SEND_PAYEES.map((payee) => (
              <button
                key={payee.name}
                type="button"
                className="flex items-center gap-2 pe-3 ps-1.5 py-1.5 rounded-full u-background-surface-sunken"
                onClick={() => openQuickSend(payee)}
              >
                <span className="grid place-items-center size-7 rounded-full shrink-0 text-[10.5px] font-bold badge-solid-neutral">
                  {payee.initials}
                </span>
                <span className="text-[12px] font-semibold">{payee.name}</span>
              </button>
            ))}
            <button
              type="button"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold u-color-color-primary-600 border border-dashed u-border-color-border-default"
              onClick={() => setActiveModal("external")}
            >
              <i className="icon-plus text-[11px]" />
              Add Payee
            </button>
          </div>
        </div>
        {/* ============ Live Metrics ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {LIVE_METRICS.map((metric) => (
              <div key={metric.label} className={metric.wrapClassName}>
                <p className="text-[11px] u-color-text-tertiary">{metric.label}</p>
                <p className="text-[19px] font-display font-bold mt-1">{metric.value}</p>
                <p className={`text-[10.5px] mt-1 ${metric.noteClass}`}>
                  {metric.noteIcon && <i className={`${metric.noteIcon} text-[9px]`} />} {metric.note}
                </p>
              </div>
            ))}
          </div>
        </div>
        {/* ============ Approvals Queue ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="p-4 border-b flex items-center justify-between u-border-color-border-subtle">
            <div className="flex items-center gap-2">
              <h2 className="font-display font-bold text-[14px]">
                Needs Your Approval
              </h2>
              <span className="badge-soft badge-warning !text-[10.5px]">
                3 waiting
              </span>
            </div>
            <Link
              to={all_routes.transferApproval}
              className="text-[11.5px] font-semibold u-color-color-primary-600"
            >
              View all →
            </Link>
          </div>
          <div className="divide-y divide-[var(--border-subtle)]">
            {TRANSFER_APPROVALS.map((approval) => (
              <div key={approval.id} className="flex items-center gap-3 p-4">
                <span className="grid place-items-center size-9 rounded-full shrink-0 text-[11px] font-bold badge-solid-neutral">
                  {approval.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold truncate">
                    {approval.description}
                  </p>
                  <p className="text-[11px] u-color-text-tertiary">
                    Requested by {approval.requestedBy} · {approval.date}
                  </p>
                </div>
                <span className="font-semibold text-[12.5px] shrink-0">{approval.amount}</span>
                {approval.awaitingSecondApprover ? (
                  <span className="badge-soft badge-info shrink-0">
                    Awaiting 2nd approver
                  </span>
                ) : (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      className="grid place-items-center size-8 rounded-lg u-background-color-success-100_color-color-success-700"
                      title="تأیید"
                      aria-label="Confirm"
                    >
                      <i className="icon-check text-[14px]" />
                    </button>
                    <button
                      type="button"
                      className="grid place-items-center size-8 rounded-lg u-background-color-danger-100_color-color-danger-700"
                      title="Decline"
                      aria-label="بستن"
                    >
                      <i className="icon-x text-[14px]" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        {/* ============ Recent Transfers ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="p-4 border-b flex items-center justify-between u-border-color-border-subtle">
            <h2 className="font-display font-bold text-[14px]">Recent Transfers</h2>
            <Link
              to={all_routes.transferHistory}
              className="text-[11.5px] font-semibold u-color-color-primary-600"
            >
              View all →
            </Link>
          </div>
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[720px]">
              <thead>
                <tr>
                  <th scope="col">مرجع</th>
                  <th scope="col">To / From</th>
                  <th scope="col">نوع</th>
                  <th scope="col">مبلغ</th>
                  <th scope="col">وضعیت</th>
                  <th scope="col">تاریخ</th>
                </tr>
              </thead>
              <tbody>
                {RECENT_TRANSFERS.map((transfer) => (
                  <tr key={transfer.reference}>
                    <td className="font-semibold">{transfer.reference}</td>
                    <td>{transfer.party}</td>
                    <td>
                      <span className={`badge-soft ${TRANSFER_TYPE_BADGE[transfer.type]}`}>{transfer.type}</span>
                    </td>
                    <td className={`font-semibold${transfer.amountPositive ? " u-color-color-success-600" : ""}`}>
                      {transfer.amountDisplay}
                    </td>
                    <td>
                      <span className={`badge-soft ${TRANSFER_STATUS_BADGE[transfer.status]}`}>
                        {transfer.status}
                      </span>
                    </td>
                    <td className="u-color-text-tertiary">{transfer.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <InternalTransferModal open={activeModal === "internal"} onClose={closeModal} onSubmit={submitTransfer} />
      <ExternalTransferModal open={activeModal === "external"} onClose={closeModal} onSubmit={submitTransfer} />
      <ScheduledTransferModal open={activeModal === "scheduled"} onClose={closeModal} />
      <BulkTransferModal open={activeModal === "bulk"} onClose={closeModal} onSubmit={submitTransfer} />
      <QuickSendModal
        open={activeModal === "quickSend"}
        onClose={closeModal}
        onSubmit={submitTransfer}
        payee={quickSendPayee}
      />
      <TransferSuccessModal open={activeModal === "success"} onClose={closeModal} />
    </>
  );
};

export default TransferCenter;
