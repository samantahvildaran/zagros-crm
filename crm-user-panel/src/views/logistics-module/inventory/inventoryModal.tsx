import { useId, useState, type ChangeEvent, type ReactNode } from "react";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import {
  ADJUSTMENTS,
  available,
  formatValue,
  STATUS_BADGE,
  statusOf,
  WAREHOUSES,
  type InventoryItem,
} from "./inventoryData";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const options = (values: string[]) => values.map((value) => ({ value, label: value }));

const ModalHeader = ({ id, title, onClose }: { id: string; title: ReactNode; onClose: () => void }) => (
  <div className="flex items-center justify-between mb-4">
    <h2 id={id} className="font-display font-bold text-[15px]">
      {title}
    </h2>
    <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
      <i className="icon-x text-[16px]" />
    </button>
  </div>
);

// Keeps the last item on screen while a modal fades out.
const useShownItem = (item: InventoryItem | null) => {
  const [shown, setShown] = useState(item);
  if (item && item !== shown) setShown(item);
  return shown;
};

export type ItemFormValues = { name: string; sku: string; warehouse: string; qty: number; reorder: number };

// The name is required; Add appends the item, Edit saves it.
export const ItemFormModal = ({
  open,
  item,
  onClose,
  onSave,
}: {
  open: boolean;
  // The item being edited; null to add one.
  item: InventoryItem | null;
  onClose: () => void;
  onSave: (values: ItemFormValues) => void;
}) => {
  const id = useId();
  const [form, setForm] = useState({ name: "", sku: "", qty: "0", reorder: "0" });
  const [warehouse, setWarehouse] = useState(WAREHOUSES[0]);
  const [showError, setShowError] = useState(false);
  const [editing, setEditing] = useState(false);

  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setEditing(!!item);
      setForm(
        item
          ? { name: item.name, sku: item.sku, qty: String(item.qty), reorder: String(item.reorder) }
          : { name: "", sku: "", qty: "0", reorder: "0" },
      );
      setWarehouse(item?.warehouse ?? WAREHOUSES[0]);
      setShowError(false);
    }
  }

  const set = (field: keyof typeof form) => (event: ChangeEvent<HTMLInputElement>) =>
    setForm((current) => ({ ...current, [field]: event.target.value }));

  const submit = () => {
    const name = form.name.trim();
    setShowError(!name);
    if (!name) return;
    onSave({
      name,
      sku: form.sku.trim(),
      warehouse,
      qty: Math.max(0, Number(form.qty) || 0),
      reorder: Math.max(0, Number(form.reorder) || 0),
    });
  };

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[420px] p-5">
      <ModalHeader
        id={`${id}-title`}
        title={editing ? "Edit Inventory Item" : "Add Inventory Item"}
        onClose={onClose}
      />
      <div className="space-y-3.5">
        <div>
          <label className={LABEL} htmlFor={`${id}-name`}>
            Product Name <span className="u-color-color-danger-600">*</span>
          </label>
          <input
            id={`${id}-name`}
            type="text"
            placeholder="e.g. Smart Watch Ultra"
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
            Product name is required.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={LABEL} htmlFor={`${id}-sku`}>
              SKU
            </label>
            <input
              id={`${id}-sku`}
              type="text"
              placeholder="Auto-generated"
              className="w-full field-control"
              value={form.sku}
              onChange={set("sku")}
            />
          </div>
          <div>
            <label className={LABEL} htmlFor={`${id}-warehouse`}>
              انبار
            </label>
            <Select
              inputId={`${id}-warehouse`}
              options={options(WAREHOUSES)}
              value={warehouse}
              onChange={(value) => setWarehouse(value ?? WAREHOUSES[0])}
            />
          </div>
          <div>
            <label className={LABEL} htmlFor={`${id}-qty`}>
              تعداد
            </label>
            <input
              id={`${id}-qty`}
              type="number"
              min={0}
              className="w-full field-control"
              value={form.qty}
              onChange={set("qty")}
            />
          </div>
          <div>
            <label className={LABEL} htmlFor={`${id}-reorder`}>
              Reorder Level
            </label>
            <input
              id={`${id}-reorder`}
              type="number"
              min={0}
              className="w-full field-control"
              value={form.reorder}
              onChange={set("reorder")}
            />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={submit}>
          {editing ? "Save Changes" : "Add Item"}
        </button>
      </div>
    </Modal>
  );
};

