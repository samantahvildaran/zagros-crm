import { useEffect, useId, useState } from "react";
import Modal from "../../../components/modal/Modal";

// "AI Moderation": a simulated scan of 42 reviews, then the results. "Review Flagged (4)" shows the flagged
// reviews.
export const AiModerationModal = ({
  open,
  onClose,
  onReviewFlagged,
}: {
  open: boolean;
  onClose: () => void;
  onReviewFlagged: () => void;
}) => {
  const id = useId();
  const [progress, setProgress] = useState(0);
  const done = progress >= 100;
  const [finished, setFinished] = useState(false);

  // Each opening scans again from 0%.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setProgress(0);
      setFinished(false);
    }
  }

  // Random 8–30% steps every 220ms, then the results 300ms after 100%.
  useEffect(() => {
    if (!open || finished) return;
    if (done) {
      const timer = setTimeout(() => setFinished(true), 300);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => setProgress((value) => Math.min(100, value + Math.random() * 22 + 8)), 220);
    return () => clearTimeout(timer);
  }, [open, progress, done, finished]);

  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName="!max-w-[420px] p-5">
      {!finished ? (
        <div role="status">
          <div className="flex items-center justify-between mb-4">
            <h2 id={id} className="font-display font-bold text-[15px] flex items-center gap-2">
              <i className="icon-sparkles text-[15px] u-color-color-primary-600" />
              AI Moderation
            </h2>
            <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
              <i className="icon-x text-[16px]" />
            </button>
          </div>
          <p className="text-[12.5px] mb-4 u-color-text-tertiary">
            Scanning pending reviews for spam, profanity, and policy violations…
          </p>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11.5px] font-semibold u-color-text-tertiary">Analyzing reviews</span>
            <span className="text-[12px] font-semibold u-color-color-primary-600">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden u-background-surface-sunken">
            <div
              className="h-full rounded-full transition-all u-background-color-primary-600"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[11.5px] mt-2 u-color-text-tertiary">
            Checking review #{Math.max(1, Math.min(42, Math.round((progress / 100) * 42)))} of 42…
          </p>
        </div>
      ) : (
        <div className="flex flex-col items-center text-center py-2">
          <span className="grid place-items-center size-14 rounded-full mb-3 badge-solid-success u-box-shadow-0-4px-14px-2px-color-mix-in-oklab-color-success-5">
            <i className="icon-check text-[24px]" />
          </span>
          <p id={id} className="font-display font-bold text-[15px]">
            Moderation complete
          </p>
          <p className="text-[12.5px] mt-1 u-color-text-tertiary">42 reviews scanned in 3.2s</p>

          <div className="grid grid-cols-3 gap-2 w-full mt-4">
            <div className="p-2.5 rounded-lg text-center u-background-surface-sunken">
              <p className="text-[16px] font-display font-bold u-color-color-success-600">36</p>
              <p className="text-[10.5px] u-color-text-tertiary">تأییدشده</p>
            </div>
            <div className="p-2.5 rounded-lg text-center u-background-surface-sunken">
              <p className="text-[16px] font-display font-bold u-color-color-warning-600">4</p>
              <p className="text-[10.5px] u-color-text-tertiary">Flagged</p>
            </div>
            <div className="p-2.5 rounded-lg text-center u-background-surface-sunken">
              <p className="text-[16px] font-display font-bold u-color-color-danger-600">2</p>
              <p className="text-[10.5px] u-color-text-tertiary">Removed</p>
            </div>
          </div>

          <div className="w-full mt-4 space-y-1.5 text-start">
            <div className="flex items-center gap-2.5 p-2 rounded-lg u-background-surface-sunken">
              <span className="grid place-items-center size-7 rounded-md shrink-0 badge-solid-warning">
                <i className="icon-flag text-[12px]" />
              </span>
              <span className="min-w-0 flex-1 text-[11.5px] font-medium truncate">
                "Worst product ever, total scam!!!" flagged for profanity
              </span>
            </div>
            <div className="flex items-center gap-2.5 p-2 rounded-lg u-background-surface-sunken">
              <span className="grid place-items-center size-7 rounded-md shrink-0 badge-solid-danger">
                <i className="icon-trash-2 text-[12px]" />
              </span>
              <span className="min-w-0 flex-1 text-[11.5px] font-medium truncate">
                2 reviews removed · detected as promotional spam
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full mt-5">
            <button type="button" className="btn btn-outline !text-[12.5px] flex-1" onClick={onClose}>
              بستن
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={onReviewFlagged}>
              <i className="icon-flag text-[13px]" />
              Review Flagged (4)
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
};
