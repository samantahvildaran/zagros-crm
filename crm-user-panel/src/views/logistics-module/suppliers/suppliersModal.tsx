import { useId, useState, type ChangeEvent } from "react";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import FilterRangeSlider from "../../../components/filter-drawer/FilterRangeSlider";
import {
  TAG_ACTIVE_BG,
  toggleButtonStyle,
  type FilterDrawerState,
} from "../../../components/filter-drawer/useFilterDrawer";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import {
  FORM_CATEGORIES,
  FORM_TERMS,
  ORDER_BADGE,
  SAMPLE_ORDERS,
  STATUS_BADGE,
  SUPPLIER_STATUS_LABEL,
  SUPPLIER_FILTERS,
  type Supplier,
} from "./suppliersData";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT = "filter-check size-4 rounded u-accent-color-color-primary-600";
const supplierStatusLabel = (status: string) =>
  SUPPLIER_STATUS_LABEL[status as keyof typeof SUPPLIER_STATUS_LABEL] ?? status;
const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const options = (values: string[]) => values.map((value) => ({ value, label: value }));

const ModalHeader = ({ id, title, onClose }: { id: string; title: string; onClose: () => void }) => (
  <div className="flex items-center justify-between mb-4">
    <h2 id={id} className="font-display font-bold text-[15px]">
      {title}
    </h2>
    <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
      <i className="icon-x text-[16px]" />
    </button>
  </div>
);

// Keeps the last supplier on screen while a modal fades out.
const useShown = (supplier: Supplier | null) => {
  const [shown, setShown] = useState(supplier);
  if (supplier && supplier !== shown) setShown(supplier);
  return shown;
};

export type SupplierFormValues = { name: string; email: string; phone: string; category: string; terms: string };

// The company name is required; Add appends a card and Edit saves it.
export const SupplierFormModal = ({
  open,
  supplier,
  onClose,
  onSave,
}: {
  open: boolean;
  // The supplier being edited; null to add one.
  supplier: Supplier | null;
  onClose: () => void;
  onSave: (values: SupplierFormValues) => void;
}) => {
  const id = useId();
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [category, setCategory] = useState(FORM_CATEGORIES[0]);
  const [terms, setTerms] = useState(FORM_TERMS[0]);
  const [showError, setShowError] = useState(false);
  const [editing, setEditing] = useState(false);

  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setEditing(!!supplier);
      setForm(
        supplier
          ? { name: supplier.name, email: supplier.email, phone: supplier.phone === "—" ? "" : supplier.phone }
          : { name: "", email: "", phone: "" },
      );
      setCategory(supplier?.category ?? FORM_CATEGORIES[0]);
      setTerms(supplier?.terms ?? FORM_TERMS[0]);
      setShowError(false);
    }
  }

  const categories = FORM_CATEGORIES.includes(category) ? FORM_CATEGORIES : [...FORM_CATEGORIES, category];
  const set = (field: keyof typeof form) => (event: ChangeEvent<HTMLInputElement>) =>
    setForm((current) => ({ ...current, [field]: event.target.value }));

  const submit = () => {
    const name = form.name.trim();
    setShowError(!name);
    if (!name) return;
    onSave({ name, email: form.email.trim(), phone: form.phone.trim(), category, terms });
  };

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[400px] p-5">
      <ModalHeader id={`${id}-title`} title={editing ? "ویرایش تأمین‌کننده" : "افزودن تأمین‌کننده"} onClose={onClose} />
      <div className="space-y-3.5">
        <div>
          <label className={LABEL} htmlFor={`${id}-name`}>
            نام شرکت <span className="u-color-color-danger-600">*</span>
          </label>
          <input
            id={`${id}-name`}
            type="text"
            placeholder="مثلاً قطعات نوآور"
            className="w-full field-control"
            aria-invalid={showError || undefined}
            aria-describedby={`${id}-name-error`}
            value={form.name}
            onChange={set("name")}
          />
          <p
            id={`${id}-name-error`}
            className={`${showError ? "" : "hidden "}text-[11px] mt-1 u-color-color-danger-600`}
          >
            نام شرکت الزامی است.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={LABEL} htmlFor={`${id}-email`}>
              ایمیل تماس
            </label>
            <input
              id={`${id}-email`}
              type="email"
              placeholder="contact@example.com"
              className="w-full field-control"
              value={form.email}
              onChange={set("email")}
            />
          </div>
          <div>
            <label className={LABEL} htmlFor={`${id}-phone`}>
              تلفن
            </label>
            <input
              id={`${id}-phone`}
              type="text"
              placeholder="+1 (555) 000-0000"
              className="w-full field-control"
              value={form.phone}
              onChange={set("phone")}
            />
          </div>
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-category`}>
            دسته‌بندی
          </label>
          <Select
            inputId={`${id}-category`}
            options={options(categories)}
            value={category}
            onChange={(value) => setCategory(value ?? FORM_CATEGORIES[0])}
          />
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-terms`}>
            شرایط پرداخت
          </label>
          <Select
            inputId={`${id}-terms`}
            options={options(FORM_TERMS)}
            value={terms}
            onChange={(value) => setTerms(value ?? FORM_TERMS[0])}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={submit}>
          {editing ? "ذخیره تغییرات" : "افزودن تأمین‌کننده"}
        </button>
      </div>
    </Modal>
  );
};

