import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import type { FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import Select from "../../../components/select/Select";
import { MEDICINE_CATEGORIES } from "./medicineCatalogData";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT = "filter-check size-4 rounded u-accent-color-color-primary-600";
const selectOptions = (values: string[]) => values.map((value) => ({ value, label: value }));

interface MedicineCatalogFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}

export const MedicineCatalogFilterDrawer = ({ open, onClose, filters, resultCount }: MedicineCatalogFilterDrawerProps) => (
  <FilterDrawer open={open} onClose={onClose} filters={filters} resultCount={resultCount}>
    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-toggle-right text-[12px]" />
        Stock Status
      </p>
      <div className="grid grid-cols-2 gap-2">
        {["In Stock", "Low Stock", "Out of Stock"].map((status) => (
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
        <i className="icon-tag text-[12px]" />
        دسته‌بندی
      </p>
      <Select
        aria-label="دسته‌بندی"
        options={selectOptions(["All Categories", ...MEDICINE_CATEGORIES])}
        value={filters.values.selects.category}
        onChange={(value) => filters.setSelect("category", value ?? "All Categories")}
      />
    </div>
  </FilterDrawer>
);
