import AmountInput from "../../components/amount-input/AmountInput";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import DatePicker from "../../components/date-picker/DatePicker";
import FieldError from "../../components/form-feedback/FieldError";
import Select from "../../components/select/Select";
import AsyncEntitySelect, { type AsyncEntityRecord } from "../../components/select/AsyncEntitySelect";
import { apiGet, apiPost } from "../../core/api/apiClient";
import { all_routes } from "../../routes/all_routes";
import { catalogUnitLabel, resolveBackendStockUnit } from "../../utils/catalogUnits";
import { useSettlementMethods } from "../../hooks/useSettlementMethods";

type Customer = { id: string; fullName: string; mobile?: string | null; phone?: string | null };
type Product = { id: number; name: string; unit?: string | null; cashPrice?: number | string; available?: boolean };
type Stock = { warehouseId: number; warehouseName?: string; quantity: number | string; stockUnit: string };
type Line = {
  key: number;
  productId: string;
  name: string;
  quantity: number;
  price: number;
  unit: string;
  warehouseId: string;
  warehouseName: string;
  inventoryQuantity: number;
  stockUnit: string;
  stockRows: Stock[];
};
type LineFieldErrors = Partial<Record<"productId" | "warehouseId" | "quantity" | "inventoryQuantity", string>>;
type FormFieldErrors = {
  customer?: string;
  items?: Record<number, LineFieldErrors>;
};

const today = () => new Date().toISOString().slice(0, 10);
const money = (v: number) => `${Math.round(v).toLocaleString("fa-IR")} ریال`;

