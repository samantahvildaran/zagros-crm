import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";

const ALERT_OPTIONS = [
  "Drops below Top 5",
  "Drops below Top 10",
  "Improves into Top 3",
  "Changes by more than 3 positions",
].map((value) => ({ value, label: value }));

interface OverlayProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const RankAlertModal = ({ open, onClose, onConfirm }: OverlayProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[400px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">Set Rank Alert</h2>
      <button
        type="button"
        className="header-icon-btn"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div className="space-y-3">
      <div>
        <label
          className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
          htmlFor="rankAlertWhen"
        >
          Alert me when rank
        </label>
        <Select
          inputId="rankAlertWhen"
          options={ALERT_OPTIONS}
          defaultValue="Drops below Top 5"
        />
      </div>
      <label className="flex items-center gap-2.5 cursor-pointer">
        <input
          type="checkbox"
          defaultChecked
          className="size-4 rounded u-accent-color-color-primary-600"
        />
        <span className="text-[12.5px] font-medium">Notify via email</span>
      </label>
    </div>
    <div className="flex items-center gap-2 w-full mt-5">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
        onClick={onClose}
      >
        انصراف
      </button>
      <button
        type="button"
        className="btn btn-primary !text-[12.5px] flex-1"
        onClick={onConfirm}
      >
        <i className="icon-bell text-[13px]" />
        Save Alert
      </button>
    </div>
  </Modal>
);

export const RemoveKeywordModal = ({ open, onClose, onConfirm }: OverlayProps) => (
  <Modal
    open={open}
    onClose={onClose}
    dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
  >
    <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-danger">
      <i className="icon-triangle-alert text-[20px]" />
    </span>
    <p className="font-display font-bold text-[15px]">Remove this keyword?</p>
    <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
      This will stop rank tracking for &ldquo;admin dashboard template&rdquo; and
      remove its history. This action cannot be undone.
    </p>
    <div className="flex items-center gap-2 w-full mt-5">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] flex-1"
        onClick={onClose}
      >
        Keep Tracking
      </button>
      <button
        type="button"
        className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
        onClick={onConfirm}
      >
        حذف
      </button>
    </div>
  </Modal>
);
