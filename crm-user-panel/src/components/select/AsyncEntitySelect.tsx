import { useEffect, useMemo, useRef, useState } from "react";
import AsyncReactSelect from "react-select/async";
import { catalogUnitLabel } from "../../utils/catalogUnits";
import { apiGet } from "../../core/api/apiClient";
import {
  baseSelectProps,
  selectClassName,
  selectComponents,
  type SelectOption,
} from "./selectConfig";

export type AsyncEntityKind = "customer" | "product" | "factory" | "user";

type CustomerEntity = {
  id: string;
  fullName: string;
  mobile?: string | null;
  phone?: string | null;
};

type ProductEntity = {
  id: number;
  name: string;
  unit?: string | null;
  cashPrice?: number | string;
  creditPrice?: number | string;
  available?: boolean;
  stock?: { quantity: number; stockUnit: string }[];
};

type FactoryEntity = {
  id: number;
  name: string;
};

type UserEntity = {
  id: string;
  firstName?: string | null;
  familyName?: string | null;
  jobTitle?: string | null;
  mobile?: string | null;
};

export type AsyncEntityRecord = CustomerEntity | ProductEntity | FactoryEntity | UserEntity;

type EntityOption = SelectOption & { entity?: AsyncEntityRecord };

type CustomerPage = { data?: CustomerEntity[] };
type ProductPage = { data?: ProductEntity[] };

export type ProductSearchFilters = { categoryId?: string; design?: string; size?: string; warehouseId?: string };

export type AsyncEntitySelectProps = {
  productFilters?: ProductSearchFilters;
  onLoadError?: (message: string) => void;
  entity: AsyncEntityKind;
  showProductStock?: boolean;
  value?: string | null;
  onChange?: (value: string | null, entity: AsyncEntityRecord | null) => void;
  placeholder?: string;
  isClearable?: boolean;
  isDisabled?: boolean;
  hasError?: boolean;
  className?: string;
  inputId?: string;
  name?: string;
  selectedLabel?: string | null;
  extraOptions?: SelectOption[];
  "aria-label"?: string;
  "aria-describedby"?: string;
};

const optionFromEntity = (entity: AsyncEntityKind, row: AsyncEntityRecord): EntityOption => {
  if (entity === "customer") {
    const customer = row as CustomerEntity;
    const contact = customer.mobile || customer.phone;
    return {
      value: customer.id,
      label: `${customer.fullName || "بدون نام"}${contact ? ` · ${contact}` : ""}`,
      entity: customer,
    };
  }

  if (entity === "product") {
    const product = row as ProductEntity;
    return { value: String(product.id), label: product.name || `کالا ${product.id}`, entity: product };
  }

  if (entity === "factory") {
    const factory = row as FactoryEntity;
    return { value: String(factory.id), label: factory.name || `کارخانه ${factory.id}`, entity: factory };
  }

  const user = row as UserEntity;
  const name = `${user.firstName || ""} ${user.familyName || ""}`.trim() || user.mobile || "کاربر";
  return { value: String(user.id), label: user.jobTitle ? `${name} · ${user.jobTitle}` : name, entity: user };
};

const fetchOptions = async (entity: AsyncEntityKind, inputValue: string, includeStock = false, filters?: ProductSearchFilters): Promise<EntityOption[]> => {
  const q = inputValue.trim() || undefined;

  if (entity === "customer") {
    const response = await apiGet<CustomerPage>("/customers", { page: 1, limit: 10, q });
    return (Array.isArray(response?.data) ? response.data : []).map((row) => optionFromEntity(entity, row));
  }

  if (entity === "product") {
    const response = await apiGet<ProductPage>("/catalog/products", {
      page: 1,
      limit: 10,
      q,
      available: true,
      includeStock: includeStock || undefined,
      categoryId: filters?.categoryId, design: filters?.design, size: filters?.size, warehouseId: filters?.warehouseId,
    });
    return (Array.isArray(response?.data) ? response.data : []).map((row) => optionFromEntity(entity, row));
  }

  if (entity === "factory") {
    const response = await apiGet<FactoryEntity[]>("/catalog/factories", { q, limit: 10 });
    return (Array.isArray(response) ? response : []).map((row) => optionFromEntity(entity, row));
  }

  const response = await apiGet<UserEntity[]>("/users/options", { q, limit: 10 });
  return (Array.isArray(response) ? response : []).map((row) => optionFromEntity(entity, row));
};

