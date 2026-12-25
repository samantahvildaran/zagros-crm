import { useSettlementMethods } from "../../../hooks/useSettlementMethods";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import FilterRangeSlider from "../../../components/filter-drawer/FilterRangeSlider";
import type { FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import { INVOICE_FILTERS } from "./customerInvoicesData";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT =
  "filter-check size-4 rounded u-accent-color-color-primary-600";

interface CustomerInvoicesFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}

export const CustomerInvoicesFilterDrawer = ({
  open,
  onClose,
  filters,
  resultCount,
}: CustomerInvoicesFilterDrawerProps) => {
  const { methods: settlementOptions } = useSettlementMethods();
  return (
  <FilterDrawer
    open={open}
    onClose={onClose}
    filters={filters}
    resultCount={resultCount}
  >
    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-toggle-right text-[12px]" />
        وضعیت پیش‌فاکتور
      </p>
      <div className="grid grid-cols-2 gap-2">
        {INVOICE_FILTERS.checks.Status.options.map((status) => (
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
        <i className="icon-credit-card text-[12px]" />
        نحوه تسویه
      </p>
      <div className="grid grid-cols-2 gap-2">
        {settlementOptions.map(({ label: method }) => (
          <label key={method} className={CHECK_LABEL}>
            <input
              type="checkbox"
              className={CHECK_INPUT}
              checked={filters.isChecked("Payment", method)}
              onChange={() => filters.toggleCheck("Payment", method)}
            />
            {method}
          </label>
        ))}
      </div>
    </div>

    <FilterRangeSlider
      label="مبلغ پیش‌فاکتور"
      icon="icon-banknote"
      min={INVOICE_FILTERS.ranges.amount.min}
      max={INVOICE_FILTERS.ranges.amount.max}
      prefix=""
      value={filters.values.ranges.amount}
      onChange={(value) => filters.setRange("amount", value)}
    />
  </FilterDrawer>
  );
};
