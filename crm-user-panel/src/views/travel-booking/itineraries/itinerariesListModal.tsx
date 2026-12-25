import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import type { FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import Select from "../../../components/select/Select";
import { ITINERARY_FILTERS } from "./itinerariesListData";

const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT = "filter-check size-4 rounded u-accent-color-color-primary-600";
const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";

// The drawer writes the ranges as en dashes.
const CHECK_TEXT: Record<string, string> = {
  "1-3 days": "1–3 days",
  "4-6 days": "4–6 days",
};

export const ItinerariesFilterDrawer = ({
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
        ["Length", "Trip Length", "icon-calendar-days"],
      ] as const
    ).map(([group, title, icon]) => (
      <div key={group} className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className={`${icon} text-[12px]`} />
          {title}
        </p>
        <div className="grid grid-cols-2 gap-2">
          {ITINERARY_FILTERS.checks[group].options.map((option) => (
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
        <i className="icon-users text-[12px]" />
        Sharing
      </p>
      <Select
        aria-label="اشتراک‌گذاری"
        options={ITINERARY_FILTERS.selects.sharing.options.map((value) => ({
          value,
          label: value,
        }))}
        value={filters.values.selects.sharing}
        onChange={(value) => filters.setSelect("sharing", value ?? "All Itineraries")}
      />
    </div>
  </FilterDrawer>
);
