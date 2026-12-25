import AmountInput from "../../../components/amount-input/AmountInput";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import type { FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import Select from "../../../components/select/Select";
import { PRICE_BOUNDS, PRODUCT_LIST_FILTERS } from "./productListFilters";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT =
  "filter-check size-4 rounded u-accent-color-color-primary-600";
const PRICE_INPUT =
  "w-full py-2 ps-6 pe-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle";

interface ProductListFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
  priceMin: number;
  priceMax: number;
  onPriceMinChange: (value: number) => void;
  onPriceMaxChange: (value: number) => void;
  onApply: () => void;
  onReset: () => void;
}

const ProductListFilterDrawer = ({
  open,
  onClose,
  filters,
  resultCount,
  priceMin,
  priceMax,
  onPriceMinChange,
  onPriceMaxChange,
  onApply,
  onReset,
}: ProductListFilterDrawerProps) => (
  <FilterDrawer
    open={open}
    onClose={onClose}
    filters={filters}
    resultCount={resultCount}
    showChips={false}
    onApply={onApply}
    onReset={onReset}
  >
    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-toggle-right text-[12px]" />
        وضعیت
      </p>
      <div className="grid grid-cols-2 gap-2">
        {PRODUCT_LIST_FILTERS.checks.Status.options.map((status) => (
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
        inputId="productList_filter_category"
        options={PRODUCT_LIST_FILTERS.selects.category.options.map(
          (option) => ({
            value: option,
            label: option,
          }),
        )}
        value={filters.values.selects.category}
        onChange={(value) =>
          filters.setSelect(
            "category",
            value ?? PRODUCT_LIST_FILTERS.selects.category.options[0],
          )
        }
      />
    </div>
    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-dollar-sign text-[12px]" />
        Price Range
      </p>
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[11.5px] u-color-text-tertiary">
            ریال
          </span>
          <AmountInput
            min={PRICE_BOUNDS.min}
            max={PRICE_BOUNDS.max}
            aria-label="Minimum price"
            className={PRICE_INPUT}
            value={priceMin}
            onValueChange={(rawValue) => onPriceMinChange(Number(rawValue) || 0)}
          />
        </div>
        <span className="text-[12px] u-color-text-tertiary">to</span>
        <div className="relative flex-1">
          <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[11.5px] u-color-text-tertiary">
            ریال
          </span>
          <AmountInput
            min={PRICE_BOUNDS.min}
            max={PRICE_BOUNDS.max}
            aria-label="Maximum price"
            className={PRICE_INPUT}
            value={priceMax}
            onValueChange={(rawValue) => onPriceMaxChange(Number(rawValue) || 0)}
          />
        </div>
      </div>
    </div>
  </FilterDrawer>
);

export default ProductListFilterDrawer;
