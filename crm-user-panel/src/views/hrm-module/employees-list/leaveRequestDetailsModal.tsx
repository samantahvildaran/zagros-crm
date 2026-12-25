import { useId } from "react";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const ApproveLeaveModal = ({ open, onClose, onConfirm }: DialogProps) => {
  const id = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[400px] p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 id={id} className="font-display font-bold text-[15px]">
          Approve Leave Request
        </h2>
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
        <p className="text-[12.5px] u-color-text-secondary">
          Approve 3 days of Sick Leave for Priya Nair (Jul 21–23, 2026). Her
          balance will drop to 7 days.
        </p>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            Comment (optional)
          </label>
          <input
            type="text"
            placeholder="Add a note for the employee…"
            className="w-full field-control"
          />
        </div>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            className="size-4 rounded u-accent-color-color-primary-600"
            defaultChecked
          />
          <span className="text-[12.5px] font-medium">
            Notify employee and manager by email
          </span>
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
          <i className="icon-check text-[13px]" />
          Confirm Approval
        </button>
      </div>
    </Modal>
  );
};

export const RejectLeaveModal = ({ open, onClose, onConfirm }: DialogProps) => {
  const id = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[400px] p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 id={id} className="font-display font-bold text-[15px]">
          Reject Leave Request
        </h2>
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
            htmlFor="leaveRequestDetails_reason"
          >
            Reason for Rejection
          </label>
          <Select
            inputId="leaveRequestDetails_reason"
            options={[
              "Insufficient leave balance",
              "Missing documentation",
              "Team coverage conflict",
              "Blackout period",
              "Other",
            ].map((value) => ({ value, label: value }))}
            defaultValue="Insufficient leave balance"
          />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            Comment
          </label>
          <input
            type="text"
            placeholder="Explain the rejection to the employee…"
            className="w-full field-control"
          />
        </div>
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
          className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
          onClick={onConfirm}
        >
          Reject Request
        </button>
      </div>
    </Modal>
  );
};
