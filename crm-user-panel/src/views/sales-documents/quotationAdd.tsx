import AmountInput from "../../components/amount-input/AmountInput";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import DatePicker from "../../components/date-picker/DatePicker";
import Select from "../../components/select/Select";
import AsyncEntitySelect, { type AsyncEntityRecord } from "../../components/select/AsyncEntitySelect";
import { apiGet, apiPost, apiPatch } from "../../core/api/apiClient";
import { all_routes } from "../../routes/all_routes";
import { catalogUnitLabel, resolveBackendStockUnit } from "../../utils/catalogUnits";
import { formatRialAmount } from "../../utils/currency";
import { useSettlementMethods } from "../../hooks/useSettlementMethods";
import { canReviseQuote, quoteCreditAllocation, quoteItemsError } from "../../utils/quoteWorkflow";
import { useQuoteProductCategories } from "../../hooks/useQuoteProductCategories";
import QuoteProductPicker from "../../components/sales-document-details/QuoteProductPicker";
import type { ApiSalesQuote } from "../management-module/invoices/customerInvoicesData";

type Customer = { id: string; fullName: string; mobile?: string | null; phone?: string | null };
type Product = { id: number; name: string; unit?: string | null; cashPrice?: number | string; creditPrice?: number | string; available?: boolean; stock?: Array<{ quantity: number; stockUnit: string }> };
type Stock = { warehouseId: number; warehouseName?: string; quantity: number | string; stockUnit?: string | null };
type LineItem = { key: number; productId: string; name: string; quantity: number; price: number; unit: string; stockUnit: string };

const today = () => new Date().toISOString().slice(0, 10);

