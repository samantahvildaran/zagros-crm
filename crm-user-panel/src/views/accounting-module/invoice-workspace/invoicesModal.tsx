import AmountInput from "../../../components/amount-input/AmountInput";
import { useId, useState } from "react";
import Select from "../../../components/select/Select";
import DatePicker from "../../../components/date-picker/DatePicker";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import type { FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import Modal from "../../../components/modal/Modal";
import { INVOICE_FILTERS } from "./invoicesData";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT = "filter-check size-4 rounded u-accent-color-color-primary-600";
const AMOUNT_INPUT =
  "w-full py-2 ps-6 pe-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle";

interface InvoicesFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
  dueFrom: Date | null;
  dueTo: Date | null;
  onDueFromChange: (date: Date | null) => void;
  onDueToChange: (date: Date | null) => void;
  onApply: () => void;
  onReset: () => void;
}

export const InvoicesFilterDrawer = ({
  open,
  onClose,
  filters,
  resultCount,
  dueFrom,
  dueTo,
  onDueFromChange,
  onDueToChange,
  onApply,
  onReset,
}: InvoicesFilterDrawerProps) => {
  const [min, max] = filters.values.ranges.amount;

  return (
    <FilterDrawer
      open={open}
      onClose={onClose}
      filters={filters}
      resultCount={resultCount}
      showChips={false}
      onApply={onApply}
      onReset={onReset}
    >
      <div className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className="icon-toggle-right text-[12px]" />
          وضعیت
        </p>
        <div className="grid grid-cols-2 gap-2">
          {INVOICE_FILTERS.checks.Status.options.map((status) => (
            <label key={status} className={CHECK_LABEL}>
              <input
                type="checkbox"
                className={CHECK_INPUT}
                checked={filters.isChecked("Status", status)}
                onChange={() => filters.toggleCheck("Status", status)}
              />
              {status}
            </label>
          ))}
        </div>
      </div>

      <div className="surface-card p-3.5">
        <div className="flex items-center justify-between mb-2.5">
          <p className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
            <i className="icon-dollar-sign text-[12px]" />
            Invoice Amount
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[11.5px] u-color-text-tertiary">ریال</span>
            <AmountInput
              min={0}
              aria-label="Minimum invoice amount"
              className={AMOUNT_INPUT}
              value={min}
              onValueChange={(rawValue) => filters.setRange("amount", [Number(rawValue) || 0, max])}
            />
          </div>
          <span className="text-[12px] u-color-text-tertiary">to</span>
          <div className="relative flex-1">
            <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[11.5px] u-color-text-tertiary">ریال</span>
            <AmountInput
              min={0}
              aria-label="Maximum invoice amount"
              className={AMOUNT_INPUT}
              value={max}
              onValueChange={(rawValue) => filters.setRange("amount", [min, Number(rawValue) || 0])}
            />
          </div>
        </div>
      </div>

      <div className="surface-card p-3.5">
        <div className="flex items-center justify-between mb-2.5">
          <p className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
            <i className="icon-calendar text-[12px]" />
            Due Date
          </p>
        </div>
        <div className="flex items-center gap-2">
          <DatePicker
            aria-label="Due date from"
            value={dueFrom}
            onChange={(dates) => onDueFromChange(dates[0] ?? null)}
          />
          <span className="text-[12px] u-color-text-tertiary">to</span>
          <DatePicker
            aria-label="Due date to"
            value={dueTo}
            onChange={(dates) => onDueToChange(dates[0] ?? null)}
          />
        </div>
      </div>
    </FilterDrawer>
  );
};

interface CreditNoteModalProps {
  open: boolean;
  onClose: () => void;
  invoiceId: string;
  customer: string;
}

export const CreditNoteModal = ({ open, onClose, invoiceId, customer }: CreditNoteModalProps) => {
  const id = useId();
  const [reason, setReason] = useState("Service credit");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[560px] p-5 max-h-[85vh] overflow-y-auto scroll-thin"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
            Credit Notes
          </h2>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
            {invoiceId} · {customer}
          </p>
        </div>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
        Issue New Credit Note
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="invoicesModal_1">
            دلیل
          </label>
          <Select
            inputId="invoicesModal_1"
            options={[
              { value: "Service credit", label: "Service credit" },
              { value: "Billing error", label: "Billing error" },
              { value: "Goodwill adjustment", label: "Goodwill adjustment" },
            ]}
            value={reason}
            onChange={(value) => setReason(value ?? "")}
          />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            Credit Amount (ریال)
          </label>
          <AmountInput
            placeholder="$0.00"
            className="w-full field-control"
            value={amount}
            onValueChange={(rawValue) => setAmount(rawValue)}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            Note to Customer
          </label>
          <textarea
            rows={2}
            className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
        </div>
      </div>
      <button type="button" className="btn btn-primary !text-[12.5px] mb-5" onClick={onClose}>
        <i className="icon-receipt text-[13px]" />
        Issue Credit Note
      </button>
      <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 text-[var(--text-tertiary)] border-t border-t-[var(--border-subtle)] pt-[16px]">
        Previously Issued
      </p>
      <div className="space-y-2">
        <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
          <div>
            <p className="text-[12.5px] font-semibold">CN-0142</p>
            <p className="text-[11px] u-color-text-tertiary">Service credit · Mar 12, 2026</p>
          </div>
          <span className="font-semibold text-[12.5px] u-color-color-danger-600">-$400.00</span>
        </div>
      </div>
    </Modal>
  );
};