export default function ReservationAdd() {
  const nav = useNavigate();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [date, setDate] = useState(today());
  const [description, setDescription] = useState("");
  const { methods: settlementMethods, method: settlement, setMethod: setSettlement, remainderMethods, loading: settlementLoading, error: settlementError, reload: reloadSettlement } = useSettlementMethods();
  const [remainder, setRemainder] = useState<string | null>(null);
  const [discountType, setDiscountType] = useState("percent");
  const [discountValue, setDiscountValue] = useState(0);
  const [items, setItems] = useState<Line[]>([
    {
      key: 1,
      productId: "",
      name: "",
      quantity: 1,
      price: 0,
      unit: "",
      warehouseId: "",
      warehouseName: "",
      inventoryQuantity: 1,
      stockUnit: "",
      stockRows: [],
    },
  ]);
  const [fieldErrors, setFieldErrors] = useState<FormFieldErrors>({});
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const subtotal = useMemo(() => items.reduce((s, i) => s + i.quantity * i.price, 0), [items]);
  const da =
    discountType === "percent"
      ? (subtotal * Math.min(100, Math.max(0, discountValue))) / 100
      : Math.min(subtotal, Math.max(0, discountValue));
  const total = Math.max(0, subtotal - da);

  const patch = (key: number, p: Partial<Line>) => setItems((x) => x.map((i) => (i.key === key ? { ...i, ...p } : i)));

  const clearCustomerError = () => {
    setFieldErrors((current) => (current.customer ? { ...current, customer: undefined } : current));
  };

  const clearLineError = (key: number, field: keyof LineFieldErrors) => {
    setFieldErrors((current) => {
      const currentLine = current.items?.[key];
      if (!currentLine?.[field]) return current;
      const nextLine = { ...currentLine, [field]: undefined };
      const nextItems = { ...(current.items ?? {}), [key]: nextLine };
      return { ...current, items: nextItems };
    });
  };

  const chooseProduct = async (key: number, v: string | null, entity: AsyncEntityRecord | null) => {
    clearLineError(key, "productId");
    clearLineError(key, "warehouseId");
    const p = entity as Product | null;
    if (!v || !p) {
      patch(key, {
        productId: "",
        name: "",
        unit: "",
        stockRows: [],
        warehouseId: "",
        warehouseName: "",
        stockUnit: "",
      });
      return;
    }

    patch(key, {
      productId: String(p.id),
      name: p.name,
      unit: p.unit || "",
      price: Number(p.cashPrice || 0),
      stockRows: [],
      warehouseId: "",
      warehouseName: "",
      stockUnit: p.unit || "",
    });

    try {
      const response = await apiGet<Stock[]>("/sales/reservation-stock", { productId: p.id });
      const rows = Array.isArray(response) ? response : [];
      patch(key, { stockRows: rows, stockUnit: resolveBackendStockUnit(rows, p.unit || "") });
    } catch (e) {
      setError(e instanceof Error ? e.message : "دریافت موجودی کالا ناموفق بود.");
    }
  };

  const chooseWarehouse = (key: number, v: string | null) => {
    clearLineError(key, "warehouseId");
    const line = items.find((i) => i.key === key);
    const row = line?.stockRows.find((s) => String(s.warehouseId) === v);
    patch(
      key,
      row
        ? {
            warehouseId: String(row.warehouseId),
            warehouseName: row.warehouseName || "",
            stockUnit: row.stockUnit,
            inventoryQuantity: 1,
          }
        : {
            warehouseId: "",
            warehouseName: "",
            stockUnit: resolveBackendStockUnit(line?.stockRows || [], line?.unit || ""),
          },
    );
  };

  const add = () =>
    setItems((x) => [
      ...x,
      {
        key: Math.max(0, ...x.map((i) => i.key)) + 1,
        productId: "",
        name: "",
        quantity: 1,
        price: 0,
        unit: "",
        warehouseId: "",
        warehouseName: "",
        inventoryQuantity: 1,
        stockUnit: "",
        stockRows: [],
      },
    ]);

  const remove = (key: number) => {
    setItems((x) => (x.length > 1 ? x.filter((i) => i.key !== key) : x));
    setFieldErrors((current) => {
      if (!current.items?.[key]) return current;
      const nextItems = { ...current.items };
      delete nextItems[key];
      return { ...current, items: nextItems };
    });
  };

  const validate = () => {
    const next: FormFieldErrors = {};
    const lineErrors: Record<number, LineFieldErrors> = {};

    if (!customer) next.customer = "مشتری را انتخاب کنید.";

    const selectedLines = items.filter((item) => Boolean(item.productId));
    if (!selectedLines.length) {
      const first = items[0];
      if (first) lineErrors[first.key] = { productId: "حداقل یک کالا را انتخاب کنید." };
    } else {
      selectedLines.forEach((item) => {
        const row: LineFieldErrors = {};
        if (!item.warehouseId) row.warehouseId = "انبار را انتخاب کنید.";
        if (!(Number(item.quantity) > 0)) row.quantity = "تعداد فروش باید بیشتر از صفر باشد.";
        if (!(Number(item.inventoryQuantity) > 0)) {
          row.inventoryQuantity = `مقدار ${catalogUnitLabel(item.stockUnit || item.unit)} باید بیشتر از صفر باشد.`;
        }
        if (Object.keys(row).length) lineErrors[item.key] = row;
      });
    }

    if (Object.keys(lineErrors).length) next.items = lineErrors;
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (next: "draft" | "pending_accounting") => {
    if (settlementLoading || !settlementMethods.some(method => method.value === settlement)) return setError("روش تسویه معتبر را انتخاب کنید.");
    setError("");
    if (!validate() || !customer) return;

    const valid = items.filter((i) => i.productId && i.warehouseId && i.quantity > 0 && i.inventoryQuantity > 0);
    setSaving(true);
    try {
      await apiPost("/sales/reservations", {
        customerId: customer.id,
        customerName: customer.fullName,
        customerPhone: customer.mobile || customer.phone || null,
        reservationDate: date,
        description: description.trim() || null,
        items: valid.map((i) => ({
          productId: Number(i.productId),
          name: i.name,
          quantity: Number(i.quantity),
          price: Number(i.price),
          unit: i.unit || undefined,
          warehouseId: Number(i.warehouseId),
          warehouseName: i.warehouseName,
          inventoryQuantity: Number(i.inventoryQuantity),
          stockUnit: i.stockUnit,
        })),
        discountType,
        discountValue,
        settlementMethod: settlement,
        remainderMethod: settlement === "credit" ? remainder : null,
        status: next,
      });
      nav(all_routes.reservationsList);
    } catch (e) {
      setError(e instanceof Error ? e.message : "ثبت رزرو ناموفق بود.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <main dir="rtl" className="p-4 lg:p-6 w-full mx-auto max-w-full space-y-4">
        <div className="flex items-center gap-3">
          <Link to={all_routes.reservationsList} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">ایجاد رزرو کالا</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">رزرو موجودی برای مشتری</p>
          </div>
        </div>

        {error ? <div className="surface-card p-3 text-[12.5px] u-color-color-danger-600">{error}</div> : null}
        {settlementError ? <div role="alert" className="surface-card p-3 text-[12.5px] space-y-2"><p>{settlementError}</p><button type="button" className="btn btn-outline" onClick={reloadSettlement}>دریافت دوباره روش‌های تسویه</button></div> : null}

        <div className="w-full min-w-0">
          <div className="space-y-4">
            <section className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">اطلاعات رزرو</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="field-label">تاریخ رزرو</label>
                  <DatePicker dateFormat="Y-m-d" value={date} onChange={(_d, v) => setDate(v)} />
                </div>
                <div>
                  <label className="field-label">روش تسویه</label>
                  <Select
                    inputId="reserve-pay"
                    options={settlementMethods}
                    value={settlement || null}
                    onChange={(v) => { setSettlement(v || ""); setRemainder(null); }}
                    isDisabled={saving || settlementLoading || !settlementMethods.length}
                    placeholder={settlementLoading ? "در حال دریافت…" : "انتخاب روش تسویه"}
                  />
                </div>
                {settlement === "credit" ? (
                  <div>
                    <label className="field-label" htmlFor="reserve-remainder">روش باقی‌مانده</label>
                    <Select
                      inputId="reserve-remainder"
                      options={remainderMethods}
                      value={remainder}
                      onChange={setRemainder}
                      isDisabled={saving || settlementLoading}
                    />
                  </div>
                ) : null}
              </div>
            </section>

            <section className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">مشتری</h2>
              <AsyncEntitySelect
                inputId="reserve-customer"
                entity="customer"
                value={customerId}
                onChange={(value, entity) => {
                  setCustomerId(value);
                  setCustomer((entity as Customer | null) ?? null);
                  clearCustomerError();
                }}
                placeholder="انتخاب یا جستجوی مشتری"
                isClearable
                hasError={Boolean(fieldErrors.customer)}
                aria-describedby={fieldErrors.customer ? "reserve-customer-error" : undefined}
              />
              <FieldError id="reserve-customer-error" message={fieldErrors.customer} />
            </section>

            <section className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">کالاهای رزرو</h2>
              <div className="space-y-2.5">
                {items.map((i) => {
                  const rowError = fieldErrors.items?.[i.key] ?? {};
                  const amountLabel = catalogUnitLabel(i.stockUnit || i.unit);
                  return (
                    <div
                      key={i.key}
                      className="grid grid-cols-1 xl:grid-cols-[1.2fr_1fr_90px_110px_110px_38px] gap-2 items-end p-3 rounded-lg u-background-surface-sunken"
                    >
                      <div>
                        <label className="field-label">کالا</label>
                        <AsyncEntitySelect
                          inputId={`reserve-product-${i.key}`}
                          entity="product" showProductStock
                          value={i.productId || null}
                          onChange={(v, entity) => void chooseProduct(i.key, v, entity)}
                          placeholder="انتخاب یا جستجوی کالا"
                          isClearable
                          hasError={Boolean(rowError.productId)}
                          aria-describedby={rowError.productId ? `reserve-product-${i.key}-error` : undefined}
                        />
                        <FieldError id={`reserve-product-${i.key}-error`} message={rowError.productId} />
                      </div>

                      <div>
                        <label className="field-label">انبار</label>
                        <Select
                          inputId={`reserve-warehouse-${i.key}`}
                          options={i.stockRows.map((s) => ({
                            value: String(s.warehouseId),
                            label: `${s.warehouseName || `انبار ${s.warehouseId}`} · موجودی ${Number(s.quantity).toLocaleString("fa-IR")} ${catalogUnitLabel(s.stockUnit, "")}`.trim(),
                          }))}
                          value={i.warehouseId || null}
                          onChange={(v) => chooseWarehouse(i.key, v)}
                          placeholder={i.productId ? "انتخاب انبار" : "ابتدا کالا"}
                          isDisabled={!i.productId}
                          hasError={Boolean(rowError.warehouseId)}
                          aria-describedby={rowError.warehouseId ? `reserve-warehouse-${i.key}-error` : undefined}
                        />
                        <FieldError id={`reserve-warehouse-${i.key}-error`} message={rowError.warehouseId} />
                      </div>

                      <div>
                        <label className="field-label">تعداد فروش</label>
                        <input
                          type="number"
                          min="0.001"
                          step="any"
                          className={`field-control w-full ${rowError.quantity ? "!border-danger-500" : ""}`}
                          value={i.quantity === 0 ? "" : i.quantity}
                          aria-invalid={Boolean(rowError.quantity) || undefined}
                          aria-describedby={rowError.quantity ? `reserve-quantity-${i.key}-error` : undefined}
                          onChange={(e) => {
                            clearLineError(i.key, "quantity");
                            patch(i.key, { quantity: Number(e.target.value) });
                          }}
                        />
                        <FieldError id={`reserve-quantity-${i.key}-error`} message={rowError.quantity} />
                      </div>

                      <div>
                        <label className="field-label">{amountLabel}</label>
                        <input
                          type="number"
                          min="0.001"
                          step="any"
                          className={`field-control w-full ${rowError.inventoryQuantity ? "!border-danger-500" : ""}`}
                          value={i.inventoryQuantity === 0 ? "" : i.inventoryQuantity}
                          aria-invalid={Boolean(rowError.inventoryQuantity) || undefined}
                          aria-describedby={rowError.inventoryQuantity ? `reserve-inventory-${i.key}-error` : undefined}
                          onChange={(e) => {
                            clearLineError(i.key, "inventoryQuantity");
                            patch(i.key, { inventoryQuantity: Number(e.target.value) });
                          }}
                        />
                        <FieldError id={`reserve-inventory-${i.key}-error`} message={rowError.inventoryQuantity} />
                      </div>

                      <div>
                        <label className="field-label">قیمت (ریال)</label>
                        <AmountInput
                          min="0"
                          className="field-control w-full"
                          value={i.price === 0 ? "" : i.price}
                          onValueChange={(rawValue) => patch(i.key, { price: Number(rawValue) })}
                        />
                      </div>

                      <button className="header-icon-btn !size-9 mb-[1px]" type="button" onClick={() => remove(i.key)}>
                        <i className="icon-x text-[13px]" />
                      </button>
                    </div>
                  );
                })}
              </div>

              <button type="button" className="btn btn-outline !text-[12px] mt-3" onClick={add}>
                <i className="icon-plus text-[12px]" />
                افزودن کالا
              </button>

              <div className="flex justify-end mt-4 pt-4 u-border-top-1px-solid-border-subtle">
                <div className="w-full sm:max-w-[380px] min-w-0 space-y-3 text-[12.5px]">
                  <div className="flex items-center justify-between gap-4 min-w-0">
                    <span className="u-color-text-tertiary shrink-0">جمع جزء</span>
                    <b className="min-w-0 text-left" dir="ltr">
                      {money(subtotal)}
                    </b>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 min-w-0">
                    <div className="min-w-0">
                      <label className="field-label">نوع تخفیف</label>
                      <Select
                        className="w-full !min-w-0"
                        inputId="reserve-discount"
                        options={[
                          { value: "percent", label: "درصد تخفیف" },
                          { value: "amount", label: "مبلغ تخفیف" },
                        ]}
                        value={discountType}
                        onChange={(v) => setDiscountType(v || "percent")}
                      />
                    </div>
                    <div className="min-w-0">
                      <label className="field-label">{discountType === "percent" ? "درصد تخفیف" : "مبلغ تخفیف (ریال)"}</label>
                      <AmountInput
                        grouping={discountType !== "percent"}
                        min="0"
                        max={discountType === "percent" ? 100 : undefined}
                        step="any"
                        dir="ltr"
                        className="field-control w-full min-w-0 text-left"
                        value={discountValue === 0 ? "" : discountValue}
                        onValueChange={(rawValue) => setDiscountValue(Number(rawValue))}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 min-w-0 text-[14px] pt-3 u-border-top-1px-solid-border-subtle">
                    <b className="shrink-0">مجموع</b>
                    <b className="u-color-color-primary-700 min-w-0 text-left" dir="ltr">
                      {money(total)}
                    </b>
                  </div>
                </div>
              </div>
            </section>

            <section className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">یادداشت‌ها</h2>
              <textarea
                className="field-control w-full resize-none"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="توضیحات رزرو…"
              />
            </section>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <Link to={all_routes.reservationsList} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex flex-wrap gap-2">
            <button disabled={saving} type="button" className="btn btn-outline !text-[12.5px]" onClick={() => void submit("draft")}>
              ذخیره پیش‌نویس
            </button>
            <button disabled={saving} type="button" className="btn btn-primary !text-[12.5px]" onClick={() => void submit("pending_accounting")}>
              ثبت و ارسال به حسابداری
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
