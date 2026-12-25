import AmountInput from "../../../components/amount-input/AmountInput";
import { useEffect, useId, useState, type ChangeEvent } from "react";
import FlatpickrInput from "../../../components/date-picker/FlatpickrInput";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import { copyText } from "../../../utils/copyText";
import { isoDate, STAGE_NAMES, type DealStage } from "./dealsData";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const EDIT_OWNERS = ["Marco Diaz", "Priya Sharma", "Wei Chen", "Sofia Rossi"];
const options = (values: string[]) => values.map((value) => ({ value, label: value }));

const ModalHeader = ({ id, title, onClose }: { id: string; title: string; onClose: () => void }) => (
  <div className="flex items-center justify-between mb-4">
    <h2 id={id} className="font-display font-bold text-[15px]">
      {title}
    </h2>
    <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
      <i className="icon-x text-[16px]" />
    </button>
  </div>
);

export type DealDetails = {
  name: string;
  value: number;
  stage: DealStage;
  probability: number;
  close: string | null;
  owner: string;
};

export const EditDealViewModal = ({
  open,
  deal,
  onClose,
  onSave,
}: {
  open: boolean;
  deal: DealDetails;
  onClose: () => void;
  onSave: (deal: DealDetails) => void;
}) => {
  const id = useId();
  const [form, setForm] = useState({ name: "", value: "", probability: "" });
  const [stage, setStage] = useState<DealStage>(deal.stage);
  const [close, setClose] = useState(deal.close);
  const [owner, setOwner] = useState(deal.owner);
  const [showError, setShowError] = useState(false);

  const [wasOpen, setWasOpen] = useState(false);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setForm({ name: deal.name, value: String(deal.value), probability: String(deal.probability) });
      setStage(deal.stage);
      setClose(deal.close);
      setOwner(deal.owner);
      setShowError(false);
    }
  }

  const set = (field: "name" | "value" | "probability") => (event: ChangeEvent<HTMLInputElement>) =>
    setForm((current) => ({ ...current, [field]: event.target.value }));

  const save = () => {
    const name = form.name.trim();
    setShowError(!name);
    if (!name) return;
    onSave({
      name,
      value: Math.max(0, Number(form.value) || 0),
      stage,
      probability: Math.min(100, Math.max(0, Number(form.probability) || 0)),
      close,
      owner,
    });
  };

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[400px] p-5">
      <ModalHeader id={`${id}-title`} title="Edit Deal" onClose={onClose} />
      <div className="space-y-3.5">
        <div>
          <label className={LABEL} htmlFor={`${id}-name`}>
            Deal Name <span className="u-color-color-danger-600">*</span>
          </label>
          <input
            id={`${id}-name`}
            type="text"
            className="w-full field-control"
            aria-invalid={showError || undefined}
            aria-describedby={`${id}-name-error`}
            value={form.name}
            onChange={set("name")}
          />
          <p
            id={`${id}-name-error`}
            className={`${showError ? "" : "hidden "}text-[11px] mt-1 u-color-color-danger-600`}
          >
            Deal name is required.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={LABEL} htmlFor={`${id}-value`}>
              Value (ریال)
            </label>
            <AmountInput
              id={`${id}-value`}
              min={0}
              className="w-full field-control"
              value={form.value}
              onValueChange={(rawValue) => setForm((current) => ({ ...current, value: rawValue }))}
            />
          </div>
          <div>
            <label className={LABEL} htmlFor={`${id}-stage`}>
              Stage
            </label>
            <Select
              inputId={`${id}-stage`}
              options={options(STAGE_NAMES)}
              value={stage}
              onChange={(next) => setStage((next as DealStage) ?? stage)}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={LABEL} htmlFor={`${id}-probability`}>
              Probability (%)
            </label>
            <input
              id={`${id}-probability`}
              type="number"
              min={0}
              max={100}
              className="w-full field-control"
              value={form.probability}
              onChange={set("probability")}
            />
          </div>
          <div>
            <label className={LABEL} htmlFor={`${id}-close`}>
              Expected Close
            </label>
            <FlatpickrInput
              id={`${id}-close`}
              className="w-full field-control"
              options={{ dateFormat: "M d, Y" }}
              value={close}
              valueFormat="Y-m-d"
              onChange={([date]) => setClose(date ? isoDate(date) : null)}
            />
          </div>
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-owner`}>
            مالک
          </label>
          <Select
            inputId={`${id}-owner`}
            options={options(EDIT_OWNERS.includes(deal.owner) ? EDIT_OWNERS : [...EDIT_OWNERS, deal.owner])}
            value={owner}
            onChange={(next) => setOwner(next ?? owner)}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={save}>
          ذخیره تغییرات
        </button>
      </div>
    </Modal>
  );
};

export const ShareDealModal = ({ open, onClose, link }: { open: boolean; onClose: () => void; link: string }) => {
  const id = useId();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[380px] p-5">
      <ModalHeader id={`${id}-title`} title="اشتراک‌گذاری معامله" onClose={onClose} />
      <label className={LABEL} htmlFor={`${id}-link`}>
        پیوند
      </label>
      <div className="flex items-center gap-2">
        <input id={`${id}-link`} type="text" readOnly value={link} className="w-full field-control !text-[12px]" />
        <button
          type="button"
          className="btn btn-outline !text-[12px] shrink-0"
          onClick={async () => {
            if (await copyText(link)) setCopied(true);
          }}
        >
          <i className={`${copied ? "icon-check" : "icon-copy"} text-[12px]`} />
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </Modal>
  );
};
