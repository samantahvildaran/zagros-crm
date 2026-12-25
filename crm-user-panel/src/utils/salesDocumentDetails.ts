import { catalogUnitLabel } from "./catalogUnits";
import { formatRialAmount } from "./currency";
import { settlementMethodLabel } from "./settlementMethodLabel";

export type SalesDocumentKind = "quote" | "reservation" | "request" | "invoice";
type Numeric = number | string | null;
export type SalesDocumentItem = {
  name?: string; product?: string; productId?: Numeric;
  quantity?: Numeric; price?: Numeric; unit?: string | null;
  warehouseId?: Numeric; warehouseName?: string;
  inventoryQuantity?: Numeric; stockUnit?: string | null;
};
export type SalesDocumentRecord = {
  id: number | string; customerName?: string; customer?: string; customerId?: string | null;
  customerPhone?: string | null; status?: string;
  archivedAt?: string | null; canArchive?: boolean;
  quoteDate?: string; reservationDate?: string; createdAt?: string; updatedAt?: string;
  dueDate?: string; settlementMethod?: string; remainderMethod?: string | null;
  description?: string | null; accountingNote?: string | null; approvedAt?: string | null;
  subtotal?: Numeric; discountType?: string; discountValue?: Numeric; discountAmount?: Numeric;
  total?: Numeric; amount?: Numeric; creditAmount?: Numeric; remainderAmount?: Numeric;
  quoteId?: Numeric; proformaId?: Numeric; factory?: string; purchaseType?: string;
  province?: string; city?: string; vehicleType?: string;
  customerAddress?: string | null; destination?: string | null; warehouseName?: string | null;
  taxAmount?: Numeric; freightAmount?: Numeric;
  shippingCompanyName?: string | null;
  paymentTerms?: string | null; validityDays?: Numeric;
  accountingApprovedAt?: string | null;
  accountingApprovedById?: string | null;
  accountingApprovedByName?: string | null;
  items?: SalesDocumentItem[];
};

export const documentTitles: Record<SalesDocumentKind, string> = {
  quote: "پیش‌فاکتور", reservation: "رزرو کالا", request: "درخواست کالا", invoice: "فاکتور",
};
const statuses: Record<string, string> = {
  draft: "پیش‌نویس", submitted: "ارسال‌شده", financial_approved: "تأیید مالی",
  manager_approved: "تأیید مدیر", awaiting_customer: "در انتظار مشتری",
  customer_approved: "تأیید مشتری", customer_rejected: "رد شده توسط مشتری",
  pending: "در انتظار بررسی", pending_accounting: "در انتظار حسابداری",
  approved: "تأیید شده", rejected: "رد شده", converted: "تبدیل به پیش‌فاکتور",
  proforma: "تبدیل به پیش‌فاکتور", Draft: "پیش‌نویس", Sent: "ارسال‌شده",
  Overdue: "سررسید گذشته", Paid: "پرداخت‌شده",
  finalized: "پایان فروش", processing: "در حال پردازش", packed: "آماده ارسال", shipped: "ارسال‌شده", delivered: "تحویل‌شده",
};
export const detailNumber = (value?: Numeric) => {
  if (value === undefined || value === null || value === "") return "—";
  const number = Number(value);
  return Number.isFinite(number) ? number.toLocaleString("fa-IR", { maximumFractionDigits: 5 }) : "—";
};
export const detailMoney = (value?: Numeric) => {
  if (value === undefined || value === null || value === "" || !Number.isFinite(Number(value))) return "—";
  return formatRialAmount(Number(value));
};
const date = (value?: string | null) => {
  if (!value || value === "—") return "—";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : parsed.toLocaleDateString("fa-IR", { year: "numeric", month: "long", day: "numeric" });
};
export const detailQuantity = (value: Numeric | undefined, unit?: string | null) => {
  const label = unit === "meter" ? "متر" : catalogUnitLabel(unit, unit || "");
  return `${detailNumber(value)} ${label}`.trim();
};
export const documentDetailPath = (kind: Exclude<SalesDocumentKind, "invoice">, id: number | string) => {
  const number = Number(id);
  if (!Number.isSafeInteger(number) || number <= 0) throw new Error("شناسه سند معتبر نیست.");
  const base = { quote: "/sales/quotes", reservation: "/sales/reservations", request: "/product-requests" }[kind];
  return `${base}/${number}`;
};

export const documentPagePath = (kind: SalesDocumentKind, id: number | string) =>
  `${{ quote: "/quotation-details", reservation: "/reservation-details", request: "/product-request-details", invoice: "/invoice-details" }[kind]}/${encodeURIComponent(String(id))}`;

export const documentDetailFields = (kind: SalesDocumentKind, record: SalesDocumentRecord, settlementOptions: readonly { value: string; label: string }[] = []) => {
  const fields = [
    { label: "شماره سند", value: String(record.id) },
    { label: "مشتری", value: record.customerName || record.customer || "—" },
    { label: "وضعیت", value: statuses[record.status || ""] || (record.status ? "وضعیت نامشخص" : "—") },
    { label: "تاریخ", value: date(record.quoteDate || record.reservationDate || record.createdAt) },
  ];
  const add = (label: string, value?: string | null) => { if (value) fields.push({ label, value }); };
  add("شماره تماس", record.customerPhone);
  if (kind === "invoice") add("سررسید", date(record.dueDate));
  if (kind === "quote" || kind === "reservation") {
    add("روش تسویه", record.settlementMethod ? settlementMethodLabel(record.settlementMethod, settlementOptions) : undefined);
    add("روش پرداخت باقی‌مانده", record.remainderMethod ? settlementMethodLabel(record.remainderMethod, settlementOptions) : undefined);
    if (record.discountValue !== undefined && record.discountValue !== null) {
      add("تخفیف", record.discountType === "percent" ? `${detailNumber(record.discountValue)}٪` : detailMoney(record.discountValue));
    }
    if (record.creditAmount != null) add("اعتبار استفاده‌شده", detailMoney(record.creditAmount));
    if (record.remainderAmount != null) add("باقی‌مانده پرداخت", detailMoney(record.remainderAmount));
    if (record.approvedAt) add("تاریخ تأیید", date(record.approvedAt));
  }
  if (kind === "request") {
    add("کارخانه", record.factory); add("روش تسویه", record.purchaseType ? settlementMethodLabel(record.purchaseType, settlementOptions) : undefined);
    add("مقصد", [record.province, record.city].filter(Boolean).join("، "));
    add("نوع خودرو", record.vehicleType);
  }
  const linkedQuote = record.quoteId ?? record.proformaId;
  if (linkedQuote != null) add("پیش‌فاکتور مرتبط", detailNumber(linkedQuote));
  if (record.createdAt && (record.quoteDate || record.reservationDate)) add("تاریخ ثبت", date(record.createdAt));
  if (record.updatedAt) add("آخرین تغییر", date(record.updatedAt));
  return fields;
};
