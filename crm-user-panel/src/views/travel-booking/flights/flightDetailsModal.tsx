import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";

const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const GATES = ["B22", "B18", "C04", "C09"];
const DELAY_REASONS = [
  "Weather",
  "Air Traffic Control",
  "Aircraft Maintenance",
  "Crew Availability",
  "Other",
];
const toOptions = (values: string[]) =>
  values.map((value) => ({ value, label: value }));

interface DialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const ChangeGateModal = ({ open, onClose, onConfirm }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[400px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">Change Gate</h2>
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
        <label className={LABEL} htmlFor="flightNewGate">
          New Gate
        </label>
        <Select
          inputId="flightNewGate"
          options={toOptions(GATES)}
          defaultValue={GATES[0]}
        />
      </div>
      <label className="flex items-center gap-2.5 cursor-pointer">
        <input
          type="checkbox"
          defaultChecked
          className="size-4 rounded accent-primary"
        />
        <span className="text-[12.5px] font-medium">
          Notify passengers by push/email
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
        <i className="icon-door-open text-[13px]" />
        Confirm Change
      </button>
    </div>
  </Modal>
);

export const ReportDelayModal = ({ open, onClose, onConfirm }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[400px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">Report Delay</h2>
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
        <label className={LABEL} htmlFor="flightDelayMinutes">
          Delay (minutes)
        </label>
        <input
          type="text"
          id="flightDelayMinutes"
          placeholder="e.g. 45"
          className="w-full field-control"
        />
      </div>
      <div>
        <label className={LABEL} htmlFor="flightDelayReason">
          دلیل
        </label>
        <Select
          inputId="flightDelayReason"
          options={toOptions(DELAY_REASONS)}
          defaultValue={DELAY_REASONS[0]}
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
        <i className="icon-triangle-alert text-[13px]" />
        Report Delay
      </button>
    </div>
  </Modal>
);
