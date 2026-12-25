import Select from "../../../components/select/Select";
import Modal from "../../../components/modal/Modal";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const DownloadModal = ({ open, onClose, onConfirm }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[380px] p-5">
<div className="flex items-center justify-between mb-4">
  <h2 className="font-display font-bold text-[15px]">Download Payslip</h2>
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
    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="employeeslist_modal_3">
      Format
    </label>
    <Select
      inputId="employeeslist_modal_3"
      options={[
        { value: "PDF", label: "PDF" },
        { value: "CSV", label: "CSV" },
        { value: "Excel", label: "Excel" },
      ]}
      defaultValue="PDF"
    />
  </div>
  <label className="flex items-center gap-2.5 cursor-pointer">
    <input
      type="checkbox"
      defaultChecked
      className="size-4 rounded u-accent-color-color-primary-600"
    />
    <span className="text-[12.5px] font-medium">Include YTD summary</span>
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
    <i className="icon-download text-[13px]" />
    دانلود
  </button>
</div>
  </Modal>
);

export const DisputeModal = ({ open, onClose, onConfirm }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[400px] p-5">
<div className="flex items-center justify-between mb-4">
  <h2 className="font-display font-bold text-[15px]">Raise a Dispute</h2>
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
    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="employeeslist_modal_4">
      دسته‌بندی
    </label>
    <Select
      inputId="employeeslist_modal_4"
      options={[
        { value: "Incorrect Earnings", label: "Incorrect Earnings" },
        { value: "Incorrect Deductions", label: "Incorrect Deductions" },
        { value: "Missing Overtime", label: "Missing Overtime" },
        { value: "Tax Withholding Issue", label: "Tax Withholding Issue" },
        { value: "Other", label: "Other" },
      ]}
      defaultValue="Incorrect Earnings"
    />
  </div>
  <div>
    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
      جزئیات
    </label>
    <textarea
      rows={3}
      placeholder="Describe the issue…"
      className="w-full field-control resize-none"
      defaultValue=""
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
    onClick={onConfirm}
    className="btn btn-primary !text-[12.5px] flex-1"
  >
    <i className="icon-flag text-[13px]" />
    Submit Dispute
  </button>
</div>
  </Modal>
);
