import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";

const COST_CENTERS = [
  "Sales · EMEA",
  "Sales · NA",
  "Marketing",
  "Operations",
];

const ACTIVITY = [
  { chip: "is-success", icon: "icon-badge-check", title: "Finance confirmed budget", date: "Jul 10, 2026" },
  { chip: "is-success", icon: "icon-badge-check", title: "David Chen approved this trip", date: "Jul 9, 2026" },
  { chip: "is-info", icon: "icon-plane", title: "Flight DL 1842 booked", date: "Jul 15, 2026" },
  { chip: "is-neutral", icon: "icon-sparkle", title: "Trip created", date: "Jul 8, 2026" },
];

interface DialogProps {
  open: boolean;
  onClose: () => void;
}

export const TripActivityLogModal = ({ open, onClose }: DialogProps) => (
  <Modal
    open={open}
    onClose={onClose}
    dialogClassName="!max-w-[440px] !p-0 overflow-hidden"
  >
    <div className="flex items-center justify-between p-4 border-b u-border-color-border-subtle">
      <div>
        <h2 className="font-display font-bold text-[15px]">
          London Business Trip Activity
        </h2>
        <p className="text-[11px] mt-0.5 u-color-text-tertiary">4 events</p>
      </div>
      <button
        type="button"
        className="header-icon-btn"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div className="max-h-[420px] overflow-y-auto scroll-thin">
      {ACTIVITY.map((entry) => (
        <div
          key={entry.title}
          className="flex items-start gap-3 px-4 py-2.5 hover:bg-[var(--surface-sunken)] transition-colors"
        >
          <span className={`icon-chip ${entry.chip} size-8 shrink-0`}>
            <i className={`${entry.icon} text-[14px]`} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[12.5px] font-semibold truncate">
              {entry.title}
            </p>
          </div>
          <span className="text-[10.5px] shrink-0 u-color-text-tertiary">
            {entry.date}
          </span>
        </div>
      ))}
    </div>
  </Modal>
);

export const TripSettingsModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[440px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">Trip Settings</h2>
      <button
        type="button"
        className="header-icon-btn"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div className="space-y-4">
      <div>
        <label
          className="text-[11.5px] font-semibold block mb-1.5"
          htmlFor="tripCostCenter"
        >
          Cost Center
        </label>
        <Select
          inputId="tripCostCenter"
          options={COST_CENTERS.map((value) => ({ value, label: value }))}
          defaultValue={COST_CENTERS[0]}
        />
      </div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[12.5px] font-semibold">Auto-match receipts</p>
          <p className="text-[11px] u-color-text-tertiary">
            Match uploaded receipts to itinerary items
          </p>
        </div>
        <label className="toggle-switch">
          <input type="checkbox" defaultChecked />
          <span className="toggle-track" />
          <span className="toggle-thumb" />
        </label>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[12.5px] font-semibold">Lock itinerary</p>
          <p className="text-[11px] u-color-text-tertiary">
            Prevent further changes once trip starts
          </p>
        </div>
        <label className="toggle-switch">
          <input type="checkbox" />
          <span className="toggle-track" />
          <span className="toggle-thumb" />
        </label>
      </div>
      <div className="flex items-center justify-end gap-2 pt-1">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] order-last ms-auto"
          onClick={onClose}
        >
          انصراف
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px]"
          onClick={onClose}
        >
          ذخیره تغییرات
        </button>
      </div>
    </div>
  </Modal>
);
