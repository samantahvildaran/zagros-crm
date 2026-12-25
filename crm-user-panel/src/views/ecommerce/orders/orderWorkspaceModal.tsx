import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const ShipModal = ({ open, onClose, onConfirm }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[400px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">
        Hand Off to Carrier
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
          htmlFor="orderWorkspaceModal_1"
        >
          حمل‌کننده
        </label>{" "}
        <Select
          inputId="orderWorkspaceModal_1"
          options={[
            { value: "UPS", label: "UPS" },
            { value: "FedEx", label: "FedEx" },
            { value: "USPS", label: "USPS" },
            { value: "DHL", label: "DHL" },
          ]}
          defaultValue={"UPS"}
        />
      </div>
      <div>
        <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
          Tracking Number
        </label>{" "}
        <input
          type="text"
          placeholder="e.g. 1Z999AA10123456784"
          className="w-full field-control"
        />
      </div>
      <label className="flex items-center gap-2.5 cursor-pointer">
        <input
          type="checkbox"
          className="size-4 rounded u-accent-color-color-primary-600"
          defaultChecked
        />{" "}
        <span className="text-[12.5px] font-medium">
          Notify customer by email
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
      </button>{" "}
      <button
        type="button"
        onClick={onConfirm}
        className="btn btn-primary !text-[12.5px] flex-1"
      >
        <i className="icon-truck text-[13px]" />
        Confirm Handoff
      </button>
    </div>
  </Modal>
);

export const PickPackModal = ({ open, onClose, onConfirm }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[380px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">Update Pick & Pack</h2>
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
      <label className="flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
        <input
          type="checkbox"
          className="size-4 rounded u-accent-color-color-primary-600"
          defaultChecked
        />{" "}
        <span className="text-[12.5px] font-medium">
          Wireless Noise-Cancelling Headphones × 2
        </span>
      </label>{" "}
      <label className="flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
        <input
          type="checkbox"
          className="size-4 rounded u-accent-color-color-primary-600"
        />{" "}
        <span className="text-[12.5px] font-medium">Leather Backpack × 1</span>
      </label>
    </div>
    <div className="flex items-center gap-2 w-full mt-5">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
        onClick={onClose}
      >
        انصراف
      </button>{" "}
      <button
        type="button"
        onClick={onConfirm}
        className="btn btn-primary !text-[12.5px] flex-1"
      >
        <i className="icon-check text-[13px]" />
        Save Progress
      </button>
    </div>
  </Modal>
);

export const AddItemModal = ({ open, onClose, onConfirm }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[400px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">Add Line Item</h2>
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
        <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
          Product / SKU
        </label>{" "}
        <input
          type="text"
          placeholder="Search products…"
          className="w-full field-control"
        />
      </div>
      <div>
        <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
          تعداد
        </label>{" "}
        <input
          type="number"
          min="1"
          className="w-full field-control"
          defaultValue="1"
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
      </button>{" "}
      <button
        type="button"
        onClick={onConfirm}
        className="btn btn-primary !text-[12.5px] flex-1"
      >
        <i className="icon-plus text-[13px]" />
        افزودن مورد
      </button>
    </div>
  </Modal>
);
