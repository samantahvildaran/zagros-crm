import { settlementMethodLabel } from "../../utils/settlementMethodLabel";
import type { SalesDocumentItem, SalesDocumentRecord } from "../../utils/salesDocumentDetails";
import { detailMoney, detailNumber, detailQuantity } from "../../utils/salesDocumentDetails";

type PrintKind = "request" | "quote" | "reservation" | "order";
export type PrintCustomer = {
  mobile?: string | null;
  phone?: string | null;
  province?: string | null;
  city?: string | null;
  address?: string | null;
  assignedEmployee?: { fullName?: string | null } | null;
};
export type PrintCompany = {
  name?: string | null;
  representative?: string | null;
  logoUrl?: string | null;
};

const value = (text?: string | null) => String(text || "").trim() || "—";
const num = (amount?: string | number | null) => detailNumber(amount);
const money = (amount?: string | number | null) => detailMoney(amount);
const intAmount = (amount?: string | number | null) => {
  if (amount === null || amount === undefined || amount === "") return null;
  const parsed = Number(amount);
  return Number.isSafeInteger(parsed) && parsed >= 0 ? parsed : null;
};

/** The printed date is Jalali; if a service already sent Jalali, keep that date unchanged. */
export function printPersianDate(raw?: string | null) {
  if (!raw) return "—";
  const match = String(raw).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match && Number(match[1]) >= 1300 && Number(match[1]) <= 1500) return `${match[1]}/${match[2]}/${match[3]}`;
  const date = match ? new Date(`${match[0]}T12:00:00`) : new Date(raw);
  if (Number.isNaN(date.getTime())) return raw;
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian-nu-latn", { year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
}

const ONES = ["", "یک", "دو", "سه", "چهار", "پنج", "شش", "هفت", "هشت", "نه", "ده", "یازده", "دوازده", "سیزده", "چهارده", "پانزده", "شانزده", "هفده", "هجده", "نوزده"];
const TENS = ["", "", "بیست", "سی", "چهل", "پنجاه", "شصت", "هفتاد", "هشتاد", "نود"];
const HUNDREDS = ["", "صد", "دویست", "سیصد", "چهارصد", "پانصد", "ششصد", "هفتصد", "هشتصد", "نهصد"];
const SCALES = ["", "هزار", "میلیون", "میلیارد", "هزار میلیارد"];
function underThousand(number: number) {
  const pieces: string[] = [];
  if (number >= 100) pieces.push(HUNDREDS[Math.floor(number / 100)]);
  const rest = number % 100;
  if (rest >= 20) {
    pieces.push(TENS[Math.floor(rest / 10)]);
    if (rest % 10) pieces.push(ONES[rest % 10]);
  } else if (rest) pieces.push(ONES[rest]);
  return pieces.join(" و ");
}
export function amountInPersianWords(amount?: string | number | null) {
  const number = intAmount(amount);
  if (number === null) return "—";
  if (number === 0) return "صفر ریال";
  const words: string[] = [];
  let remaining = number;
  let group = 0;
  while (remaining > 0 && group < SCALES.length) {
    const chunk = remaining % 1000;
    if (chunk) words.unshift(`${underThousand(chunk)}${SCALES[group] ? ` ${SCALES[group]}` : ""}`);
    remaining = Math.floor(remaining / 1000);
    group += 1;
  }
  if (remaining > 0) return "—";
  return `${words.join(" و ")} ریال`;
}

function meta(label: string, content?: string | null) {
  return <div className="print-meta-item" key={label}><span className="print-meta-key">{label}:</span><span className="print-meta-value">{value(content)}</span></div>;
}
function cellQuantity(item: SalesDocumentItem) {
  return detailQuantity(item.quantity, item.stockUnit || item.unit).trim();
}

