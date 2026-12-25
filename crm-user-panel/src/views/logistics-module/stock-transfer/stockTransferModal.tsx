import { useId, useState } from "react";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const FROM = ["Warehouse A", "Warehouse B", "Warehouse C", "Warehouse D"];
const TO = ["Warehouse B", "Warehouse A", "Warehouse C", "Warehouse D"];
const options = (values: string[]) => values.map((value) => ({ value, label: value }));

export type NewTransfer = { from: string; to: string; product: string; qty: number };

export const CreateTransferModal = ({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (transfer: NewTransfer) => void;
}) => {
  const id = useId();
  const [from, setFrom] = useState(FROM[0]);
  const [to, setTo] = useState(TO[0]);
  const [product, setProduct] = useState("");
  const [qty, setQty] = useState("1");
  const [notes, setNotes] = useState("");
  const [showError, setShowError] = useState(false);

  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setFrom(FROM[0]);
      setTo(TO[0]);
      setProduct("");
      setQty("1");
      setNotes("");
      setShowError(false);
    }
  }

  const submit = () => {
    const name = product.trim();
    setShowError(!name);
    if (!name) return;
    onCreate({ from, to, product: name, qty: Math.max(1, Number(qty) || 1) });
  };

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[400px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          Create Stock Transfer
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-3.5">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={LABEL} htmlFor={`${id}-from`}>
              From Warehouse
            </label>
            <Select
              inputId={`${id}-from`}
              options={options(FROM)}
              value={from}
              onChange={(value) => setFrom(value ?? FROM[0])}
            />
          </div>
          <div>
            <label className={LABEL} htmlFor={`${id}-to`}>
              To Warehouse
            </label>
            <Select inputId={`${id}-to`} options={options(TO)} value={to} onChange={(value) => setTo(value ?? TO[0])} />
          </div>
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-product`}>
            Product / SKU <span className="u-color-color-danger-600">*</span>
          </label>
          <input
            id={`${id}-product`}
            type="text"
            placeholder="e.g. SKU-48120 — Smart Watch Ultra"
            className="w-full field-control"
            aria-invalid={showError || undefined}
            aria-describedby={`${id}-product-error`}
            value={product}
            onChange={(event) => setProduct(event.target.value)}
          />
          <p
            id={`${id}-product-error`}
            className={`${showError ? "" : "hidden "}text-[11px] mt-1 u-color-color-danger-600`}
          >
            Select a product to transfer.
          </p>
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-qty`}>
            تعداد
          </label>
          <input
            id={`${id}-qty`}
            type="number"
            min={1}
            className="w-full field-control"
            value={qty}
            onChange={(event) => setQty(event.target.value)}
          />
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-notes`}>
            یادداشت‌ها
          </label>
          <textarea
            id={`${id}-notes`}
            rows={2}
            placeholder="Optional note for this transfer…"
            className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={submit}>
          Create Transfer
        </button>
      </div>
    </Modal>
  );
};
