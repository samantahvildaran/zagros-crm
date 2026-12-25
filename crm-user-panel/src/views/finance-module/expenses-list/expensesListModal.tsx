import AmountInput from "../../../components/amount-input/AmountInput";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import type { FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import Select from "../../../components/select/Select";
import { CATEGORY_OPTIONS, EXPENSE_FILTERS } from "./expensesData";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT = "filter-check size-4 rounded u-accent-color-color-primary-600";
const AMOUNT_INPUT =
  "w-full py-2 ps-6 pe-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle";

interface ExpensesFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}

export const ExpensesFilterDrawer = ({ open, onClose, filters, resultCount }: ExpensesFilterDrawerProps) => {
  const [min, max] = filters.values.ranges.amount;

  return (
    <FilterDrawer open={open} onClose={onClose} filters={filters} resultCount={resultCount} showChips={false}>
      <div className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className="icon-toggle-right text-[12px]" />
          وضعیت
        </p>
        <div className="grid grid-cols-2 gap-2">
          {EXPENSE_FILTERS.checks.Status.options.map((status) => (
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
        <p className={SECTION_TITLE}>
          <i className="icon-shapes text-[12px]" />
          دسته‌بندی
        </p>
        <Select
          aria-label="دسته‌بندی"
          options={CATEGORY_OPTIONS}
          value={filters.values.selects.category}
          onChange={(value) => filters.setSelect("category", value ?? "All Categories")}
        />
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
