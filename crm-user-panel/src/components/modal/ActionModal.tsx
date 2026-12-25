import { useId, useState } from "react";
import Modal from "./Modal";
import Select from "../select/Select";

export type ActionRequest = {
  title: string;
  message: string;
  // Icon class and its tint.
  icon?: string;
  bg?: string;
  color?: string;
  confirmLabel?: string;
  confirmBg?: string;
  // Shows the page's select (Assign category, courier, owner, stage…).
  showSelect?: boolean;
  // Runs when the user confirms, before the modal closes; gets the select's value.
  onConfirm: (selected: string) => void;
};

interface ActionModalProps {
  request: ActionRequest | null;
  onClose: () => void;
  selectOptions?: string[];
  // The dialog's width class.
  widthClassName?: string;
}


const OPTION_LABELS: Record<string, string> = {
  Electronics: "الکترونیک",
  Fashion: "پوشاک",
  "Home & Living": "خانه و زندگی",
  Beauty: "زیبایی",
  Sports: "ورزش",
};

/** Open it by passing a request; pass null to close. */
const ActionModal = ({
  request: currentRequest,
  onClose,
  selectOptions,
  widthClassName = "!max-w-[360px]",
}: ActionModalProps) => {
  const titleId = useId();
  // Keep the last copy on screen while the modal fades out.
  const [request, setRequest] = useState(currentRequest);
  const [selected, setSelected] = useState(selectOptions?.[0] ?? "");
  if (currentRequest && currentRequest !== request) {
    setRequest(currentRequest);
    setSelected(selectOptions?.[0] ?? "");
  }

  const confirm = () => {
    currentRequest?.onConfirm(selected);
    onClose();
  };

  return (
    <Modal
      open={!!currentRequest}
      onClose={onClose}
      labelledBy={titleId}
      dialogClassName={`${widthClassName} p-6 flex flex-col items-center text-center`}
    >
      <span
        className="grid place-items-center size-11 rounded-full mb-4"
        style={{
          background: request?.bg ?? "var(--color-danger-100)",
          color: request?.color ?? "var(--color-danger-700)",
        }}
      >
        <i className={`${request?.icon ?? "icon-alert-triangle"} text-[18px]`} />
      </span>
      <p id={titleId} className="font-display font-bold text-[15px] mb-1">
        {request?.title ?? "تأیید عملیات"}
      </p>
      <p className="text-[12.5px] mb-4 u-color-text-tertiary">{request?.message}</p>
      {selectOptions && (
        <Select
          aria-label="انتخاب گزینه"
          value={selected}
          onChange={(value) => setSelected(value || "")}
          options={selectOptions.map((option) => ({
            value: option,
            label: OPTION_LABELS[option] ?? option,
          }))}
          isSearchable={selectOptions.length > 8}
          className={`${request?.showSelect ? "" : "hidden "}w-full mb-4`}
        />
      )}
      <div className="flex items-center gap-2 w-full">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button
          type="button"
          className="btn !text-[12.5px] flex-1"
          style={{ background: request?.confirmBg ?? "var(--color-danger-600)", color: "#fff" }}
          onClick={confirm}
        >
          {request?.confirmLabel ?? "تأیید"}
        </button>
      </div>
    </Modal>
  );
};

export default ActionModal;
