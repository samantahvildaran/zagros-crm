import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import type { FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import Select from "../../../components/select/Select";
import { IMPACT_LABEL, INSIGHT_FILTERS } from "./insightsFilters";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT =
  "filter-check size-4 rounded u-accent-color-color-primary-600";

interface InsightsFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}

const InsightsFilterDrawer = ({
  open,
  onClose,
  filters,
  resultCount,
}: InsightsFilterDrawerProps) => (
  <FilterDrawer
    open={open}
    onClose={onClose}
    filters={filters}
    resultCount={resultCount}
    showChips={false}
  >
    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-gauge text-[12px]" />
        Impact Level
      </p>
      <div className="grid grid-cols-2 gap-2">
        {INSIGHT_FILTERS.checks.Impact.options.map((impact) => (
          <label key={impact} className={CHECK_LABEL}>
            <input
              type="checkbox"
              className={CHECK_INPUT}
              checked={filters.isChecked("Impact", impact)}
              onChange={() => filters.toggleCheck("Impact", impact)}
            />
            {IMPACT_LABEL[impact]}
          </label>
        ))}
      </div>
    </div>
    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-shapes text-[12px]" />
        دسته‌بندی
      </p>
      <div className="grid grid-cols-2 gap-2">
        {INSIGHT_FILTERS.checks.Category.options.map((category) => (
          <label key={category} className={CHECK_LABEL}>
            <input
              type="checkbox"
              className={CHECK_INPUT}
              checked={filters.isChecked("Category", category)}
              onChange={() => filters.toggleCheck("Category", category)}
            />
            {category}
          </label>
        ))}
      </div>
    </div>
    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-calendar text-[12px]" />
        Generated
      </p>
      <Select
        inputId="insights_filter_generated"
        options={INSIGHT_FILTERS.selects.generated.options.map((option) => ({
          value: option,
          label: option,
        }))}
        value={filters.values.selects.generated}
        onChange={(value) =>
          filters.setSelect(
            "generated",
            value ?? INSIGHT_FILTERS.selects.generated.options[0],
          )
        }
      />
    </div>
  </FilterDrawer>
);

export default InsightsFilterDrawer;
