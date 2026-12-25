import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import type { FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import Select from "../../../components/select/Select";
import { SITE_AUDIT_FILTERS } from "./siteAuditsData";

const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer bg-sunken";
const CHECK_INPUT = "filter-check size-4 rounded accent-primary";
const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 text-tertiary";

export const SiteAuditsFilterDrawer = ({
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
  <FilterDrawer
    open={open}
    onClose={onClose}
    filters={filters}
    resultCount={resultCount}
    showChips={false}
  >
    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-globe text-[12px]" />
        دامنه
      </p>
      <div className="space-y-1">
        {SITE_AUDIT_FILTERS.checks.Domain.options.map((option) => (
          <label key={option} className={CHECK_LABEL}>
            <input
              type="checkbox"
              className={CHECK_INPUT}
              checked={filters.isChecked("Domain", option)}
              onChange={() => filters.toggleCheck("Domain", option)}
            />
            {option}
          </label>
        ))}
      </div>
    </div>

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-heart-pulse text-[12px]" />
        Health Score
      </p>
      <div className="grid grid-cols-2 gap-2">
        {SITE_AUDIT_FILTERS.checks["Health Score"].options.map((option) => (
          <label key={option} className={CHECK_LABEL}>
            <input
              type="checkbox"
              className={CHECK_INPUT}
              checked={filters.isChecked("Health Score", option)}
              onChange={() => filters.toggleCheck("Health Score", option)}
            />
            {option}
          </label>
        ))}
      </div>
    </div>

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-calendar text-[12px]" />
        Run Date
      </p>
      <Select
        aria-label="تاریخ اجرا"
        options={SITE_AUDIT_FILTERS.selects.runDate.options.map((value) => ({
          value,
          label: value,
        }))}
        value={filters.values.selects.runDate}
        onChange={(value) => filters.setSelect("runDate", value ?? "Any Time")}
      />
    </div>
  </FilterDrawer>
);