const QuotationAdd = () => {
  const navigate = useNavigate();
  const productCategories = useQuoteProductCategories();
  const { id } = useParams();
  const [params] = useSearchParams();
  const sourceRequestId = id ? null : params.get("requestId");
  const sourceReservationId = id || sourceRequestId ? null : params.get("reservationId");
  const returnPath = sourceReservationId && /^\d+$/.test(sourceReservationId)
    ? `/reservation-details/${sourceReservationId}` : all_routes.customerInvoices;
  const [initialLoading, setInitialLoading] = useState(Boolean(id || sourceRequestId || sourceReservationId));
  const [initialError, setInitialError] = useState("");
  const [approvalMode, setApprovalMode] = useState("");
  const [credit, setCredit] = useState<{ limit: number; available: number } | null>(null);
  const [creditLoading, setCreditLoading] = useState(false);
  const [creditError, setCreditError] = useState("");
  const [creditRetry, setCreditRetry] = useState(0);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [quoteDate, setQuoteDate] = useState(today());
  const [description, setDescription] = useState("");
  const [discountType, setDiscountType] = useState("percent");
  const [discountValue, setDiscountValue] = useState(0);
  const { methods: settlementMethods, method: settlementMethod, setMethod: setSettlementMethod, remainderMethods, loading: settlementLoading, error: settlementError, reload: reloadSettlement } = useSettlementMethods();
  const [remainderMethod, setRemainderMethod] = useState<string | null>(null);
  const [items, setItems] = useState<LineItem[]>([{ key: 1, productId: "", name: "", quantity: 1, price: 0, unit: "", stockUnit: "" }]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    apiGet<{ quoteApprovalMode?: string }>("/dashboard-settings").then(settings => {
      if (active) setApprovalMode(settings.quoteApprovalMode || "");
    }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!id) return;
    let active = true;
    setInitialLoading(true); setInitialError("");
    apiGet<ApiSalesQuote>(`/sales/quotes/${encodeURIComponent(id)}`).then(quote => {
      if (!active) return;
      if (quote.archivedAt) throw new Error("ابتدا پیش‌فاکتور را از بایگانی بازگردانید.");
      if (!canReviseQuote(quote.status)) throw new Error("پیش‌فاکتور ارسال‌شده قابل ویرایش نیست.");
      setCustomerId(quote.customerId);
      setCustomer(quote.customerId ? { id: quote.customerId, fullName: quote.customerName, phone: quote.customerPhone } : null);
      setQuoteDate(quote.quoteDate); setDescription(quote.description || "");
      setItems(quote.items.map((item, index) => ({ ...item, key: index + 1, productId: String(item.productId), unit: item.unit || "", stockUnit: item.unit || "", quantity: Number(item.quantity), price: Number(item.price) })));
      setDiscountType(quote.discountType); setDiscountValue(Number(quote.discountValue));
      setSettlementMethod(quote.settlementMethod); setRemainderMethod(quote.remainderMethod);
    }).catch(reason => { if (active) setInitialError(reason instanceof Error ? reason.message : "دریافت پیش‌فاکتور ناموفق بود."); })
      .finally(() => { if (active) setInitialLoading(false); });
    return () => { active = false; };
  }, [id, setSettlementMethod]);

  useEffect(() => {
    if (!sourceRequestId) return;
    let active = true;
    setInitialLoading(true); setInitialError("");
    (async () => {
      if (!/^\d+$/.test(sourceRequestId) || Number(sourceRequestId) <= 0) throw new Error("شناسه درخواست کالا معتبر نیست.");
      const request = await apiGet<{ id: number; status: string; customerId?: string; customerName: string; factory?: string; province?: string; city?: string; items: Array<{ productId?: number; id?: number; product?: string; quantity?: number }> }>(`/product-requests/${sourceRequestId}`);
      if (request.status !== "approved") throw new Error("فقط درخواست تأییدشده قابل تبدیل به پیش‌فاکتور است.");
      const rows = await Promise.all(request.items.map(async (row, index) => {
        let product: Product | undefined;
        const productId = Number(row.productId || row.id);
        if (productId > 0) {
          try { product = await apiGet<Product>(`/catalog/products/${productId}`); } catch { /* Try the original product name below. */ }
        }
        if (!product && row.product) {
          const matches = await apiGet<{ data: Product[] }>("/catalog/products", { q: row.product, available: true, limit: 20 });
          product = matches.data?.find(item => item.name === row.product);
        }
        if (!product || product.available === false) throw new Error(`کالای «${row.product || productId}» در کاتالوگ فعال یافت نشد؛ ابتدا درخواست را بررسی کنید.`);
        return { key: index + 1, productId: String(product.id), name: product.name, quantity: Number(row.quantity) > 0 ? Number(row.quantity) : 1, price: Number(product.cashPrice || 0), unit: product.unit || "", stockUnit: product.unit || "" };
      }));
      if (!active) return;
      setItems(rows);
      setCustomerId(request.customerId || null);
      setCustomer(request.customerId ? { id: request.customerId, fullName: request.customerName } : null);
      setDescription([`درخواست کالا ${request.id}`, request.factory, request.province, request.city].filter(Boolean).join(" | "));
    })().catch(reason => { if (active) setInitialError(reason instanceof Error ? reason.message : "دریافت درخواست ناموفق بود."); })
      .finally(() => { if (active) setInitialLoading(false); });
    return () => { active = false; };
  }, [sourceRequestId]);

  // An approved reservation is previewed in the existing quotation form.
  // Nothing is created or converted until the user explicitly confirms below.
  useEffect(() => {
    if (!sourceReservationId) return;
    let active = true;
    setInitialLoading(true); setInitialError("");
    (async () => {
      if (!/^\d+$/.test(sourceReservationId) || Number(sourceReservationId) <= 0) {
        throw new Error("شناسه رزرو معتبر نیست.");
      }
      const reservation = await apiGet<{
        id: number; status: string; quoteId?: number | null; customerId?: string | null;
        customerName: string; customerPhone?: string | null; reservationDate: string;
        description?: string | null; discountType: string; discountValue: number;
        settlementMethod: string; remainderMethod?: string | null;
        items: Array<{ productId: number; name: string; quantity: number; price: number; unit?: string; stockUnit?: string }>;
      }>(`/sales/reservations/${encodeURIComponent(sourceReservationId)}`);
      if (reservation.status !== "approved" || reservation.quoteId) {
        throw new Error("فقط رزرو تأییدشده و تبدیل‌نشده قابل تبدیل به پیش‌فاکتور است.");
      }
      if (!reservation.customerId || !reservation.items?.length) {
        throw new Error("اطلاعات مشتری یا کالاهای رزرو کامل نیست.");
      }
      const reservationItems = reservation.items.map((item, index) => ({
        key: index + 1, productId: String(item.productId), name: item.name,
        quantity: Number(item.quantity), price: Number(item.price),
        unit: item.unit || "", stockUnit: item.stockUnit || item.unit || "",
      }));
      const itemsError = quoteItemsError(reservationItems);
      if (itemsError) throw new Error(itemsError);
      if (!active) return;
      setCustomerId(reservation.customerId);
      setCustomer({ id: reservation.customerId, fullName: reservation.customerName, phone: reservation.customerPhone });
      setQuoteDate(String(reservation.reservationDate).slice(0, 10));
      setDescription(reservation.description || "");
      setItems(reservationItems);
      setDiscountType(reservation.discountType || "percent");
      setDiscountValue(Number(reservation.discountValue || 0));
      setSettlementMethod(reservation.settlementMethod || "cash");
      setRemainderMethod(reservation.remainderMethod || null);
    })().catch(reason => { if (active) setInitialError(reason instanceof Error ? reason.message : "دریافت رزرو ناموفق بود."); })
      .finally(() => { if (active) setInitialLoading(false); });
    return () => { active = false; };
  }, [sourceReservationId, setSettlementMethod]);

  useEffect(() => {
    let active = true;
    setCredit(null); setCreditError("");
    if (!customerId || settlementMethod !== "credit") { setCreditLoading(false); return; }
    setCreditLoading(true);
    apiGet<{ data: { creditLimit?: number; creditReserved?: number; creditUsed?: number; creditAvailable?: number } }>(`/customers/${encodeURIComponent(customerId)}`)
      .then(({ data }) => {
        if (!active) return;
        if (!data) throw new Error("اطلاعات اعتبار مشتری دریافت نشد.");
        const limit = Number(data.creditLimit || 0);
        setCredit({ limit, available: Math.max(0, Number(data.creditAvailable ?? limit - Number(data.creditReserved || 0) - Number(data.creditUsed || 0))) });
      }).catch(reason => { if (active) setCreditError(reason instanceof Error ? reason.message : "دریافت اعتبار ناموفق بود."); })
      .finally(() => { if (active) setCreditLoading(false); });
    return () => { active = false; };
  }, [customerId, settlementMethod, creditRetry]);

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + Number(item.quantity || 0) * Number(item.price || 0), 0), [items]);
  const discountAmount = discountType === "percent" ? subtotal * Math.min(100, Math.max(0, discountValue)) / 100 : Math.min(subtotal, Math.max(0, discountValue));
  const total = Math.max(0, subtotal - discountAmount);
  const allocation = quoteCreditAllocation(total, credit?.available || 0);
  const creditBlocked = settlementMethod === "credit" && (creditLoading || !credit || allocation.credit <= 0 || (allocation.remainder > 0 && !remainderMethod));

  const updateItem = (key: number, patch: Partial<LineItem>) => setItems((current) => current.map((item) => item.key === key ? { ...item, ...patch } : item));
  const chooseProduct = async (key: number, value: string | null, entity: AsyncEntityRecord | null) => {
    const product = entity as Product | null;
    if (!value || !product) {
      updateItem(key, { productId: "", name: "", unit: "", stockUnit: "", price: 0 });
      return;
    }

    updateItem(key, {
      productId: String(product.id),
      name: product.name,
      unit: product.unit || "",
      stockUnit: resolveBackendStockUnit(product.stock || [], product.unit || ""),
      price: Number((settlementMethod === "cash" ? product.cashPrice : product.creditPrice) || 0),
    });

    if (Array.isArray(product.stock)) return;
    try {
      const response = await apiGet<Stock[]>("/sales/reservation-stock", { productId: product.id });
      const rows = Array.isArray(response) ? response : [];
      setItems(current => current.map(item => item.key === key && item.productId === String(product.id)
        ? { ...item, stockUnit: resolveBackendStockUnit(rows, product.unit || "") } : item));
    } catch {
      // Product.unit also comes from the backend and remains the safe fallback.
    }
  };
  const addItem = () => setItems((current) => [...current, { key: Math.max(0, ...current.map((item) => item.key)) + 1, productId: "", name: "", quantity: 1, price: 0, unit: "", stockUnit: "" }]);
  const removeItem = (key: number) => setItems((current) => current.length > 1 ? current.filter((item) => item.key !== key) : current);

  const submit = async (nextStatus: "draft" | "submitted") => {
    if (saving || initialLoading || initialError) return;
    if (settlementLoading || !settlementMethods.some(method => method.value === settlementMethod)) return setError("روش تسویه معتبر را انتخاب کنید.");
    if (!customer) return setError("مشتری را انتخاب کنید.");
    const itemsError = quoteItemsError(items);
    if (itemsError) return setError(itemsError);
    if (!quoteDate) return setError("تاریخ پیش‌فاکتور را انتخاب کنید.");
    if (!Number.isFinite(discountValue) || discountValue < 0 || (discountType === "percent" && discountValue > 100)) return setError("تخفیف معتبر نیست.");
    if (nextStatus === "submitted" && creditBlocked) return setError(creditError || (allocation.credit <= 0 ? "مشتری اعتبار قابل استفاده ندارد؛ روش تسویه را تغییر دهید." : "روش پرداخت مانده اعتبار را انتخاب کنید."));
    setSaving(true); setError("");
    try {
      const payload = {
        customerId: customer.id,
        customerName: customer.fullName,
        customerPhone: customer.mobile || customer.phone || null,
        quoteDate,
        description: description.trim() || null,
        items: items.map((item) => ({ productId: Number(item.productId), name: item.name, quantity: Number(item.quantity), price: Number(item.price), unit: item.unit || undefined, stockUnit: item.stockUnit || undefined })),
        discountType,
        discountValue: Number(discountValue || 0),
        settlementMethod,
        remainderMethod: settlementMethod === "credit" && allocation.remainder > 0 ? remainderMethod : null,
        status: nextStatus,
      };
      const result = sourceReservationId
        ? (await apiPost<{ quote: ApiSalesQuote }>(`/sales/reservations/${encodeURIComponent(sourceReservationId)}/convert`, {
            quoteDate: payload.quoteDate, description: payload.description,
          })).quote
        : id ? await apiPatch<ApiSalesQuote>(`/sales/quotes/${encodeURIComponent(id)}`, payload)
          : await apiPost<ApiSalesQuote>("/sales/quotes", payload);
      let notice = "";
      if (sourceRequestId) {
        try { await apiPost(`/product-requests/${sourceRequestId}/proforma`, { proformaId: result.id }); }
        catch { notice = "پیش‌فاکتور ثبت شد، اما اتصال آن به درخواست کالا انجام نشد."; }
      }
      navigate(`/quotation-details/${result.id}`, { state: { notice } });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "ثبت پیش‌فاکتور ناموفق بود.");
    } finally { setSaving(false); }
  };

  if (initialLoading || initialError) return <main dir="rtl" className="p-4"><section className="surface-card p-6 space-y-4"><p role={initialError ? "alert" : "status"}>{initialError || "در حال دریافت اطلاعات…"}</p><Link className="btn btn-outline" to={returnPath}>{sourceReservationId ? "بازگشت به رزرو" : "بازگشت به پیش‌فاکتورها"}</Link></section></main>;

  return <>
    <main dir="rtl" className="p-4 lg:p-6 w-full mx-auto max-w-full space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link to={returnPath} className="header-icon-btn" aria-label="بازگشت"><i className="icon-arrow-left text-[15px]" /></Link>
          <div><h1 className="font-display font-bold text-[19px]">{id ? "ویرایش پیش‌فاکتور" : sourceReservationId ? "تبدیل رزرو به پیش‌فاکتور" : "ایجاد پیش‌فاکتور"}</h1><p className="text-[12px] mt-0.5 u-color-text-tertiary">{sourceReservationId ? `رزرو شماره ${sourceReservationId} · اطلاعات را بررسی کنید و در صورت تمایل ثبت نهایی را انجام دهید` : "اطلاعات پیش‌فاکتور را تکمیل کنید"}</p></div>
        </div>
      </div>
      {sourceReservationId ? <div className="surface-card p-3 text-[12px] u-color-text-secondary" role="note">تا زمانی که «تأیید و تبدیل» را انتخاب نکنید، پیش‌فاکتوری ثبت نمی‌شود. اطلاعات مالی و کالاهای رزرو به دلیل تأیید حسابداری ثابت هستند؛ تاریخ و یادداشت را می‌توانید تغییر دهید.</div> : null}
      {error ? <div role="alert" className="surface-card p-3 text-[12.5px] u-color-color-danger-600">{error}</div> : null}
      {settlementError ? <div role="alert" className="surface-card p-3 text-[12.5px] space-y-2"><p>{settlementError}</p><button type="button" className="btn btn-outline" onClick={reloadSettlement}>دریافت دوباره روش‌های تسویه</button></div> : null}
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <section className="surface-card p-5 min-w-0">
            <div className="grid grid-cols-1 gap-4">
              <div><label className="field-label">تاریخ پیش‌فاکتور</label><DatePicker dateFormat="Y-m-d" value={quoteDate} onChange={(_d, value) => setQuoteDate(value)} /></div>
            </div>
          </section>
          <section className="surface-card p-5 min-w-0">
            <div className="grid grid-cols-1 gap-4">
              <div className="min-w-0">
                <label className="field-label">مشتری <span className="u-color-color-danger-600">*</span></label>
                <AsyncEntitySelect
              inputId="quote-customer"
              entity="customer"
              value={customerId}
              selectedLabel={customer?.fullName}
              isDisabled={saving || Boolean(sourceReservationId)}
              onChange={(value, entity) => {
                setCustomerId(value);
                setCustomer((entity as Customer | null) ?? null);
              }}
              placeholder="انتخاب یا جستجوی مشتری"
              isClearable
                />
              </div>
            </div>
          </section>
        </div>
          <section className="surface-card p-5 @container">
            <h2 className="font-display font-bold text-[14px] mb-4">کالاهای پیش‌فاکتور</h2>
            <div className="space-y-2.5">
              {items.map((item, index) => <div key={item.key} className="min-w-0 space-y-4 rounded-xl p-3 sm:p-4 u-background-surface-sunken">
                <QuoteProductPicker rowKey={item.key} productId={item.productId} name={item.name}
                  disabled={saving || Boolean(sourceReservationId)} categories={productCategories}
                  onChange={(value, entity) => void chooseProduct(item.key, value, entity)} />
                <div className="grid min-w-0 grid-cols-1 gap-3 items-end @min-[560px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.4fr)_auto]">
                  <div className="min-w-0"><label className="field-label" htmlFor={`quote-quantity-${item.key}`}>{item.stockUnit || item.unit ? `مقدار (${catalogUnitLabel(item.stockUnit || item.unit)})` : "مقدار"}</label><input id={`quote-quantity-${item.key}`} type="number" min={0.001} step="any" className="w-full min-w-0 field-control" disabled={saving || Boolean(sourceReservationId)} value={item.quantity === 0 ? "" : item.quantity} onChange={event => updateItem(item.key, { quantity: Number(event.target.value) })} /></div>
                  <div className="min-w-0"><label className="field-label" htmlFor={`quote-price-${item.key}`}>قیمت (ریال)</label><AmountInput id={`quote-price-${item.key}`} aria-label="قیمت (ریال)" min={0} disabled={saving || Boolean(sourceReservationId)} className="w-full min-w-0 field-control" value={item.price === 0 ? "" : item.price} onValueChange={value => updateItem(item.key, { price: Number(value) })} /></div>
                  <div className="min-w-0"><span className="field-label">مبلغ (ریال)</span><output aria-label={`مبلغ ردیف ${index + 1}`} className="field-control !h-auto !min-h-[38px] flex min-w-0 items-center break-words whitespace-normal tabular-nums leading-6">{formatRialAmount(item.quantity * item.price)}</output></div>
                  {!sourceReservationId ? <button type="button" className="btn btn-outline !text-[12px] !min-h-[38px] u-color-color-danger-600" disabled={saving || items.length <= 1} onClick={() => removeItem(item.key)} aria-label={`حذف کالای ردیف ${index + 1}`}><i aria-hidden="true" className="icon-x text-[13px]" />حذف ردیف</button> : null}
                </div>
              </div>)}
            </div>
            {!sourceReservationId ? <button type="button" className="btn btn-outline !text-[12px] mt-3" onClick={addItem}><i className="icon-plus text-[12px]" />افزودن کالا</button> : null}
            <div className="grid grid-cols-1 @min-[640px]:grid-cols-4 gap-4 min-w-0 mt-4 pt-4 u-border-top-1px-solid-border-subtle">
              <div className="min-w-0">
                <label className="field-label">نوع تخفیف</label>
                <Select className="w-full !min-w-0" inputId="quote-discount-type" isDisabled={Boolean(sourceReservationId)} options={[{value:"percent",label:"درصد"},{value:"amount",label:"مبلغ"}]} value={discountType} onChange={(v)=>setDiscountType(v || "percent")} />
              </div>
              <div className="min-w-0">
                <label className="field-label">{discountType === "percent" ? "درصد تخفیف" : "مبلغ تخفیف (ریال)"}</label>
                <AmountInput disabled={Boolean(sourceReservationId)} grouping={discountType !== "percent"} min={0} max={discountType === "percent" ? 100 : undefined} step="any" dir="ltr" className="field-control w-full min-w-0 text-left" value={discountValue === 0 ? "" : discountValue} onValueChange={(rawValue)=>setDiscountValue(Number(rawValue))} />
              </div>
              <div className="min-w-0 @min-[640px]:col-span-2">
                <label className="field-label">روش تسویه</label>
                <Select inputId="quote-settlement" options={settlementMethods} value={settlementMethod || null} onChange={(v)=>{ setSettlementMethod(v || ""); setRemainderMethod(null); }} isDisabled={saving || settlementLoading || !settlementMethods.length || Boolean(sourceReservationId)} placeholder={settlementLoading ? "در حال دریافت…" : "انتخاب روش تسویه"} />
                {settlementMethod === "cash" ? <p className="mt-3 text-[12px] u-color-text-tertiary">قیمت کالاها بر اساس قیمت نقدی کاتالوگ پیشنهاد می‌شود.</p> : null}
              </div>
              {settlementMethod === "credit" ? <div className="@min-[640px]:col-span-4 space-y-3">
                {creditLoading ? <p role="status">در حال دریافت اعتبار مشتری…</p> : creditError ? <div><p role="alert" className="u-color-color-danger-600">{creditError}</p><button className="btn btn-outline mt-2" type="button" onClick={() => setCreditRetry(value => value + 1)}>دریافت دوباره اعتبار</button></div> : credit ? <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">{[{ label: "حد اعتبار", value: credit.limit }, { label: "اعتبار قابل استفاده", value: credit.available }, { label: "از اعتبار", value: allocation.credit }, { label: "مانده پرداخت", value: allocation.remainder }].map(row => <div key={row.label}><dt className="text-[12px] u-color-text-tertiary">{row.label} (ریال)</dt><dd className="font-semibold mt-1">{formatRialAmount(row.value)}</dd></div>)}</dl> : <p>ابتدا مشتری را انتخاب کنید.</p>}
                {credit && allocation.credit <= 0 ? <p role="status" className="u-color-color-danger-600">مشتری اعتبار قابل استفاده ندارد؛ برای ارسال، روش تسویه را تغییر دهید.</p> : null}
                {credit && allocation.remainder > 0 ? <div><label className="field-label">روش پرداخت مانده {formatRialAmount(allocation.remainder)}</label><Select inputId="quote-remainder" options={remainderMethods} value={remainderMethod} onChange={setRemainderMethod} isDisabled={saving || settlementLoading || Boolean(sourceReservationId)} placeholder="انتخاب روش پرداخت مانده" /></div> : null}
              </div> : null}
            </div>
            <dl aria-label="جمع‌بندی پیش‌فاکتور" className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 pt-4 u-border-top-1px-solid-border-subtle">
              {[
                { label: "جمع کالاها", value: subtotal, highlighted: false },
                { label: "تخفیف", value: discountAmount, highlighted: false },
                { label: "مبلغ نهایی", value: total, highlighted: true },
              ].map(({ label, value, highlighted }) => (
                <div key={label} className="rounded-xl border border-[var(--border-subtle)] p-4 min-w-0 min-h-[100px]" style={highlighted ? {
                  borderColor: "color-mix(in oklab, var(--color-primary-500) 30%, var(--border-subtle))",
                  backgroundColor: "color-mix(in oklab, var(--color-primary-500) 6%, var(--surface-base))",
                } : undefined}>
                  <dt className={`text-[11px] ${highlighted ? "u-color-color-primary-600" : "u-color-text-tertiary"}`}>{label} <span>(ریال)</span></dt>
                  <dd aria-label={formatRialAmount(value)} className="mt-1.5 space-y-1">
                    <b className={`block text-[14px] whitespace-nowrap overflow-x-auto ${highlighted ? "u-color-color-primary-600" : ""}`}>{formatRialAmount(value).replace(/ ریال$/, "")}</b>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="surface-card p-5"><h2 className="font-display font-bold text-[14px] mb-4">یادداشت‌ها</h2><textarea rows={3} className="w-full field-control resize-none" value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="توضیحات پیش‌فاکتور…" /></section>
      </div>
    </main>
    <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle"><div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2"><Link to={returnPath} className="btn btn-outline !text-[12.5px] order-last ms-auto">انصراف</Link><div className="flex gap-2"><button disabled={saving || settlementLoading || creditBlocked} type="button" className="btn btn-primary !text-[12.5px]" onClick={()=>void submit("submitted")}><i className="icon-check text-[13px]" />{saving ? "در حال ثبت…" : sourceReservationId ? "تأیید و تبدیل" : approvalMode === "financial_approved" ? "ثبت نهایی" : approvalMode === "pending_accounting" ? "ثبت و ارسال به مالی" : "ثبت و ارسال"}</button>{!sourceReservationId ? <button disabled={saving || settlementLoading} type="button" className="btn btn-outline !text-[12.5px]" onClick={()=>void submit("draft")}><i className="icon-save text-[13px]" />ذخیره پیش‌نویس</button> : null}</div></div></div>
  </>;
};

export default QuotationAdd;