export default function PrintableSalesDocument({ kind, record, customer, company, settlementOptions = [] }: {
  kind: PrintKind;
  settlementOptions?: readonly { value: string; label: string }[];
  record: SalesDocumentRecord;
  customer?: PrintCustomer | null;
  company?: PrintCompany | null;
}) {
  const quote = kind === "quote";
  const order = kind === "order";
  const financial = quote || order;
  const reservation = kind === "reservation";
  const title = order ? "فاکتور فروش" : quote ? "پیش‌فاکتور" : reservation ? "رزرو کالا" : "برگ درخواست کالا";
  const priced = financial || reservation;
  const items = record.items || [];
  // One destination field in both documents. Fall back to customer location
  // only when the document itself has no stored destination.
  const destination = record.destination?.trim()
    || [record.province, record.city].filter(Boolean).join("، ")
    || record.customerAddress?.trim()
    || [customer?.province, customer?.city, customer?.address].filter(Boolean).join("، ");
  const warehouseNames = [...new Set(items.map(item => item.warehouseName?.trim()).filter((name): name is string => Boolean(name)))].join("، ");
  const settlement = settlementMethodLabel(record.settlementMethod || record.purchaseType, settlementOptions);
  const date = printPersianDate(record.quoteDate || record.reservationDate || record.createdAt);
  const amountTotal = record.total ?? record.amount;
  const description = record.description || "";
  const note = [description, record.accountingNote].filter(Boolean).join("\n");
  const tax = record.taxAmount;
  const freight = record.freightAmount;
  const quoteApproved = ["financial_approved", "manager_approved", "awaiting_customer", "customer_approved"].includes(record.status || "");
  const showUnapprovedWatermark = quote && !quoteApproved;

  return <article className="sales-print-sheet" data-document-kind={kind} dir="rtl" aria-label={`برگ چاپی ${title}`}>
    {showUnapprovedWatermark ? <div className="print-watermark" aria-hidden="true">تأیید نشده</div> : null}
    <header className="print-letterhead">
      <div className="print-brand">
        {company?.logoUrl ? <img className="print-company-logo" src={company.logoUrl} alt="لوگوی شرکت" /> : <span className="print-logo-placeholder">لوگوی شرکت</span>}
      </div>
      <h2 className="print-doc-title">{quote ? "پیش‌فاکتور فروش" : title}</h2>
      {company?.name ? <p className="print-panel-name">{company.name}</p> : null}
      <div className="print-document-numbers">
        <p><b>تاریخ:</b> <span dir="ltr">{date}</span></p>
        <p><b>شماره:</b> {order ? <span dir="ltr">{String(record.id)}</span> : num(record.id)}</p>
      </div>
    </header>

    <section className="print-block" aria-label="مشخصات سند">
      <h3 className="print-block-title">مشخصات خریدار</h3>
      <div className="print-meta-grid print-meta-grid-primary">
        {meta("مقصد", destination)}
        {meta("نام خریدار", record.customerName || record.customer)}
        {meta("نوع ماشین", record.vehicleType)}
      </div>
      <div className="print-meta-grid print-meta-grid-secondary">
        {financial ? meta("کارشناس فروش", company?.representative || customer?.assignedEmployee?.fullName) : null}
        {meta("کارخانه", record.factory)}
        {financial ? meta("انبار", warehouseNames || record.warehouseName) : null}
        {meta("نوع خرید", settlement)}
        {meta("شماره تماس", record.customerPhone || customer?.mobile || customer?.phone)}
        {reservation || order ? meta("پیش‌فاکتور مرتبط", record.quoteId != null ? num(record.quoteId) : undefined) : null}
        {order && record.shippingCompanyName ? meta("شرکت باربری", record.shippingCompanyName) : null}
      </div>
    </section>

    <table className="print-products" aria-label="جدول کالاهای سند">
      <thead><tr>
        <th className="print-row-number">ردیف</th><th>نام محصول / نام طرح</th>
        {financial ? <th>تعداد</th> : null}<th>واحد کالا</th>
        {reservation ? <><th>انبار</th><th>مقدار رزروشده از انبار</th></> : null}
        {priced ? <><th className="print-price">قیمت واحد (ریال)</th><th className="print-price">قیمت کل (ریال)</th></> : null}
      </tr></thead>
      <tbody>
        {items.length ? items.map((item, index) => <tr key={`${item.productId ?? "row"}-${index}`}>
          <td className="print-row-number">{num(index + 1)}</td>
          <td className="print-product-name">{value(item.name || item.product)}</td>
          {financial ? <td>{num(item.quantity)}</td> : null}
          <td>{reservation ? detailQuantity(item.quantity, item.unit) : cellQuantity(item)}</td>
          {reservation ? <><td>{value(item.warehouseName || (item.warehouseId != null ? num(item.warehouseId) : undefined))}</td><td>{detailQuantity(item.inventoryQuantity, item.stockUnit)}</td></> : null}
          {priced ? <><td className="print-price">{num(item.price)}</td><td className="print-price">{item.quantity != null && item.price != null ? num(Number(item.quantity) * Number(item.price)) : "—"}</td></> : null}
        </tr>) : <tr><td colSpan={reservation ? 7 : financial ? 6 : 3}>کالایی برای این سند ثبت نشده است.</td></tr>}
      </tbody>
    </table>

    {financial ? <section className="print-financial" aria-label={`خلاصه مالی ${title}`}>
      <div className="print-totals-table">
        <div><span>جمع کل</span><strong>{money(record.subtotal)}</strong></div>
        <div><span>تخفیف {record.discountType === "percent" ? `(${num(record.discountValue)}٪)` : ""}</span><strong>{money(record.discountAmount)}</strong></div>
        <div><span>مالیات بر ارزش افزوده</span><strong>{money(tax)}</strong></div>
        <div><span>هزینه حمل‌ونقل</span><strong>{money(freight)}</strong></div>
        <div className="print-final-amount"><span>مبلغ نهایی قابل پرداخت</span><strong>{money(amountTotal)}</strong></div>
      </div>
      <div className="print-amount-words"><b>مبلغ به حروف:</b> {amountInPersianWords(amountTotal)}</div>
      <div className="print-terms">
        {meta("شرایط پرداخت", record.paymentTerms || settlement)}
        {quote ? meta("اعتبار پیش‌فاکتور", record.validityDays != null ? `${num(record.validityDays)} روز` : undefined) : null}
      </div>
    </section> : null}

    <div className="print-description"><strong>توضیحات:</strong><p>{note || "\u00a0"}</p></div>
    <footer className="print-signatures">
      <div><strong>مسئول فروش</strong><span>{value(company?.representative)}</span><small>نام و امضا</small></div>
      <div><strong>مسئول حسابداری</strong><span>&nbsp;</span><small>نام و امضا</small></div>
      <div><strong>مهر شرکت</strong><span>&nbsp;</span><small>محل مهر</small></div>
    </footer>
  </article>;
}
