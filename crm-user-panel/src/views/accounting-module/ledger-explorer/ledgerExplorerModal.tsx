import { useId } from "react";
import { Link } from "react-router-dom";
import Drawer from "../../../components/drawer/Drawer";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Modal from "../../../components/modal/Modal";
import { all_routes } from "../../../routes/all_routes";
import { AUDIT_TRAIL_ENTRIES } from "./ledgerExplorerData";

interface QuickViewDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const QuickViewDrawer = ({ open, onClose }: QuickViewDrawerProps) => {
  return (
    <Drawer open={open} onClose={onClose} aria-label="Quick View">
      <div className="p-4 flex items-center justify-between border-b u-border-color-border-subtle">
        <h2 className="font-display font-bold text-[15px]">Quick View — JE-08421</h2>
        <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
          <i className="icon-x text-[15px]" />
        </button>
      </div>
      <div className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-3 text-[12.5px]">
          <div>
            <p className="u-color-text-tertiary">حساب کاربری</p>
            <p className="font-semibold mt-0.5">4010 · Sales Revenue</p>
          </div>
          <div>
            <p className="u-color-text-tertiary">مبلغ</p>
            <p className="font-semibold mt-0.5">$48,200.00</p>
          </div>
          <div>
            <p className="u-color-text-tertiary">Posted By</p>
            <p className="font-semibold mt-0.5">Lena Novak</p>
          </div>
          <div>
            <p className="u-color-text-tertiary">تاریخ</p>
            <p className="font-semibold mt-0.5">Jul 21, 2026</p>
          </div>
        </div>
        <Link to={all_routes.ledgerEntries} className="btn btn-outline !text-[12.5px] w-full justify-center">
          Open Full Entry
        </Link>
      </div>
    </Drawer>
  );
};

interface LedgerAuditTrailModalProps {
  open: boolean;
  onClose: () => void;
}

export const LedgerAuditTrailModal = ({ open, onClose }: LedgerAuditTrailModalProps) => {
  const id = useId();

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[640px] p-5 max-h-[85vh] overflow-y-auto scroll-thin"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
            ردپای ممیزی
          </h2>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">JE-08421 · Field-level change history</p>
        </div>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-4">
        {AUDIT_TRAIL_ENTRIES.map((entry) => (
          <div key={entry.id} className="surface-card p-4">
            <div className="flex items-center gap-2.5 mb-3.5">
              <ImageWithBasePath src={entry.avatarSrc} className="size-7 rounded-full" alt={entry.avatarAlt} />
              <p className="text-[12.5px]">
                <span className="font-semibold">{entry.actor}</span> {entry.action} ·{" "}
                <span className="u-color-text-tertiary">{entry.timestamp}</span>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg p-3.5 u-background-color-danger-50_border-1px-solid-color-danger-200">
                <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-color-danger-600">
                  قبل
                </p>
                {entry.change.type === "amount" ? (
                  <p className="text-[13px] font-mono line-through u-color-color-danger-700">{entry.change.before}</p>
                ) : (
                  <span className={entry.change.beforeBadgeClass}>{entry.change.before}</span>
                )}
              </div>
              <div className="rounded-lg p-3.5 u-background-color-success-50_border-1px-solid-color-success-2">
                <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-color-success-600">
                  بعد
                </p>
                {entry.change.type === "amount" ? (
                  <p className="text-[13px] font-mono font-semibold u-color-color-success-700">{entry.change.after}</p>
                ) : (
                  <span className={entry.change.afterBadgeClass}>{entry.change.after}</span>
                )}
              </div>
            </div>
            {entry.showRestore && (
              <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5 mt-3.5">
                <i className="icon-rotate-cw text-[11px]" />
                Restore Previous Value
              </button>
            )}
          </div>
        ))}
      </div>
    </Modal>
  );
};

interface DocumentPreviewDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const DocumentPreviewDrawer = ({ open, onClose }: DocumentPreviewDrawerProps) => {
  return (
    <Drawer open={open} onClose={onClose} aria-label="Document Preview">
      <div className="p-4 flex items-center justify-between border-b u-border-color-border-subtle">
        <h3 className="font-display font-bold text-[15px]">Stripe_Payout_Jul21.pdf</h3>
        <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
          <i className="icon-x text-[15px]" />
        </button>
      </div>
      <div className="p-4 space-y-4">
        <div className="rounded-lg grid place-items-center h-48 u-background-surface-sunken">
          <i className="icon-file-text text-[32px] u-color-text-tertiary" />
        </div>
        <div className="space-y-2 text-[12.5px]">
          <div className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Uploaded by</span>
            <span className="font-semibold">Lena Novak</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Linked entry</span>
            <span className="font-semibold">JE-08421</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="u-color-text-tertiary">اندازه</span>
            <span className="font-semibold">1.1 MB</span>
          </div>
        </div>
        <Link to={all_routes.ledgerEntries} className="btn btn-outline !text-[12.5px] w-full justify-center">
          Open Linked Entry
        </Link>
      </div>
    </Drawer>
  );
};
