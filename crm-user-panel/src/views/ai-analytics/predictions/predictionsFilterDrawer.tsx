import { useState } from "react";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import type { FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import Select from "../../../components/select/Select";
import { PREDICTION_FILTERS } from "./predictionsFilters";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT =
  "filter-check size-4 rounded u-accent-color-color-primary-600";

interface PredictionsFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}

const PredictionsFilterDrawer = ({
  open,
  onClose,
  filters,
  resultCount,
}: PredictionsFilterDrawerProps) => {
  // The template leaves this pair out of its filter toolkit (it is not a
  // `.range-slider`), so it does not feed the chips or the active count.
  const [min, setMin] = useState(70);
  const [max, setMax] = useState(100);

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
          <i className="icon-shield-alert text-[12px]" />
          Risk Level
        </p>
        <div className="grid grid-cols-2 gap-2">
          {PREDICTION_FILTERS.checks["Risk Level"].options.map((level) => (
            <label key={level} className={CHECK_LABEL}>
              <input
                type="checkbox"
                className={CHECK_INPUT}
                checked={filters.isChecked("Risk Level", level)}
                onChange={() => filters.toggleCheck("Risk Level", level)}
              />
              {level}
            </label>
          ))}
        </div>
      </div>
      <div className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className="icon-shapes text-[12px]" />
          Forecast Area
        </p>
        <Select
          inputId="predictions_filter_area"
          options={PREDICTION_FILTERS.selects.area.options.map((option) => ({
            value: option,
            label: option,
          }))}
          value={filters.values.selects.area}
          onChange={(value) =>
            filters.setSelect(
              "area",
              value ?? PREDICTION_FILTERS.selects.area.options[0],
            )
          }
        />
      </div>
      <div className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className="icon-percent text-[12px]" />
          اطمینان
        </p>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            max={100}
            aria-label="Minimum confidence"
            className="w-full field-control"
            value={min}
            onChange={(event) =>
              setMin(Number(event.target.value) || 0)
            }
          />
          <span className="text-[12px] u-color-text-tertiary">to</span>
          <input
            type="number"
            min={0}
            max={100}
            aria-label="Maximum confidence"
            className="w-full field-control"
            value={max}
            onChange={(event) =>
              setMax(Number(event.target.value) || 0)
            }
          />
        </div>
      </div>
    </FilterDrawer>
  );
};

export default PredictionsFilterDrawer;