const AsyncEntitySelect = ({
  entity,
  showProductStock = false,
  productFilters,
  onLoadError,
  value,
  onChange,
  placeholder = "انتخاب",
  hasError = false,
  className = "",
  selectedLabel,
  extraOptions = [],
  ...rest
}: AsyncEntitySelectProps) => {
  const [selected, setSelected] = useState<EntityOption | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const requestVersion = useRef(0);
  const timerRef = useRef<number | null>(null);
  const pendingResolveRef = useRef<((options: EntityOption[]) => void) | null>(null);

  const displayedSelection: EntityOption | null = value === undefined ? selected : !value ? null
    : selected?.value === value ? selected
      : selectedLabel ? { value, label: selectedLabel } : null;

  useEffect(
    () => () => {
      requestVersion.current += 1;
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      pendingResolveRef.current?.([]);
    },
    [],
  );

  const loadOptions = useMemo(
    () =>
      (inputValue: string) =>
        new Promise<EntityOption[]>((resolve) => {
          const version = ++requestVersion.current;
          if (timerRef.current !== null) window.clearTimeout(timerRef.current);
          pendingResolveRef.current?.([]);
          pendingResolveRef.current = resolve;
          timerRef.current = window.setTimeout(async () => {
            try {
              const loaded = await fetchOptions(entity, inputValue, showProductStock, productFilters);
              if (version !== requestVersion.current) { resolve([]); return; }
              onLoadError?.("");
              const extras = extraOptions.map((option) => ({ ...option } as EntityOption));
              resolve([...extras, ...loaded.filter((option) => !extras.some((extra) => extra.value === option.value))]);
            } catch (error) {
              if (version === requestVersion.current) onLoadError?.(error instanceof Error ? error.message : "جستجوی محصول ناموفق بود.");
              resolve([]);
            } finally {
              if (version === requestVersion.current) { pendingResolveRef.current = null; timerRef.current = null; }
            }
          }, inputValue.trim() ? 250 : 0);
        }),
    [entity, extraOptions, showProductStock, productFilters, onLoadError],
  );

  return (
    <AsyncReactSelect<EntityOption, false>
      {...baseSelectProps}
      {...rest}
      components={selectComponents}
      formatOptionLabel={(option, { context }) => {
        const product = option.entity as ProductEntity | undefined;
        if (!showProductStock || entity !== "product" || context !== "menu" || !product?.stock) return option.label;
        const stock = product.stock.length ? product.stock.map(row =>
          `${row.quantity.toLocaleString("fa-IR")} ${catalogUnitLabel(row.stockUnit, row.stockUnit)}`
        ).join("، ") : "۰";
        return <span className="flex min-w-0 flex-wrap items-center justify-between gap-2"><span className="min-w-0 flex-1 basis-32 break-words whitespace-normal" title={option.label}>{option.label}</span><span className="shrink-0 whitespace-nowrap text-[11px]">موجودی انبار: {stock}</span></span>;
      }}
      className={selectClassName(hasError, className)}
      cacheOptions
      defaultOptions
      loadOptions={loadOptions}
      value={displayedSelection}
      placeholder={menuOpen ? "جستجو" : placeholder}
      controlShouldRenderValue={!menuOpen}
      onMenuOpen={() => setMenuOpen(true)}
      onMenuClose={() => setMenuOpen(false)}
      isSearchable
      noOptionsMessage={({ inputValue }) => (inputValue.trim() ? "نتیجه‌ای پیدا نشد" : "موردی برای نمایش نیست")}
      loadingMessage={() => "در حال جستجو…"}
      aria-invalid={hasError || undefined}
      onChange={(option) => {
        const next = option ?? null;
        setSelected(next);
        onChange?.(next?.value ?? null, next?.entity ?? null);
      }}
    />
  );
};

export default AsyncEntitySelect;
