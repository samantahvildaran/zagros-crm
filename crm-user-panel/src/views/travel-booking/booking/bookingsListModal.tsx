import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import FilterRangeSlider from "../../../components/filter-drawer/FilterRangeSlider";
import type { FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import Select from "../../../components/select/Select";
import { BOOKING_FILTERS } from "./bookingsListData";

const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer bg-sunken";
const CHECK_INPUT = "filter-check size-4 rounded accent-primary";
const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 text-tertiary";

export const BookingsFilterDrawer = ({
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
        ["Status", "Booking Status", "icon-toggle-right"],
        ["Payment", "Payment Status", "icon-credit-card"],
      ] as const
    ).map(([group, title, icon]) => (
      <div key={group} className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className={`${icon} text-[12px]`} />
          {title}
        </p>
        <div className="grid grid-cols-2 gap-2">
          {BOOKING_FILTERS.checks[group].options.map((option) => (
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

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-package text-[12px]" />
        Service Type
      </p>
      <Select
        aria-label="Service Type"
        options={BOOKING_FILTERS.selects.service.options.map((value) => ({
          value,
          label: value,
        }))}
        value={filters.values.selects.service}
        onChange={(value) => filters.setSelect("service", value ?? "All Services")}
      />
    </div>

    <FilterRangeSlider
      label="Amount Range"
      icon="icon-dollar-sign"
      min={BOOKING_FILTERS.ranges.amount.min}
      max={BOOKING_FILTERS.ranges.amount.max}
      prefix="$"
      value={filters.values.ranges.amount}
      onChange={(value) => filters.setRange("amount", value)}
      fillClass="left-[0%] right-[0%] bg-[var(--color-primary-500)]"
      maxHandleClass="left-[100%] bg-[var(--color-primary-600)] [touch-action:none]"
    />
  </FilterDrawer>
);
