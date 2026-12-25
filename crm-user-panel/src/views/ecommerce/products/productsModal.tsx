import { Fragment, useId, useState } from "react";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import FilterRangeSlider from "../../../components/filter-drawer/FilterRangeSlider";
import {
  RATING_ACTIVE_BG,
  TAG_ACTIVE_BG,
  toggleButtonStyle,
  type FilterDrawerState,
} from "../../../components/filter-drawer/useFilterDrawer";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import { PRODUCT_FILTERS, PRODUCT_STATUS_LABEL, PRODUCT_TAG_LABEL } from "./productsData";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide u-color-text-tertiary";
const CHECK_INPUT = "filter-check size-4 rounded u-accent-color-color-primary-600";
const productStatusLabel = (status: string) =>
  PRODUCT_STATUS_LABEL[status as keyof typeof PRODUCT_STATUS_LABEL] ?? status;

// Products' categories with their catalogue counts (drawer only).
const CATEGORY_COUNTS = [
  { value: "Electronics", label: "الکترونیک", count: 482 },
  { value: "Fashion", label: "پوشاک", count: 316 },
  { value: "Home & Living", label: "خانه و زندگی", count: 228 },
  { value: "Beauty", label: "زیبایی", count: 154 },
  { value: "Sports", label: "ورزش", count: 97 },
];
const BRAND_OPTIONS = PRODUCT_FILTERS.selects.brand.options.map((value) => ({
  value,
  label: value === "All Brands" ? "همه برندها" : value,
}));

