import { useId, type ReactNode } from "react";
import Drawer from "../drawer/Drawer";
import type { FilterDrawerState } from "./useFilterDrawer";


const FILTER_LABELS: Record<string, string> = {
  Active: "فعال",
  Inactive: "غیرفعال",
  Preferred: "ترجیحی",
  Draft: "پیش‌نویس",
  "Low Stock": "موجودی کم",
  Archived: "بایگانی‌شده",
  Bestseller: "پرفروش",
  "New Arrival": "جدید",
  Seasonal: "فصلی",
  Clearance: "حراج",
  "Limited Edition": "نسخه محدود",
};

const filterLabel = (label: string) =>
  FILTER_LABELS[label] ?? label.replace(/ Rating$/, " امتیاز");

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  // Rows the drawer's current choices would show ("Show N Results").
  resultCount: number;
  // Reviews' drawer has no "فیلتری اعمال نشده" note.
  showEmptyNote?: boolean;
  // Drawers without the chips row (and its پاک کردن همه) above the sections.
  showChips?: boolean;
  // Page-level choices outside the chips (Reviews' date range): committed with Apply and
  // cleared with پاک کردن همه / Reset.
  onApply?: () => void;
  onReset?: () => void;
  // The filter sections (.surface-card blocks).
  children: ReactNode;
}

/** The results button applies the choices and closes the drawer. */
const FilterDrawer = ({
  open,
  onClose,
  filters,
  resultCount,
  showEmptyNote = true,
  showChips = true,
  onApply,
  onReset,
  children,
}: FilterDrawerProps) => {
  const titleId = useId();
  const { chips } = filters;
  const reset = () => {
    filters.reset();
    onReset?.();
  };

  return (
    <Drawer
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      className="flex flex-col !max-w-[400px] u-background-surface-base"
    >
      <div className="flex items-center justify-between p-4 border-b shrink-0 u-border-color-border-subtle">
        <div className="flex items-center gap-2">
          <h2 id={titleId} className="font-display font-bold text-[15px]">
            فیلترهای پیشرفته
          </h2>
          <span className="badge-soft badge-primary">{chips.length.toLocaleString("fa-IR")} فعال</span>
        </div>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>

      {showChips && (
        <div className="flex flex-wrap items-center gap-1.5 px-4 py-3 border-b shrink-0 u-border-color-border-subtle_background-surface-sunken">
          <div className="flex flex-wrap items-center gap-1.5">
            {chips.map((chip) => (
              <span
                key={chip.key}
                className="inline-flex items-center gap-1 pl-2.5 pr-1.5 py-1 rounded-full text-[11px] font-semibold"
                style={{ background: "var(--surface-card)", border: "1px solid var(--border-subtle)" }}
              >
                {filterLabel(chip.label)}
                <button
                  type="button"
                  className="grid place-items-center size-4 rounded-full hover:bg-[var(--surface-sunken)]"
                  aria-label={`حذف ${chip.label}`}
                  onClick={chip.onRemove}
                >
                  <i className="icon-x text-[9px]" />
                </button>
              </span>
            ))}
          </div>
          {showEmptyNote && chips.length === 0 && (
            <span className="text-[11.5px] u-color-text-tertiary">فیلتری اعمال نشده</span>
          )}
          <button
            type="button"
            className="text-[11px] font-semibold ms-auto shrink-0 u-color-color-primary-600"
            onClick={reset}
          >
            پاک کردن همه
          </button>
        </div>
      )}

      <div className="flex-1 overflow-y-auto scroll-thin p-4 space-y-4">{children}</div>

      <div className="p-4 border-t shrink-0 u-border-color-border-subtle">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="btn btn-outline !text-[12.5px]"
            title="بازنشانی"
            aria-label="بازنشانی فیلترها"
            onClick={reset}
          >
            <i className="icon-rotate-ccw text-[13px]" />
          </button>
          <button
            type="button"
            className="btn btn-primary !text-[12.5px] flex-1"
            onClick={() => {
              filters.apply();
              onApply?.();
              onClose();
            }}
          >
            نمایش {resultCount.toLocaleString("fa-IR")} نتیجه
          </button>
        </div>
      </div>
    </Drawer>
  );
};

export default FilterDrawer;
