import AmountInput from "../../../components/amount-input/AmountInput";
import { useId, useState } from "react";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const INVALID = " !border-danger-500";
const CONVERT_STAGES = ["Discovery", "Proposal Sent", "Negotiation"];

export type ConvertedDeal = { name: string; value: number; stage: string };

// The name is required.
export const ConvertLeadModal = ({
  open,
  onClose,
  onConvert,
}: {
  open: boolean;
  onClose: () => void;
  onConvert: (deal: ConvertedDeal) => void;
}) => {
  const id = useId();
  const [name, setName] = useState("Northwind Corp — Renee Foster");
  const [value, setValue] = useState("18,400");
  const [stage, setStage] = useState(CONVERT_STAGES[0]);
  const [showError, setShowError] = useState(false);

  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setName("Northwind Corp — Renee Foster");
      setValue("18,400");
      setStage(CONVERT_STAGES[0]);
      setShowError(false);
    }
  }

  const convert = () => {
    if (!name.trim()) {
      setShowError(true);
      return;
    }
    onConvert({ name: name.trim(), value: Number(value.replace(/[^\d.]/g, "")) || 0, stage });
  };

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[400px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          Convert to Deal
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-3">
        <div>
          <label className={LABEL} htmlFor={`${id}-name`}>
            Deal Name
          </label>
          <input
            id={`${id}-name`}
            type="text"
            className={`w-full field-control${showError && !name.trim() ? INVALID : ""}`}
            aria-invalid={(showError && !name.trim()) || undefined}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-value`}>
            Deal Value (ریال)
          </label>
          <div className="relative mt-1.5">
            <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">ریال</span>
            <AmountInput
              id={`${id}-value`}
              inputMode="decimal"
              className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
              value={value}
              onValueChange={(rawValue) => setValue(rawValue)}
            />
          </div>
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-stage`}>
            Pipeline Stage
          </label>
          <Select
            inputId={`${id}-stage`}
            options={CONVERT_STAGES.map((option) => ({ value: option, label: option }))}
            value={stage}
            onChange={(next) => setStage(next ?? CONVERT_STAGES[0])}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={convert}>
          <i className="icon-user-check text-[13px]" />
          Convert
        </button>
      </div>
    </Modal>
  );
};
