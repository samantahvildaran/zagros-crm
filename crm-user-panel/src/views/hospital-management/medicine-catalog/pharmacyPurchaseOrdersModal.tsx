import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import FilterRangeSlider from "../../../components/filter-drawer/FilterRangeSlider";
import {
  TAG_ACTIVE_BG,
  toggleButtonStyle,
  type FilterDrawerState,
} from "../../../components/filter-drawer/useFilterDrawer";
import Select from "../../../components/select/Select";
import { PO_FILTERS } from "./pharmacyPurchaseOrdersData";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT = "filter-check size-4 rounded u-accent-color-color-primary-600";
const selectOptions = (values: string[]) => values.map((value) => ({ value, label: value }));

interface PharmacyPurchaseOrdersFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}

export const PharmacyPurchaseOrdersFilterDrawer = ({
  open,
  onClose,
  filters,
  resultCount,
}: PharmacyPurchaseOrdersFilterDrawerProps) => (
  <FilterDrawer open={open} onClose={onClose} filters={filters} resultCount={resultCount}>
    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-toggle-right text-[12px]" />
        وضعیت سفارش
      </p>
      <div className="grid grid-cols-2 gap-2">
        {PO_FILTERS.checks!.Status.options.map((status) => (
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
        <i className="icon-truck text-[12px]" />
        تأمین‌کننده
      </p>
      <Select
        aria-label="تأمین‌کننده"
        options={selectOptions(PO_FILTERS.selects!.supplier.options)}
        value={filters.values.selects.supplier}
        onChange={(value) => filters.setSelect("supplier", value ?? "All Suppliers")}
      />
    </div>

    <FilterRangeSlider
      label="Total Amount"
      icon="icon-dollar-sign"
      min={PO_FILTERS.ranges!.amount.min}
      max={PO_FILTERS.ranges!.amount.max}
      prefix="$"
      value={filters.values.ranges.amount}
      onChange={(value) => filters.setRange("amount", value)}
    />

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-tag text-[12px]" />
        دسته‌بندی
      </p>
      <div className="flex flex-wrap gap-1.5">
        {PO_FILTERS.tags!.options.map((tag, index) => {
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
