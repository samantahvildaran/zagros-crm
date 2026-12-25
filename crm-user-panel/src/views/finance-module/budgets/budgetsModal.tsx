import AmountInput from "../../../components/amount-input/AmountInput";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import type { FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import Select from "../../../components/select/Select";
import { BUDGET_FILTERS, DEPARTMENT_OPTIONS } from "./budgetsData";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 text-tertiary";
const RANGE_TITLE = "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide text-tertiary";
const CHECK_LABEL = "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer bg-sunken";
const CHECK_INPUT = "filter-check size-4 rounded u-accent-color-color-primary-600";
const AMOUNT_INPUT = "w-full py-2 ps-6 pe-2 rounded-lg text-[12.5px] outline-none bg-sunken-bordered";

interface BudgetsFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}

export const BudgetsFilterDrawer = ({ open, onClose, filters, resultCount }: BudgetsFilterDrawerProps) => {
  const [minUse, maxUse] = filters.values.ranges.utilization;
  const [minAmount, maxAmount] = filters.values.ranges.allocated;

  return (
    <FilterDrawer open={open} onClose={onClose} filters={filters} resultCount={resultCount} showChips={false}>
      <div className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className="icon-toggle-right text-[12px]" />
          وضعیت
        </p>
        <div className="grid grid-cols-2 gap-2">
          {BUDGET_FILTERS.checks.Status.options.map((status) => (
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
          <i className="icon-building-2 text-[12px]" />
          واحد
        </p>
        <Select
          aria-label="واحد"
          options={DEPARTMENT_OPTIONS}
          value={filters.values.selects.department}
          onChange={(value) => filters.setSelect("department", value ?? "All Departments")}
        />
      </div>

      <div className="surface-card p-3.5">
        <div className="flex items-center justify-between mb-2.5">
          <p className={RANGE_TITLE}>
            <i className="icon-percent text-[12px]" />
            بهره‌برداری
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <input
              type="number"
              placeholder="Min %"
              min={0}
              max={100}
              aria-label="Minimum utilization"
              className="w-full field-control"
              value={minUse}
              onChange={(event) => filters.setRange("utilization", [Number(event.target.value) || 0, maxUse])}
            />
          </div>
          <span className="text-[12px] text-tertiary">to</span>
          <div className="relative flex-1">
            <input
              type="number"
              placeholder="Max %"
              min={0}
              max={100}
              aria-label="Maximum utilization"
              className="w-full field-control"
              value={maxUse}
              onChange={(event) => filters.setRange("utilization", [minUse, Number(event.target.value) || 0])}
            />
          </div>
        </div>
      </div>

      <div className="surface-card p-3.5">
        <div className="flex items-center justify-between mb-2.5">
          <p className={RANGE_TITLE}>
            <i className="icon-dollar-sign text-[12px]" />
            Allocated Amount
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[11.5px] text-tertiary">ریال</span>
            <AmountInput
              min={0}
              aria-label="Minimum allocated amount"
              className={AMOUNT_INPUT}
              value={minAmount}
              onValueChange={(rawValue) => filters.setRange("allocated", [Number(rawValue) || 0, maxAmount])}
            />
          </div>
          <span className="text-[12px] text-tertiary">to</span>
          <div className="relative flex-1">
            <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[11.5px] text-tertiary">ریال</span>
            <AmountInput
              min={0}
              aria-label="Maximum allocated amount"
              className={AMOUNT_INPUT}
              value={maxAmount}
              onValueChange={(rawValue) => filters.setRange("allocated", [minAmount, Number(rawValue) || 0])}
            />
          </div>
        </div>
      </div>
    </FilterDrawer>
  );
};
