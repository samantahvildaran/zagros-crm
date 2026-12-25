import { useId, useState } from "react";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import FilterRangeSlider from "../../../components/filter-drawer/FilterRangeSlider";
import {
  TAG_ACTIVE_BG,
  toggleButtonStyle,
  type FilterDrawerState,
} from "../../../components/filter-drawer/useFilterDrawer";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import {
  formatDelivery,
  formatPoAmount,
  itemsLabel,
  PAYMENT_BADGE,
  PO_FILTERS,
  STATUS_BADGE,
  supplierEmail,
  type PurchaseOrder,
} from "./purchaseOrdersData";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT = "filter-check size-4 rounded u-accent-color-color-primary-600";
const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";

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

// Keeps the last purchase order on screen while a modal fades out.
const useShown = (po: PurchaseOrder | null) => {
  const [shown, setShown] = useState(po);
  if (po && po !== shown) setShown(po);
  return shown;
};

export const PoDetailModal = ({ po: current, onClose }: { po: PurchaseOrder | null; onClose: () => void }) => {
  const id = useId();
  const po = useShown(current);
  const rows: [string, string][] = po
    ? [
        ["Supplier", po.supplier],
        ["Items", itemsLabel(po.items)],
        ["Amount", formatPoAmount(po.amount)],
        ["Expected Delivery", formatDelivery(po.delivery)],
      ]
    : [];

  return (
    <Modal open={!!current} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[440px] p-5">
      <ModalHeader id={`${id}-title`} title={po?.no ?? ""} onClose={onClose} />
      <div className="space-y-2.5 text-[12.5px]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between">
            <span className="u-color-text-tertiary">{label}</span>
            <span className="font-semibold">{value}</span>
          </div>
        ))}
        <div className="flex items-center justify-between">
          <span className="u-color-text-tertiary">وضعیت</span>
          <span>
            {po && (
              <span className={`badge-soft ${STATUS_BADGE[po.status].badge}`}>
                <i className={`${STATUS_BADGE[po.status].icon} text-[9px]`} />
                {po.status}
              </span>
            )}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="u-color-text-tertiary">پرداخت</span>
          <span>{po && <span className={`badge-soft ${PAYMENT_BADGE[po.payment]}`}>{po.payment}</span>}</span>
        </div>
      </div>
      <button type="button" className="btn btn-outline w-full justify-center !text-[12.5px] mt-5" onClick={onClose}>
        بستن
      </button>
    </Modal>
  );
};

const DEFAULT_MESSAGE =
  "Please find the attached purchase order for confirmation. Let us know if you have any questions.";

export const PoEmailModal = ({
  po: current,
  onClose,
  onSend,
}: {
  po: PurchaseOrder | null;
  onClose: () => void;
  onSend: (to: string) => void;
}) => {
  const id = useId();
  const po = useShown(current);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState(DEFAULT_MESSAGE);
  const [shownFor, setShownFor] = useState<PurchaseOrder | null>(null);
  if (current && current !== shownFor) {
    setShownFor(current);
    setSubject(`Purchase Order ${current.no} — ${current.supplier}`);
    setMessage(DEFAULT_MESSAGE);
  }
  const to = po ? supplierEmail(po.supplier) : "";

  return (
    <Modal open={!!current} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[420px] p-5">
      <ModalHeader id={`${id}-title`} title="Email Supplier" onClose={onClose} />
      <div className="space-y-3">
        <div>
          <label className={LABEL} htmlFor={`${id}-to`}>
            به
          </label>
          <input id={`${id}-to`} type="text" readOnly className="w-full field-control" value={to} />
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-subject`}>
            موضوع
          </label>
          <input
            id={`${id}-subject`}
            type="text"
            className="w-full field-control"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
          />
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-message`}>
            پیام
          </label>
          <textarea
            id={`${id}-message`}
            rows={3}
            className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-4">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={() => onSend(to)}>
          <i className="icon-send text-[13px]" />
          Send Email
        </button>
      </div>
    </Modal>
  );
};

export const PurchaseOrdersFilterDrawer = ({
  open,
  onClose,
  filters,
  resultCount,
}: {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}) => (
  <FilterDrawer open={open} onClose={onClose} filters={filters} resultCount={resultCount}>
    {(
      [
        ["Status", "PO Status", "icon-toggle-right"],
        ["Payment", "Payment Status", "icon-credit-card"],
      ] as const
    ).map(([group, title, icon]) => (
      <div key={group} className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className={`${icon} text-[12px]`} />
          {title}
        </p>
        <div className="grid grid-cols-2 gap-2">
          {PO_FILTERS.checks[group].options.map((option) => (
            <label key={option} className={CHECK_LABEL}>
              <input
                type="checkbox"
                className={CHECK_INPUT}
                checked={filters.isChecked(group, option)}
                onChange={() => filters.toggleCheck(group, option)}
              />
              {option}
            </label>
          ))}
        </div>
      </div>
    ))}

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-truck text-[12px]" />
        تأمین‌کننده
      </p>
      <Select
        aria-label="تأمین‌کننده"
        options={PO_FILTERS.selects.supplier.options.map((value) => ({ value, label: value }))}
        value={filters.values.selects.supplier}
        onChange={(value) => filters.setSelect("supplier", value ?? "All Suppliers")}
      />
    </div>

    <FilterRangeSlider
      label="PO Amount"
      icon="icon-dollar-sign"
      min={PO_FILTERS.ranges.amount.min}
      max={PO_FILTERS.ranges.amount.max}
      prefix="$"
      value={filters.values.ranges.amount}
      onChange={(value) => filters.setRange("amount", value)}
      fillClass="left-[0%] right-[3%] bg-[var(--color-primary-500)]"
      maxHandleClass="left-[97%] bg-[var(--color-primary-600)] [touch-action:none]"
    />

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-tag text-[12px]" />
        Delivery
      </p>
      <div className="flex flex-wrap gap-1.5">
        {PO_FILTERS.tags.options.map((tag, index) => {
          const active = filters.values.tags.includes(tag);
          return (
            <button
              key={tag}
              type="button"
              aria-pressed={active}
              className={`tag-btn${active ? " is-active" : ""} px-2.5 py-1 rounded-full text-[11px] ${index === 0 ? "font-semibold" : "font-medium"}`}
              style={toggleButtonStyle(active, TAG_ACTIVE_BG)}
              onClick={() => filters.toggleTag(tag)}
            >
              {tag}
            </button>
          );
        })}
      </div>
    </div>
  </FilterDrawer>
);
