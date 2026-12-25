import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import FilterRangeSlider from "../../../components/filter-drawer/FilterRangeSlider";
import {
  TAG_ACTIVE_BG,
  toggleButtonStyle,
  type FilterDrawerState,
} from "../../../components/filter-drawer/useFilterDrawer";
import Select from "../../../components/select/Select";
import { FLIGHT_FILTERS } from "./flightsListData";

const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT = "filter-check size-4 rounded u-accent-color-color-primary-600";
const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";

// The drawer's shorter label for Premium Economy.
const CHECK_TEXT: Record<string, string> = { "Premium Economy": "Premium Eco." };

export const FlightsFilterDrawer = ({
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
        ["Status", "Flight Status", "icon-toggle-right"],
        ["Class", "Cabin Class", "icon-armchair"],
      ] as const
    ).map(([group, title, icon]) => (
      <div key={group} className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className={`${icon} text-[12px]`} />
          {title}
        </p>
        <div className="grid grid-cols-2 gap-2">
          {FLIGHT_FILTERS.checks[group].options.map((option) => (
            <label key={option} className={CHECK_LABEL}>
              <input
                type="checkbox"
                className={CHECK_INPUT}
                checked={filters.isChecked(group, option)}
                onChange={() => filters.toggleCheck(group, option)}
              />
              {CHECK_TEXT[option] ?? option}
            </label>
          ))}
        </div>
      </div>
    ))}

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-plane text-[12px]" />
        Aircraft Type
      </p>
      <Select
        aria-label="Aircraft Type"
        options={FLIGHT_FILTERS.selects.aircraft.options.map((value) => ({
          value,
          label: value,
        }))}
        value={filters.values.selects.aircraft}
        onChange={(value) => filters.setSelect("aircraft", value ?? "All Aircraft")}
      />
    </div>

    <FilterRangeSlider
      label="Fare Range"
      icon="icon-dollar-sign"
      min={FLIGHT_FILTERS.ranges.fare.min}
      max={FLIGHT_FILTERS.ranges.fare.max}
      prefix="$"
      value={filters.values.ranges.fare}
      onChange={(value) => filters.setRange("fare", value)}
      fillClass="left-[0%] right-[35%] bg-[var(--color-primary-500)]"
      maxHandleClass="left-[65%] bg-[var(--color-primary-600)] [touch-action:none]"
    />

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-tag text-[12px]" />
        Trip Type
      </p>
      <div className="flex flex-wrap gap-1.5">
        {FLIGHT_FILTERS.tags.options.map((tag, index) => {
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
