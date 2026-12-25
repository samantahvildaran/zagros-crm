import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { RECONCILIATION_PAIRS, type ReconciliationPair } from "./matchCenterData";
import { ApprovalQueueModal, AutoMatchModal } from "./matchCenterModal";

const MatchCenter = () => {
  const [autoMatchOpen, setAutoMatchOpen] = useState(false);
  const [approvalQueueOpen, setApprovalQueueOpen] = useState(false);

  const pairRow = (pair: ReconciliationPair) => (
    <>
      <div className={`flex-1 p-3 flex items-center justify-between ${pair.surfaceClass}`}>
        <div>
          <p className="text-[12.5px] font-semibold">{pair.bankLabel}</p>
          <p className="text-[11px] u-color-text-tertiary">{pair.bankDate}</p>
        </div>
        <span className="font-semibold text-[12.5px]">{pair.bankAmount}</span>
      </div>
      <div className="flex items-center justify-center px-2 shrink-0">
        <span className={pair.badgeClass}>
          {pair.showBadgeIcon && <i className="icon-check text-[11px]" />}
          {pair.badgeText}
        </span>
      </div>
      <div className={`flex-1 p-3 flex items-center justify-between ${pair.surfaceClass}`}>
        <div>
          <p className="text-[12.5px] font-semibold">{pair.ledgerLabel}</p>
          <p className="text-[11px] u-color-text-tertiary">{pair.ledgerDate}</p>
        </div>
        <span className="font-semibold text-[12.5px]">{pair.ledgerAmount}</span>
      </div>
    </>
  );

  return (
    <>
      <Breadcrumb title="Match Center" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">Match Center</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Operating Cash · July 2026 statement
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setAutoMatchOpen(true)}
            >
              <i className="icon-zap text-[13px]" />
              Auto Match
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={() => setApprovalQueueOpen(true)}
            >
              <i className="icon-check text-[13px]" />
              Approval Queue
            </button>
          </div>
        </div>
        <div className="surface-card !p-3.5 flex items-start gap-3 u-background-color-primary-50_border-1px-solid-color-primary-2">
          <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-color-primary-100_color-color-primary-600">
            <i className="icon-sparkles text-[15px]" />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold">AI Matching Assistant</p>
            <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
              7 bank transactions are paired with ledger entries below, ranked by
              confidence. 2 pairs need your review before they can post — run Auto
              Match or open the Approval Queue to clear them faster.
            </p>
          </div>
        </div>
        <div className="surface-card !p-0 overflow-hidden">
          <div className="p-4 border-b flex items-center justify-between u-border-color-border-subtle">
            <div className="flex items-center gap-2">
              <i className="icon-git-merge text-[14px] u-color-text-tertiary" />
              <h2 className="font-display font-bold text-[14px]">
                Reconciliation Pairs
              </h2>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] u-color-text-tertiary">
              <span className="inline-flex items-center gap-1">
                <i className="icon-landmark text-[12px]" />
                Bank Statement
              </span>
              <i className="icon-arrow-right-left text-[11px]" />
              <span className="inline-flex items-center gap-1">
                <i className="icon-book-open text-[12px]" />
                Ledger Entry
              </span>
            </div>
          </div>
          <div className="p-3 space-y-2.5">
            {RECONCILIATION_PAIRS.map((pair) =>
              pair.needsReview ? (
                <Link
                  key={pair.id}
                  to={all_routes.manualMatching}
                  className={`rounded-lg flex flex-col md:flex-row items-stretch overflow-hidden border-l-4 ${pair.borderColorClass} block`}
                >
                  {pairRow(pair)}
                </Link>
              ) : (
                <div
                  key={pair.id}
                  className={`rounded-lg flex flex-col md:flex-row items-stretch overflow-hidden border-l-4 ${pair.borderColorClass}`}
                >
                  {pairRow(pair)}
                </div>
              ),
            )}
          </div>
        </div>
      </main>

      <AutoMatchModal open={autoMatchOpen} onClose={() => setAutoMatchOpen(false)} />
      <ApprovalQueueModal open={approvalQueueOpen} onClose={() => setApprovalQueueOpen(false)} />
    </>
  )
}

export default MatchCenter
