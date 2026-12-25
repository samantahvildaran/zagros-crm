import { useState } from "react";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import type { FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import Select from "../../../components/select/Select";
import { REVIEW_FILTERS } from "./reviewsFilters";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT =
  "filter-check size-4 rounded u-accent-color-color-primary-600";
const NUMBER_INPUT =
  "w-full field-control";

interface ReviewsFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}

const ReviewsFilterDrawer = ({
  open,
  onClose,
  filters,
  resultCount,
}: ReviewsFilterDrawerProps) => {
  // The template leaves this pair out of its filter toolkit (it is not a
  // `.range-slider`), so it does not feed the chips or the active count.
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(5);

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
          {REVIEW_FILTERS.checks.Status.options.map((option) => (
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
          <i className="icon-user text-[12px]" />
          بازبین
        </p>
        <Select
          inputId="reviews_filter_reviewer"
          options={REVIEW_FILTERS.selects.reviewer.options.map((option) => ({
            value: option,
            label: option,
          }))}
          value={filters.values.selects.reviewer}
          onChange={(value) =>
            filters.setSelect(
              "reviewer",
              value ?? REVIEW_FILTERS.selects.reviewer.options[0],
            )
          }
        />
      </div>
      <div className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className="icon-star text-[12px]" />
          امتیاز
        </p>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={1}
            max={5}
            aria-label="Minimum rating"
            className={NUMBER_INPUT}
            value={min}
            onChange={(event) => setMin(Number(event.target.value) || 0)}
          />
          <span className="text-[12px] u-color-text-tertiary">to</span>
          <input
            type="number"
            min={1}
            max={5}
            aria-label="Maximum rating"
            className={NUMBER_INPUT}
            value={max}
            onChange={(event) => setMax(Number(event.target.value) || 0)}
          />
        </div>
      </div>
    </FilterDrawer>
  );
};

export default ReviewsFilterDrawer;