// The products filter drawer.
export const ProductsFilterDrawer = ({
  open,
  onClose,
  filters,
  resultCount,
}: {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}) => {
  const categoriesSelected = filters.values.checks.Category?.length ?? 0;
  return (
    <FilterDrawer open={open} onClose={onClose} filters={filters} resultCount={resultCount}>
      <div className="surface-card p-3.5">
        <p className={`${SECTION_TITLE} mb-2.5`}>
          <i className="icon-toggle-right text-[12px]" />
          وضعیت
        </p>
        <div className="grid grid-cols-2 gap-2">
          {PRODUCT_FILTERS.checks.Status.options.map((status) => (
            <label
              key={status}
              className="flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken"
            >
              <input
                type="checkbox"
                className={CHECK_INPUT}
                checked={filters.isChecked("Status", status)}
                onChange={() => filters.toggleCheck("Status", status)}
              />
              {productStatusLabel(status)}
            </label>
          ))}
        </div>
      </div>

      <div className="surface-card p-3.5">
        <div className="flex items-center justify-between mb-2.5">
          <p className={SECTION_TITLE}>
            <i className="icon-shapes text-[12px]" />
            دسته‌بندی
          </p>
          <span className="text-[10.5px] font-semibold u-color-color-primary-600">{categoriesSelected.toLocaleString("fa-IR")} انتخاب شده</span>
        </div>
        <div className="space-y-1">
          {CATEGORY_COUNTS.map((category) => (
            <label
              key={category.value}
              className="flex items-center justify-between gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer hover:bg-[var(--surface-sunken)]"
            >
              <span className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className={`${CHECK_INPUT} category-check`}
                  checked={filters.isChecked("Category", category.value)}
                  onChange={() => filters.toggleCheck("Category", category.value)}
                />
                {category.label}
              </span>
              <span className="text-[10.5px] u-color-text-tertiary">{category.count}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="surface-card p-3.5">
        <p className={`${SECTION_TITLE} mb-2.5`}>
          <i className="icon-badge-check text-[12px]" />
          برند
        </p>
        <Select
          aria-label="برند"
          options={BRAND_OPTIONS}
          value={filters.values.selects.brand}
          onChange={(value) => filters.setSelect("brand", value ?? "All Brands")}
        />
      </div>

      <FilterRangeSlider
        label="بازه قیمت"
        icon="icon-dollar-sign"
        min={PRODUCT_FILTERS.ranges.price.min}
        max={PRODUCT_FILTERS.ranges.price.max}
        prefix="$"
        value={filters.values.ranges.price}
        onChange={(value) => filters.setRange("price", value)}
        markerClasses={false}
        fillClass="u-left-2-4_right-14_background-color-primary-500"
        minHandleClass="u-left-2-4_background-color-primary-600_touch-action-none"
        maxHandleClass="u-left-86_background-color-primary-600_touch-action-none"
      />

      <div className="surface-card p-3.5">
        <p className={`${SECTION_TITLE} mb-2.5`}>
          <i className="icon-star text-[12px]" />
          امتیاز
        </p>
        <div className="flex items-center gap-1.5">
          {PRODUCT_FILTERS.rating.options.map((rating) => {
            const active = filters.values.rating === rating;
            return (
              <button
                key={rating}
                type="button"
                aria-pressed={active}
                className={`rating-btn${active ? " is-active" : ""} flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[11.5px] font-semibold`}
                style={toggleButtonStyle(active, RATING_ACTIVE_BG)}
                onClick={() => filters.toggleRating(rating)}
              >
                <i className="icon-star text-[10px]" />
                {rating}
              </button>
            );
          })}
        </div>
      </div>

      <div className="surface-card p-3.5">
        <p className={`${SECTION_TITLE} mb-2.5`}>
          <i className="icon-tag text-[12px]" />
          برچسب‌ها
        </p>
        <div className="flex flex-wrap gap-1.5">
          {PRODUCT_FILTERS.tags.options.map((tag, index) => {
            const active = filters.values.tags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={active}
                className={`tag-btn${active ? " is-active" : ""} px-2.5 py-1 rounded-full text-[11px] ${
                  index === 0 ? "font-semibold" : "font-medium"
                }`}
                style={toggleButtonStyle(active, TAG_ACTIVE_BG)}
                onClick={() => filters.toggleTag(tag)}
              >
                {PRODUCT_TAG_LABEL[tag] ?? tag}
              </button>
            );
          })}
        </div>
      </div>
    </FilterDrawer>
  );
};

type ActivityEvent = {
  icon: string;
  chip: string;
  title: string;
  detail?: string;
  // Initials on a coloured dot, or null for the System cog.
  by: { name: string; initials: string | null; bg: string };
  time: string;
};

const ACTIVITY: { group: string; events: ActivityEvent[] }[] = [
  {
    group: "امروز",
    events: [
      {
        icon: "icon-package",
        chip: "is-success",
        title: "موجودی تأمین شد",
        detail: "· +120 units",
        by: { name: "Amelia Hart", initials: "AH", bg: "u-background-color-primary-500" },
        time: "۲ ساعت پیش",
      },
    ],
  },
  {
    group: "دیروز",
    events: [
      {
        icon: "icon-dollar-sign",
        chip: "is-primary",
        title: "قیمت به‌روزرسانی شد",
        detail: "$58.00 → $64.00",
        by: { name: "Marcus Lee", initials: "ML", bg: "u-background-color-accent-500" },
        time: "۱۶:۱۵",
      },
    ],
  },
  {
    group: "قبل‌تر",
    events: [
      {
        icon: "icon-alert-triangle",
        chip: "is-accent",
        title: "به‌عنوان موجودی کم علامت‌گذاری شد",
        by: { name: "سیستم", initials: null, bg: "" },
        time: "۲ روز پیش",
      },
      {
        icon: "icon-image",
        chip: "is-info",
        title: "توضیحات و تصاویر به‌روزرسانی شد",
        by: { name: "Priya Nair", initials: "PN", bg: "u-background-color-info-500" },
        time: "۴ روز پیش",
      },
      {
        icon: "icon-sparkle",
        chip: "is-neutral",
        title: "محصول ایجاد شد",
        by: { name: "Amelia Hart", initials: "AH", bg: "u-background-color-primary-500" },
        time: "۲۴ خرداد",
      },
    ],
  },
];

// "فعالیت محصول": the row menu's Activity item.
export const ProductActivityModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName="!max-w-[440px] !p-0 overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b u-border-color-border-subtle">
        <div>
          <h2 id={id} className="font-display font-bold text-[15px]">
            فعالیت محصول
          </h2>
          <p className="text-[11px] mt-0.5 u-color-text-tertiary">۵ رویداد · آخرین به‌روزرسانی ۲ ساعت پیش</p>
        </div>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="max-h-[420px] overflow-y-auto scroll-thin">
        {ACTIVITY.map((section) => (
          <Fragment key={section.group}>
            <p className="px-4 pt-3 pb-1.5 text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
              {section.group}
            </p>
            {section.events.map((event) => (
              <div
                key={event.title}
                className="flex items-start gap-3 px-4 py-2.5 hover:bg-[var(--surface-sunken)] transition-colors"
              >
                <span className={`icon-chip ${event.chip} size-9 shrink-0`}>
                  <i className={`${event.icon} text-[14px]`} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold truncate">
                    {event.title}
                    {event.detail && (
                      <>
                        {" "}
                        <span className="font-normal u-color-text-tertiary">{event.detail}</span>
                      </>
                    )}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1">
                    {event.by.initials ? (
                      <span
                        className={`grid place-items-center size-4 rounded-full text-[8px] font-bold text-white shrink-0 ${event.by.bg}`}
                      >
                        {event.by.initials}
                      </span>
                    ) : (
                      <span className="grid place-items-center size-4 rounded-full text-[8px] font-bold shrink-0 u-background-surface-sunken_color-text-tertiary">
                        <i className="icon-cog text-[8px]" />
                      </span>
                    )}
                    <p className="text-[11px] u-color-text-tertiary">{event.by.name}</p>
                  </div>
                </div>
                <span className="text-[10.5px] shrink-0 u-color-text-tertiary">{event.time}</span>
              </div>
            ))}
          </Fragment>
        ))}
      </div>
    </Modal>
  );
};