export const SupplierProfileModal = ({
  supplier: current,
  onClose,
  onEdit,
}: {
  supplier: Supplier | null;
  onClose: () => void;
  onEdit: (supplier: Supplier) => void;
}) => {
  const id = useId();
  const supplier = useShown(current);
  const stats: [string, string][] = supplier
    ? [
        ["امتیاز", supplier.rating === null ? "–" : supplier.rating.toFixed(1)],
        ["سفارش‌ها", supplier.orders.toLocaleString("fa-IR")],
        ["مجموع خرید", supplier.spend],
      ]
    : [];

  return (
    <Modal open={!!current} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[440px] p-5">
      <ModalHeader id={`${id}-title`} title="پروفایل تأمین‌کننده" onClose={onClose} />
      <div className="flex items-center gap-3 mb-4">
        <span
          className={`grid place-items-center size-12 rounded-lg shrink-0 ${supplier?.solid ?? "badge-solid-primary"}`}
        >
          <i className={`${supplier?.icon ?? "icon-truck"} text-[20px]`} />
        </span>
        <div className="min-w-0">
          <p className="text-[14.5px] font-bold truncate">{supplier?.name}</p>
          <p className="text-[11.5px] u-color-text-tertiary">
            {supplier ? `${supplier.category} · ${supplier.country}` : ""}
          </p>
        </div>
        {supplier && (
          <span className={`ms-auto badge-soft shrink-0 ${STATUS_BADGE[supplier.status]}`}>{SUPPLIER_STATUS_LABEL[supplier.status]}</span>
        )}
      </div>
      <div className="grid grid-cols-3 gap-2.5 mb-4">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-lg p-2.5 text-center u-background-surface-sunken">
            <p className="text-[15px] font-display font-bold">{value}</p>
            <p className="text-[10px] mt-0.5 u-color-text-tertiary">{label}</p>
          </div>
        ))}
      </div>
      <div className="space-y-2.5 text-[12.5px]">
        <div className="flex items-center justify-between">
          <span className="u-color-text-tertiary">ایمیل تماس</span>
          <span className="font-medium">{supplier?.email}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="u-color-text-tertiary">تلفن</span>
          <span className="font-medium">{supplier?.phone}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="u-color-text-tertiary">شرایط پرداخت</span>
          <span className="font-medium">{supplier?.terms}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="u-color-text-tertiary">تحویل به‌موقع</span>
          <span className="font-medium u-color-color-success-600">
            {supplier?.onTime === null || !supplier ? "–" : `${supplier.onTime.toLocaleString("fa-IR")}٪`}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1" onClick={onClose}>
          بستن
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] flex-1"
          onClick={() => supplier && onEdit(supplier)}
        >
          <i className="icon-edit text-[13px]" />
          ویرایش تأمین‌کننده
        </button>
      </div>
    </Modal>
  );
};

