import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import FilterRangeSlider from "../../../components/filter-drawer/FilterRangeSlider";
import type { FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import { CRUISE_FILTERS } from "./cruisesListData";

const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT = "filter-check size-4 rounded u-accent-color-color-primary-600";
const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";

export const CruisesFilterDrawer = ({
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
        ["Status", "Status", "icon-toggle-right"],
        ["Cruise Line", "Cruise Line", "icon-building"],
        ["Cabin Class", "Cabin Class", "icon-layout-grid"],
      ] as const
    ).map(([group, title, icon]) => (
      <div key={group} className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className={`${icon} text-[12px]`} />
          {title}
        </p>
        <div className="grid grid-cols-2 gap-2">
          {CRUISE_FILTERS.checks[group].options.map((option) => (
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

    <FilterRangeSlider
      label="Occupancy Range"
      icon="icon-armchair"
      min={CRUISE_FILTERS.ranges.occupancy.min}
      max={CRUISE_FILTERS.ranges.occupancy.max}
      value={filters.values.ranges.occupancy}
      onChange={(value) => filters.setRange("occupancy", value)}
      fillClass="left-[0%] right-[0%] bg-[var(--color-primary-500)]"
      maxHandleClass="left-[100%] bg-[var(--color-primary-600)] [touch-action:none]"
    />
  </FilterDrawer>
);
