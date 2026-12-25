import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import type { FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import Select from "../../../components/select/Select";
import { MODEL_FILTERS } from "./modelSettingsFilters";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT =
  "filter-check size-4 rounded u-accent-color-color-primary-600";
const COST_INPUT =
  "w-full py-2 ps-6 pe-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle";

interface ModelSettingsFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}

const ModelSettingsFilterDrawer = ({
  open,
  onClose,
  filters,
  resultCount,
}: ModelSettingsFilterDrawerProps) => {
  // The template leaves this pair out of its filter toolkit (it is not a
  // `.range-slider`), so it does not feed the chips or the active count.
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(1500);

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
          {MODEL_FILTERS.checks.Status.options.map((status) => (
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
          Used For
        </p>
        <Select
          inputId="modelSettings_filter_purpose"
          options={MODEL_FILTERS.selects.purpose.options.map((option) => ({
            value: option,
            label: option,
          }))}
          value={filters.values.selects.purpose}
          onChange={(value) =>
            filters.setSelect(
              "purpose",
              value ?? MODEL_FILTERS.selects.purpose.options[0],
            )
          }
        />
      </div>
      <div className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className="icon-dollar-sign text-[12px]" />
          Monthly Cost
        </p>
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[11.5px] u-color-text-tertiary">
              ریال
            </span>
            <AmountInput
              min={0}
              max={1500}
              aria-label="Minimum monthly cost"
              className={COST_INPUT}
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
              max={1500}
              aria-label="Maximum monthly cost"
              className={COST_INPUT}
              value={max}
              onValueChange={(rawValue) => setMax(Number(rawValue) || 0)}
            />
          </div>
        </div>
      </div>
    </FilterDrawer>
  );
};

export default ModelSettingsFilterDrawer;