export const SupplierOrdersModal = ({
  supplier: current,
  onClose,
}: {
  supplier: Supplier | null;
  onClose: () => void;
}) => {
  const id = useId();
  const supplier = useShown(current);
  return (
    <Modal
      open={!!current}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[460px] !p-0 overflow-hidden"
    >
      <div className="flex items-center justify-between p-5 pb-3.5">
        <div className="min-w-0">
          <h2 id={`${id}-title`} className="font-display font-bold text-[15px] truncate">
            {supplier?.name ?? "تأمین‌کننده"}
          </h2>
          <p className="text-[11.5px] u-color-text-tertiary mt-0.5">
            {supplier ? `${supplier.orders.toLocaleString("fa-IR")} سفارش · ${supplier.spend} مجموع خرید` : ""}
          </p>
        </div>
        <button type="button" className="header-icon-btn shrink-0" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="divide-y divide-[var(--border-subtle)] max-h-[360px] overflow-y-auto">
        {SAMPLE_ORDERS.map((order) => (
          <div key={order.po} className="flex items-center gap-3 px-5 py-2.5">
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-semibold truncate">{order.po}</p>
              <p className="text-[10.5px] u-color-text-tertiary">
                {order.date} · {order.items.toLocaleString("fa-IR")} متر
              </p>
            </div>
            <span className={`badge-soft ${ORDER_BADGE[order.status] ?? "badge-neutral"} shrink-0`}>
              {order.status}
            </span>
            <span className="text-[12px] font-semibold shrink-0 w-14 text-end">{order.amount}</span>
          </div>
        ))}
      </div>
      <div className="p-3.5">
        <button type="button" className="btn btn-outline w-full justify-center !text-[12.5px]" onClick={onClose}>
          بستن
        </button>
      </div>
    </Modal>
  );
};

export const SuppliersFilterDrawer = ({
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
  <FilterDrawer open={open} onClose={onClose} filters={filters} resultCount={resultCount}>
    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-toggle-right text-[12px]" />
        وضعیت تأمین‌کننده
      </p>
      <div className="grid grid-cols-2 gap-2">
        {SUPPLIER_FILTERS.checks.Status.options.map((status) => (
          <label key={status} className={CHECK_LABEL}>
            <input
              type="checkbox"
              className={CHECK_INPUT}
              checked={filters.isChecked("Status", status)}
              onChange={() => filters.toggleCheck("Status", status)}
            />
            {supplierStatusLabel(status)}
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
        options={options(SUPPLIER_FILTERS.selects.category.options)}
        value={filters.values.selects.category}
        onChange={(value) => filters.setSelect("category", value ?? "همه دسته‌بندی‌ها")}
      />
    </div>

    <FilterRangeSlider
      label="امتیاز"
      icon="icon-star"
      min={SUPPLIER_FILTERS.ranges.rating.min}
      max={SUPPLIER_FILTERS.ranges.rating.max}
      step={0.1}
      decimals={1}
      value={filters.values.ranges.rating}
      onChange={(value) => filters.setRange("rating", value)}
      fillClass="left-[60%] right-[0%] bg-[var(--color-primary-500)]"
      minHandleClass="left-[60%] bg-[var(--color-primary-600)] [touch-action:none]"
    />

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-globe text-[12px]" />
        منطقه
      </p>
      <div className="flex flex-wrap gap-1.5">
        {SUPPLIER_FILTERS.tags.options.map((tag, index) => {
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
