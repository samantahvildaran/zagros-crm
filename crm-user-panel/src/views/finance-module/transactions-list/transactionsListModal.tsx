import AmountInput from "../../../components/amount-input/AmountInput";
import { useId, useState } from "react";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import type { FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import Modal from "../../../components/modal/Modal";
import { TXN_FILTERS } from "./transactionsData";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT = "filter-check size-4 rounded u-accent-color-color-primary-600";
const AMOUNT_INPUT =
  "w-full py-2 ps-6 pe-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle";

export type TxnNotice = { title: string; message: string };

export const TxnDeleteModal = ({
  title,
  onClose,
  onConfirm,
}: {
  title: string | null;
  onClose: () => void;
  onConfirm: () => void;
}) => {
  const id = useId();
  // Keep the copy on screen while the dialog fades out.
  const [shown, setShown] = useState(title);
  if (title && title !== shown) setShown(title);

  return (
    <Modal
      open={!!title}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-danger">
        <i className="icon-triangle-alert text-[20px]" />
      </span>
      <p id={id} className="font-display font-bold text-[15px]">
        {shown}
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">This action cannot be undone.</p>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button
          type="button"
          className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
          onClick={onConfirm}
        >
          حذف
        </button>
      </div>
    </Modal>
  );
};

export const TxnSuccessModal = ({ notice, onClose }: { notice: TxnNotice | null; onClose: () => void }) => {
  const id = useId();
  const [shown, setShown] = useState(notice);
  if (notice && notice !== shown) setShown(notice);

  return (
    <Modal
      open={!!notice}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[360px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-14 rounded-full mb-3 badge-solid-success">
        <i className="icon-check text-[24px]" />
      </span>
      <p id={id} className="font-display font-bold text-[15px]">
        {shown?.title}
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">{shown?.message}</p>
      <button type="button" className="btn btn-primary w-full justify-center !text-[12.5px] mt-5" onClick={onClose}>
        باشه
      </button>
    </Modal>
  );
};

interface TransactionsFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}

export const TransactionsFilterDrawer = ({ open, onClose, filters, resultCount }: TransactionsFilterDrawerProps) => {
  const [min, max] = filters.values.ranges.amount;

  return (
    <FilterDrawer open={open} onClose={onClose} filters={filters} resultCount={resultCount} showChips={false}>
      <div className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className="icon-arrow-left-right text-[12px]" />
          نوع
        </p>
        <div className="grid grid-cols-2 gap-2">
          {TXN_FILTERS.checks.Type.options.map((type) => (
            <label key={type} className={CHECK_LABEL}>
              <input
                type="checkbox"
                className={CHECK_INPUT}
                checked={filters.isChecked("Type", type)}
                onChange={() => filters.toggleCheck("Type", type)}
              />
              {type}
            </label>
          ))}
        </div>
      </div>

      <div className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className="icon-toggle-right text-[12px]" />
          وضعیت
        </p>
        <div className="grid grid-cols-2 gap-2">
          {TXN_FILTERS.checks.Status.options.map((status) => (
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
            Amount Range
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[11.5px] u-color-text-tertiary">ریال</span>
            <AmountInput
              min={0}
              aria-label="Minimum amount"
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
              aria-label="Maximum amount"
              className={AMOUNT_INPUT}
              value={max}
              onValueChange={(rawValue) => filters.setRange("amount", [min, Number(rawValue) || 0])}
            />
          </div>
        </div>
      </div>
    </FilterDrawer>
  );
};
