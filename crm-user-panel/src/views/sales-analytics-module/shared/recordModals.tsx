import { useId, useState } from "react";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";

// Lead View / Deal View: the one-select dialogs (Reassign Owner, Change Status, Change Stage).
// The select starts at `initial` each time the dialog opens.
export const SelectFieldModal = ({
  open,
  onClose,
  title,
  label,
  options,
  initial,
  confirmLabel,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  label: string;
  options: string[];
  initial: string;
  confirmLabel: string;
  onConfirm: (value: string) => void;
}) => {
  const id = useId();
  const [value, setValue] = useState(initial);
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setValue(initial);
  }

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[380px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          {title}
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <label className={LABEL} htmlFor={`${id}-select`}>
        {label}
      </label>
      <Select
        inputId={`${id}-select`}
        options={options.map((option) => ({ value: option, label: option }))}
        value={value}
        onChange={(next) => setValue(next ?? initial)}
      />
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={() => onConfirm(value)}>
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
};

// Lead View / Deal View: "Delete this lead / deal?".
export const DeleteRecordModal = ({
  open,
  onClose,
  title,
  message,
  keepLabel,
  deleteLabel,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;
  keepLabel: string;
  deleteLabel: string;
  onConfirm: () => void;
}) => {
  const titleId = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-danger">
        <i className="icon-triangle-alert text-[20px]" />
      </span>
      <p id={titleId} className="font-display font-bold text-[15px]">
        {title}
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">{message}</p>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1" onClick={onClose}>
          {keepLabel}
        </button>
        <button
          type="button"
          className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
          onClick={onConfirm}
        >
          {deleteLabel}
        </button>
      </div>
    </Modal>
  );
};
