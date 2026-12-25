import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import type { FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import Select from "../../../components/select/Select";
import { PAYROLL_FILTERS } from "./payrollFilters";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT =
  "filter-check size-4 rounded u-accent-color-color-primary-600";
const NUMBER_INPUT =
  "w-full py-2 ps-6 pe-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle";

interface PayrollFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}

const PayrollFilterDrawer = ({
  open,
  onClose,
  filters,
  resultCount,
}: PayrollFilterDrawerProps) => {
  // The template leaves this pair out of its filter toolkit (it is not a
  // `.range-slider`), so it does not feed the chips or the active count.
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(20000);

  return (
    <FilterDrawer
      open={open}
      onClose={onClose}
      filters={filters}
      resultCount={resultCount}
      showChips={false}
    >
      <div className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className="icon-toggle-right text-[12px]" />
          وضعیت
        </p>
        <div className="grid grid-cols-2 gap-2">
          {PAYROLL_FILTERS.checks.Status.options.map((option) => (
            <label key={option} className={CHECK_LABEL}>
              <input
                type="checkbox"
                className={CHECK_INPUT}
                checked={filters.isChecked("Status", option)}
                onChange={() => filters.toggleCheck("Status", option)}
              />
              {option}
            </label>
          ))}
        </div>
      </div>
      <div className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className="icon-shapes text-[12px]" />
          واحد
        </p>
        <Select
          inputId="payroll_filter_department"
          options={PAYROLL_FILTERS.selects.department.options.map((option) => ({
            value: option,
            label: option,
          }))}
          value={filters.values.selects.department}
          onChange={(value) =>
            filters.setSelect(
              "department",
              value ?? PAYROLL_FILTERS.selects.department.options[0],
            )
          }
        />
      </div>
      <div className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className="icon-dollar-sign text-[12px]" />
          Net Pay
        </p>
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[11.5px] u-color-text-tertiary">
              ریال
            </span>
            <AmountInput
              min={0}
              max={20000}
              aria-label="Minimum net pay"
              className={NUMBER_INPUT}
              value={min}
              onValueChange={(rawValue) => setMin(Number(rawValue) || 0)}
            />
          </div>
          <span className="text-[12px] u-color-text-tertiary">to</span>
          <div className="relative flex-1">
            <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[11.5px] u-color-text-tertiary">
              ریال
            </span>
            <AmountInput
              min={0}
              max={20000}
              aria-label="Maximum net pay"
              className={NUMBER_INPUT}
              value={max}
              onValueChange={(rawValue) => setMax(Number(rawValue) || 0)}
            />
          </div>
        </div>
      </div>
    </FilterDrawer>
  );
};

export default PayrollFilterDrawer;