export const ItemDetailModal = ({ item: current, onClose }: { item: InventoryItem | null; onClose: () => void }) => {
  const id = useId();
  const item = useShownItem(current);
  const rows: [string, string | number][] = item
    ? [
        ["SKU", item.sku],
        ["Warehouse", item.warehouse],
        ["On Hand", item.qty],
        ["Reserved", item.reserved],
        ["Available", available(item)],
        ["Value", formatValue(item)],
      ]
    : [];
  const status = item ? statusOf(item) : null;

  return (
    <Modal open={!!current} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[420px] p-5">
      <ModalHeader id={`${id}-title`} title={item?.name ?? "Product"} onClose={onClose} />
      <div className="space-y-2.5 text-[12.5px]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between">
            <span className="u-color-text-tertiary">{label}</span>
            <span className="font-semibold">{value}</span>
          </div>
        ))}
        <div className="flex items-center justify-between">
          <span className="u-color-text-tertiary">وضعیت</span>
          <span>{status && <span className={`badge-soft ${STATUS_BADGE[status]}`}>{status}</span>}</span>
        </div>
      </div>
      <button type="button" className="btn btn-outline w-full justify-center !text-[12.5px] mt-5" onClick={onClose}>
        بستن
      </button>
    </Modal>
  );
};

export const AdjustStockModal = ({
  item: current,
  onClose,
  onApply,
}: {
  item: InventoryItem | null;
  onClose: () => void;
  onApply: (type: string, amount: number) => void;
}) => {
  const id = useId();
  const item = useShownItem(current);
  const [type, setType] = useState(ADJUSTMENTS[0]);
  const [amount, setAmount] = useState("1");
  const [note, setNote] = useState("");

  const [shownFor, setShownFor] = useState(current);
  if (current && current !== shownFor) {
    setShownFor(current);
    setType(ADJUSTMENTS[0]);
    setAmount("1");
    setNote("");
  }

  return (
    <Modal open={!!current} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[380px] p-5">
      <ModalHeader
        id={`${id}-title`}
        title={
          <>
            Adjust Stock — <span>{item?.name}</span>
          </>
        }
        onClose={onClose}
      />
      <div className="space-y-3">
        <div>
          <label className={LABEL} htmlFor={`${id}-type`}>
            Adjustment Type
          </label>
          <Select
            inputId={`${id}-type`}
            options={options(ADJUSTMENTS)}
            value={type}
            onChange={(value) => setType(value ?? ADJUSTMENTS[0])}
          />
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-qty`}>
            تعداد
          </label>
          <input
            id={`${id}-qty`}
            type="number"
            min={0}
            className="w-full field-control"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-note`}>
            Reason / Note
          </label>
          <textarea
            id={`${id}-note`}
            rows={2}
            placeholder="Optional note for the audit log…"
            className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] flex-1"
          onClick={() => onApply(type, Math.max(0, Number(amount) || 0))}
        >
          Apply Adjustment
        </button>
      </div>
    </Modal>
  );
};

export const HistoryModal = ({ item: current, onClose }: { item: InventoryItem | null; onClose: () => void }) => {
  const id = useId();
  const item = useShownItem(current);
  return (
    <Modal open={!!current} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[420px] p-5">
      <ModalHeader
        id={`${id}-title`}
        title={
          <>
            Stock History — <span>{item?.name}</span>
          </>
        }
        onClose={onClose}
      />
      <div className="timeline-rail">
        <div className="ps-7 pb-4 relative">
          <span className="timeline-dot u-background-color-success-500" />
          <p className="text-[12.5px] font-semibold">+240 units received</p>
          <p className="text-[11px] mt-0.5 u-color-text-tertiary">PO-8814 · Today, 9:12 AM</p>
        </div>
        <div className="ps-7 pb-4 relative">
          <span className="timeline-dot u-background-color-danger-500" />
          <p className="text-[12.5px] font-semibold">-56 units shipped</p>
          <p className="text-[11px] mt-0.5 u-color-text-tertiary">Order #48212 · Yesterday, 4:20 PM</p>
        </div>
        <div className="ps-7 pb-4 relative">
          <span className="timeline-dot u-background-color-info-500" />
          <p className="text-[12.5px] font-semibold">32 units transferred A → C</p>
          <p className="text-[11px] mt-0.5 u-color-text-tertiary">Jul 18, 2026</p>
        </div>
        <div className="ps-7 relative">
          <span className="timeline-dot u-background-text-tertiary" />
          <p className="text-[12.5px] font-semibold">Item added to inventory</p>
          <p className="text-[11px] mt-0.5 u-color-text-tertiary">Jun 02, 2026</p>
        </div>
      </div>
    </Modal>
  );
};
