import { useId, useState } from "react";
import Modal from "../../../components/modal/Modal";
import { APPROVAL_QUEUE_ITEMS, type ApprovalQueueItem } from "./matchCenterData";

interface AutoMatchModalProps {
  open: boolean;
  onClose: () => void;
}

export const AutoMatchModal = ({ open, onClose }: AutoMatchModalProps) => {
  const id = useId();
  const [step, setStep] = useState<"run" | "done">("run");
  // Reset back to the run step once the modal has finished closing.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (!open) setStep("run");
  }

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[420px] p-5">
      {step === "run" ? (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
              Run Auto Match
            </h2>
            <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
              <i className="icon-x text-[16px]" />
            </button>
          </div>
          <p className="text-[12.5px] u-color-text-tertiary">
            This will attempt to automatically match unreconciled bank transactions against ledger entries using
            amount, date, and description similarity.
          </p>
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="surface-card p-3">
              <p className="text-[11px] u-color-text-tertiary">Unmatched Transactions</p>
              <p className="text-[17px] font-display font-bold mt-1">12</p>
            </div>
            <div className="surface-card p-3">
              <p className="text-[11px] u-color-text-tertiary">Needs Review</p>
              <p className="text-[17px] font-display font-bold mt-1 u-color-color-warning-600">42</p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-5">
            <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
              انصراف
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px] flex-1"
              onClick={() => setStep("done")}
            >
              <i className="icon-zap text-[13px]" />
              Run Auto Match
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center text-center py-2">
          <span className="grid place-items-center size-12 rounded-full mb-3 u-background-color-success-100_color-color-success-700">
            <i className="icon-check text-[20px]" />
          </span>
          <p className="font-display font-bold text-[15px]">Auto match complete</p>
          <p className="text-[12.5px] mt-1 u-color-text-tertiary">
            <span className="font-semibold">9 of 12</span> unmatched transactions were successfully matched. 3 still
            require manual review.
          </p>
          <button type="button" className="btn btn-primary !text-[12.5px] w-full mt-5" onClick={onClose}>
            انجام‌شده
          </button>
        </div>
      )}
    </Modal>
  );
};

interface ApprovalQueueModalProps {
  open: boolean;
  onClose: () => void;
}

export const ApprovalQueueModal = ({ open, onClose }: ApprovalQueueModalProps) => {
  const id = useId();
  const [items, setItems] = useState<ApprovalQueueItem[]>(APPROVAL_QUEUE_ITEMS);

  const removeItem = (itemId: string) => setItems((current) => current.filter((item) => item.id !== itemId));

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[480px] !p-0 overflow-hidden"
    >
      <div className="flex items-center justify-between p-4 border-b u-border-color-border-subtle">
        <div>
          <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
            Approval Queue
          </h2>
          <p className="text-[11px] mt-0.5 u-color-text-tertiary">{items.length} matches pending approval</p>
        </div>
        <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="max-h-[360px] overflow-y-auto scroll-thin p-3 space-y-2.5">
        {items.map((item) => (
          <div key={item.id} className="surface-card p-3.5">
            <div className="flex items-center justify-between">
              <p className="text-[12.5px] font-semibold">
                {item.bankLabel} <span className="font-normal u-color-text-tertiary">→ {item.ledgerRef}</span>
              </p>
              <span className={item.badgeClass}>{item.matchLabel}</span>
            </div>
            <p className="text-[11px] mt-1 u-color-text-tertiary">
              {item.amount} · {item.date}
            </p>
            <div className="flex items-center gap-2 mt-2.5">
              <button
                type="button"
                className="btn btn-outline !text-[11.5px] !py-1 flex-1"
                onClick={() => removeItem(item.id)}
              >
                رد
              </button>
              <button
                type="button"
                className="btn btn-primary !text-[11.5px] !py-1 flex-1"
                onClick={() => removeItem(item.id)}
              >
                <i className="icon-check text-[12px]" />
                تأیید
              </button>
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
};
