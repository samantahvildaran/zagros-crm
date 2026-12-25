import Select from "../../../components/select/Select";
import Modal from "../../../components/modal/Modal";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const RetrainModal = ({ open, onClose, onConfirm }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[400px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-bold text-[15px]">
          Retrain Model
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
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="modalsettings_modal_2">
            Dataset Version
          </label>
          <Select
            inputId="modalsettings_modal_2"
            options={[
              { value: "Latest (2.4M samples)", label: "Latest (2.4M samples)" },
              { value: "Frozen snapshot · Jun 02", label: "Frozen snapshot · Jun 02" },
              { value: "Custom upload", label: "Custom upload" },
            ]}
            defaultValue="Latest (2.4M samples)"
          />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="modalsettings_modal_3">
            Compute Cluster
          </label>
          <Select
            inputId="modalsettings_modal_3"
            options={[
              { value: "8×A100 Training Cluster", label: "8×A100 Training Cluster" },
              { value: "4×A100 Training Cluster", label: "4×A100 Training Cluster" },
            ]}
            defaultValue="8×A100 Training Cluster"
          />
        </div>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            defaultChecked
            className="size-4 rounded u-accent-color-color-primary-600"
          />
          <span className="text-[12.5px] font-medium">
            Notify team when training completes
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
          onClick={onConfirm}
          className="btn btn-primary !text-[12.5px] flex-1"
        >
          <i className="icon-refresh-cw text-[13px]" />
          Start Retraining
        </button>
      </div>
  </Modal>
);

export const RollbackModal = ({ open, onClose, onConfirm }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[400px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-bold text-[15px]">
          Rollback Version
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
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="modalsettings_modal_4">
            Rollback To
          </label>
          <Select
            inputId="modalsettings_modal_4"
            options={[
              { value: "v5.2.0 · May 02, 2026", label: "v5.2.0 · May 02, 2026" },
              { value: "v5.1.4 · Mar 18, 2026", label: "v5.1.4 · Mar 18, 2026" },
            ]}
            defaultValue="v5.2.0 · May 02, 2026"
          />
        </div>
        <p className="text-[11.5px] u-color-text-tertiary">
          Traffic will be routed to the selected version immediately.
          Current version v5.2.1 will remain available for re-deployment.
        </p>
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
          onClick={onConfirm}
          className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
        >
          <i className="icon-history text-[13px]" />
          Rollback
        </button>
      </div>
  </Modal>
);
