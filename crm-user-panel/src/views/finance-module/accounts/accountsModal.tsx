import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import FilterRangeSlider from "../../../components/filter-drawer/FilterRangeSlider";
import {
  TAG_ACTIVE_BG,
  toggleButtonStyle,
  type FilterDrawerState,
} from "../../../components/filter-drawer/useFilterDrawer";
import Select from "../../../components/select/Select";
import { ACCOUNT_FILTERS, DEPARTMENT_OPTIONS } from "./accountsData";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT = "filter-check size-4 rounded u-accent-color-color-primary-600";

interface AccountsFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}

export const AccountsFilterDrawer = ({ open, onClose, filters, resultCount }: AccountsFilterDrawerProps) => (
  <FilterDrawer open={open} onClose={onClose} filters={filters} resultCount={resultCount}>
    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-toggle-right text-[12px]" />
        Account Status
      </p>
      <div className="grid grid-cols-2 gap-2">
        {ACCOUNT_FILTERS.checks.Status.options.map((status) => (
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
        <i className="icon-coins text-[12px]" />
        ارز
      </p>
      <div className="grid grid-cols-2 gap-2">
        {ACCOUNT_FILTERS.checks.Currency.options.map((currency) => (
          <label key={currency} className={CHECK_LABEL}>
            <input
              type="checkbox"
              className={CHECK_INPUT}
              checked={filters.isChecked("Currency", currency)}
              onChange={() => filters.toggleCheck("Currency", currency)}
            />
            {currency}
          </label>
        ))}
      </div>
    </div>

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-building-2 text-[12px]" />
        Owner Department
      </p>
      <Select
        aria-label="Owner department"
        options={DEPARTMENT_OPTIONS}
        value={filters.values.selects.department}
        onChange={(value) => filters.setSelect("department", value ?? "All Departments")}
      />
    </div>

    <FilterRangeSlider
      label="Balance Range"
      icon="icon-dollar-sign"
      min={ACCOUNT_FILTERS.ranges.balance.min}
      max={ACCOUNT_FILTERS.ranges.balance.max}
      prefix="$"
      value={filters.values.ranges.balance}
      onChange={(value) => filters.setRange("balance", value)}
    />

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-tag text-[12px]" />
        Account Type
      </p>
      <div className="flex flex-wrap gap-1.5">
        {ACCOUNT_FILTERS.tags.options.map((tag) => {
          const active = filters.values.tags.includes(tag);
          return (
            <button
              key={tag}
              type="button"
              className={`tag-btn px-2.5 py-1 rounded-full text-[11px] ${active ? "font-semibold is-active" : "font-medium"}`}
              style={toggleButtonStyle(active, TAG_ACTIVE_BG)}
              aria-pressed={active}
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
