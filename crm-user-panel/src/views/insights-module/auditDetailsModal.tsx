import Modal from "../../components/modal/Modal";
import Select from "../../components/select/Select";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const AssignInvestigatorModal = ({
  open,
  onClose,
  onConfirm,
}: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[400px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">
        Assign Investigator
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
          htmlFor="auditDetails_1"
        >
          Investigator
        </label>{" "}
        <Select
          inputId="auditDetails_1"
          options={[
            { value: "Amelia Hart", label: "Amelia Hart" },
            { value: "Marcus Lee", label: "Marcus Lee" },
            { value: "Priya Sharma", label: "Priya Sharma" },
            { value: "Jordan Blake", label: "Jordan Blake" },
          ]}
          defaultValue={"Amelia Hart"}
        />
      </div>
      <div>
        <label
          className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
          htmlFor="auditDetails_2"
        >
          اولویت
        </label>{" "}
        <Select
          inputId="auditDetails_2"
          options={[
            { value: "Critical", label: "Critical" },
            { value: "High", label: "High" },
            { value: "Medium", label: "Medium" },
            { value: "Low", label: "Low" },
          ]}
          defaultValue={"High"}
        />
      </div>
      <label className="flex items-center gap-2.5 cursor-pointer">
        <input
          type="checkbox"
          className="size-4 rounded u-accent-color-color-primary-600"
          defaultChecked
        />{" "}
        <span className="text-[12.5px] font-medium">
          Notify investigator by email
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
        className="btn btn-primary !text-[12.5px] flex-1"
        onClick={onConfirm}
      >
        <i className="icon-user-check text-[13px]" />
        اختصاص
      </button>
    </div>
  </Modal>
);

export const EscalateCaseModal = ({
  open,
  onClose,
  onConfirm,
}: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[400px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">Escalate Case</h2>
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
          htmlFor="auditDetails_3"
        >
          Escalate To
        </label>{" "}
        <Select
          inputId="auditDetails_3"
          options={[
            {
              value: "Security Incident Response Team",
              label: "Security Incident Response Team",
            },
            { value: "CISO Office", label: "CISO Office" },
            { value: "Legal & Compliance", label: "Legal & Compliance" },
          ]}
          defaultValue={"Security Incident Response Team"}
        />
      </div>
      <div>
        <label
          className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
          htmlFor="auditDetails_4"
        >
          دلیل
        </label>{" "}
        <textarea
          rows={3}
          placeholder="Describe why this case needs escalation…"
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
      </button>{" "}
      <button
        type="button"
        className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
        onClick={onConfirm}
      >
        <i className="icon-flag text-[13px]" />
        Escalate
      </button>
    </div>
  </Modal>
);

export const ResolveCaseModal = ({ open, onClose, onConfirm }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[400px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">Mark as Resolved</h2>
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
          Resolution
        </label>{" "}
        <Select
          inputId="auditDetails_4"
          options={[
            {
              value: "Access revoked, policy enforced",
              label: "Access revoked, policy enforced",
            },
            {
              value: "Legitimate change, approved retroactively",
              label: "Legitimate change, approved retroactively",
            },
            {
              value: "Compensating control applied",
              label: "Compensating control applied",
            },
          ]}
          defaultValue={"Access revoked, policy enforced"}
        />
      </div>
      <div>
        <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
          Resolution Summary
        </label>{" "}
        <textarea
          rows={3}
          placeholder="Summarize remediation actions taken…"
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
      </button>{" "}
      <button
        type="button"
        className="btn btn-primary !text-[12.5px] flex-1"
        onClick={onConfirm}
      >
        <i className="icon-check-circle text-[13px]" />
        Resolve Case
      </button>
    </div>
  </Modal>
);

export const FlagFalsePositiveModal = ({
  open,
  onClose,
  onConfirm,
}: DialogProps) => (
  <Modal
    open={open}
    onClose={onClose}
    dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
  >
    <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-danger">
      <i className="icon-triangle-alert text-[20px]" />
    </span>
    <p className="font-display font-bold text-[15px]">
      Flag as false positive?
    </p>
    <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
      This will close case AUD-88214 without remediation and mark the detection
      rule for review. This action cannot be undone.
    </p>
    <div className="flex items-center gap-2 w-full mt-5">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] flex-1"
        onClick={onClose}
      >
        Keep Open
      </button>{" "}
      <button
        type="button"
        className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
        onClick={onConfirm}
      >
        Flag & Close
      </button>
    </div>
  </Modal>
);