// ============ Product Details ============

const PRODUCT_CONFIRM = {
  archive: {
    icon: "icon-archive",
    tint: "u-background-color-warning-100_color-color-warning-700",
    title: "Archive this product?",
    message: "Archived products are hidden from the storefront but can be restored anytime.",
    confirm: "Archive",
    confirmClass: "btn btn-primary !text-[12.5px] flex-1",
  },
  delete: {
    icon: "icon-trash-2",
    tint: "u-background-color-danger-100_color-color-danger-700",
    title: "Delete this product?",
    message: "This will permanently remove the product and all its data. This action cannot be undone.",
    confirm: "Delete",
    confirmClass: "btn !text-[12.5px] flex-1 u-background-color-danger-600_color-fff",
  },
};

export const ProductConfirmModal = ({
  kind,
  onClose,
  onConfirm,
}: {
  kind: "archive" | "delete" | null;
  onClose: () => void;
  onConfirm: () => void;
}) => {
  const id = useId();
  // Keep the last dialog's copy on screen while it fades out.
  const [shown, setShown] = useState(kind);
  if (kind && kind !== shown) setShown(kind);
  const copy = PRODUCT_CONFIRM[shown ?? "archive"];
  return (
    <Modal
      open={!!kind}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[360px] p-6 flex flex-col items-center text-center"
    >
      <span className={`grid place-items-center size-11 rounded-full mb-4 ${copy.tint}`}>
        <i className={`${copy.icon} text-[18px]`} />
      </span>
      <p id={id} className="font-display font-bold text-[15px] mb-1">
        {copy.title}
      </p>
      <p className="text-[12.5px] mb-4 u-color-text-tertiary">{copy.message}</p>
      <div className="flex items-center gap-2 w-full">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className={copy.confirmClass} onClick={onConfirm}>
          {copy.confirm}
        </button>
      </div>
    </Modal>
  );
};
