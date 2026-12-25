import { useEffect, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { Link, useParams, useNavigate, useLocation } from "react-router-dom";
import { apiGet } from "../../core/api/apiClient";
import DocumentShare from "../../components/sales-document-details/DocumentShare";
import CustomerMessageModal, { normalizeCustomerMobile } from "../../components/modal/CustomerMessageModal";
import PrintableSalesDocument, { type PrintCompany, type PrintCustomer } from "../../components/sales-document-details/PrintableSalesDocument";
import QuoteActions from "../../components/sales-document-details/QuoteActions";
import { INVOICES } from "../accounting-module/invoice-workspace/invoicesData";
import { detailMoney, detailNumber, detailQuantity, documentDetailFields, documentDetailPath, documentTitles, type SalesDocumentKind, type SalesDocumentRecord } from "../../utils/salesDocumentDetails";
import { useSettlementMethods } from "../../hooks/useSettlementMethods";
import { settlementMethodLabel } from "../../utils/settlementMethodLabel";
import { downloadDocumentFile, exportDocumentFiles, waitForDocumentAssets } from "../../utils/salesDocumentExport";
import "./salesDocumentDetails.css";
import "./PrintableSalesDocument.css";

type OrderRecord = Omit<SalesDocumentRecord, "customer"> & {
  quoteId: number; date?: string;
  customer: { id: string | null; name: string; phone: string | null; email?: string | null; province?: string | null; city?: string | null; address?: string | null; orderCount?: number; totalSpent?: number };
  shipment?: { status: string; destination?: string | null; vehicleType?: string | null; freightAmount?: number; shippingCompanyName?: string | null; adminComment?: string | null } | null;
};
type Result = { key: string; record?: SalesDocumentRecord; order?: OrderRecord; customer?: PrintCustomer | null; company?: PrintCompany | null; error?: string };
type ProfileResponse = { user?: { firstName?: string; familyName?: string; companyName?: string | null; businessName?: string | null; companyLogoUrl?: string | null } };
type CustomerResponse = { data?: PrintCustomer };
const listPaths: Record<SalesDocumentKind, string> = { quote: "/customer-invoices", reservation: "/reservations", request: "/product-requests", invoice: "/orders" };
const fieldDateTime = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat("fa-IR-u-ca-persian", { timeZone: "Asia/Tehran", dateStyle: "short", timeStyle: "short" }).format(date);
};

export default function SalesDocumentDetailsPage({ kind, order: isOrder = false }: { kind: SalesDocumentKind; order?: boolean }) {
  const { id = "" } = useParams();
  const { methods: settlementOptions, loading: settlementLoading } = useSettlementMethods();
  const navigate = useNavigate();
  const location = useLocation();
  const [result, setResult] = useState<Result | null>(null);
  const [retry, setRetry] = useState(0);
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [messageNotice, setMessageNotice] = useState("");
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState("");
  const [downloadLink, setDownloadLink] = useState<{ url: string; name: string; key: string } | null>(null);
  const documentRef = useRef<HTMLElement>(null);
  const printRef = useRef<HTMLDivElement>(null);
  const formal = isOrder || kind === "request" || kind === "quote" || kind === "reservation";
  const exportLock = useRef(false);
  const key = `${kind}:${isOrder}:${id}:${retry}`;
  useEffect(() => () => { if (downloadLink) URL.revokeObjectURL(downloadLink.url); }, [downloadLink]);
  useEffect(() => { setMessageModalOpen(false); setMessageNotice(""); }, [kind, isOrder, id]);
  useEffect(() => {
    let active = true;
    Promise.resolve().then(async () => {
      let savedOrder: OrderRecord | undefined;
      let record: SalesDocumentRecord;
      if (isOrder) {
        documentDetailPath("quote", id); // Validate before making a request.
        const order = await apiGet<OrderRecord>(`/panel/orders/${Number(id)}`);
        if (!order || Number(order.quoteId) !== Number(id)) throw new Error("سند موردنظر یافت نشد.");
        savedOrder = order;
        record = { ...order, customer: undefined, customerName: order.customer.name, customerPhone: order.customer.phone, customerId: order.customer.id, quoteDate: order.date,
          destination: order.shipment?.destination || order.destination,
          vehicleType: order.shipment?.vehicleType || order.vehicleType,
          freightAmount: order.shipment?.freightAmount ?? order.freightAmount,
          shippingCompanyName: order.shipment?.shippingCompanyName,
          accountingNote: [order.accountingNote, order.shipment?.adminComment].filter(Boolean).join("\n"),
        };
      } else if (kind === "invoice") {
        const record = INVOICES.find(invoice => invoice.id === id);
        if (!record) throw new Error("فاکتور موردنظر یافت نشد.");
        return { record };
      } else {
        record = await apiGet<SalesDocumentRecord>(documentDetailPath(kind, id));
        if (!record || String(record.id) !== String(Number(id))) throw new Error("سند موردنظر یافت نشد.");
      }
      if (formal) {
        // Supplemental details are read-only. Missing permissions/data do not prevent printing.
        const [contactResult, profileResult] = await Promise.allSettled([
          record.customerId ? apiGet<CustomerResponse>(`/customers/${encodeURIComponent(record.customerId)}`) : Promise.resolve(null),
          apiGet<ProfileResponse>("/auth/profile"),
        ]);
        const customer: PrintCustomer | null = contactResult.status === "fulfilled" ? contactResult.value?.data || savedOrder?.customer || null : savedOrder?.customer || null;
        const profile = profileResult.status === "fulfilled" ? profileResult.value?.user : undefined;
        if (!record.customerPhone) record.customerPhone = customer?.mobile || customer?.phone || null;
        const configuredLogo = String(import.meta.env.VITE_DOCUMENT_COMPANY_LOGO_URL || "").trim();
        const configuredName = String(import.meta.env.VITE_DOCUMENT_COMPANY_NAME || "").trim();
        return {
          order: savedOrder,
          record,
          customer,
          company: {
            name: configuredName || profile?.companyName || profile?.businessName || null,
            representative: [profile?.firstName, profile?.familyName].filter(Boolean).join(" ") || null,
            // The artwork already used by the application header and sidebar is stored
            // in public/icon/radasoft-icon.png. Vite serves public files beneath BASE_URL.
            // An explicit environment override remains available when required.
            logoUrl: configuredLogo || `${import.meta.env.BASE_URL}icon/radasoft-icon.png`,
          } as PrintCompany,
        };
      }
      if (!record.customerPhone && record.customerId) {
        try {
          const contact = await apiGet<CustomerResponse>(`/customers/${encodeURIComponent(record.customerId)}`);
          record.customerPhone = contact.data?.mobile || contact.data?.phone || null;
        } catch { /* A missing/inaccessible customer must not prevent viewing the saved document. */ }
      }
      return { record };
    }).then(data => { if (active) setResult({ key, ...data }); })
      .catch((e: unknown) => { if (active) setResult({ key, error: e instanceof Error ? e.message : "دریافت سند ناموفق بود." }); });
    return () => { active = false; };
  }, [kind, isOrder, id, key, formal]);

  const record = result?.key === key ? result.record : undefined;
  const order = result?.key === key ? result.order : undefined;
  const printCustomer = result?.key === key ? result.customer : null;
  const printCompany = result?.key === key ? result.company : null;
  const error = result?.key === key ? result.error : undefined;
  // Keep the displayed approval state in sync with decisions made in the admin panel.
  // A silent refresh avoids removing the detail view every time the status is checked.
  useEffect(() => {
    if (kind !== "reservation" || !record || !["pending", "pending_accounting"].includes(record.status || "")) return;
    let active = true;
    let fetching = false;

    const refreshStatus = async () => {
      if (!active || fetching || document.hidden) return;
      fetching = true;
      try {
        const updated = await apiGet<SalesDocumentRecord>(documentDetailPath("reservation", id));
        if (!active || !updated || String(updated.id) !== String(Number(id))) return;
        setResult(previous => {
          if (previous?.key !== key || !previous.record) return previous;
          if (previous.record.status === updated.status && previous.record.quoteId === updated.quoteId) return previous;
          return { ...previous, record: { ...previous.record, ...updated } };
        });
      } catch {
        // A temporary connection issue must not hide the saved reservation.
      } finally {
        fetching = false;
      }
    };

    const onFocus = () => { void refreshStatus(); };
    window.addEventListener("focus", onFocus);
    const timer = window.setInterval(() => { void refreshStatus(); }, 20000);
    return () => {
      active = false;
      window.removeEventListener("focus", onFocus);
      window.clearInterval(timer);
    };
  }, [kind, id, key, record?.status]);

  const fields = record ? documentDetailFields(kind, record, settlementOptions) : [];
  const title = `جزئیات ${documentTitles[kind]}${record ? ` ${typeof record.id === "number" ? detailNumber(record.id) : record.id}` : ""}`;
  const backPath = kind === "quote" && record?.archivedAt ? "/archived-quotes" : listPaths[kind];
  const items = record?.items || [];
  const priced = kind === "quote" || kind === "reservation" || isOrder;
  const warehouse = kind === "reservation" || kind === "request";
  const field = (label: string) => fields.find(f => f.label === label)?.value || "—";
  const status = field("وضعیت");
  const accountingApproved = Boolean(record?.accountingApprovedAt) || ["financial_approved", "manager_approved", "awaiting_customer", "customer_approved"].includes(record?.status || "");
  const primaryFields = [
    { label: "نام مشتری", value: field("مشتری") }, { label: "شماره موبایل", value: record?.customerPhone || "—" },
    { label: "تاریخ صدور", value: field("تاریخ") }, { label: "تاریخ ثبت", value: field("تاریخ ثبت") !== "—" ? field("تاریخ ثبت") : field("تاریخ") },
    { label: "نحوه تسویه", value: record?.settlementMethod ? settlementMethodLabel(record.settlementMethod, settlementOptions) : field("روش تسویه") }, { label: "وضعیت", value: status },
  ];
  const extraFields = fields.filter(f => !["شماره سند", "مشتری", "شماره تماس", "تاریخ", "تاریخ ثبت", "روش تسویه", "وضعیت", "تخفیف", "آخرین تغییر"].includes(f.label));
  const statusTitle = isOrder ? "وضعیت سفارش" : `وضعیت ${documentTitles[kind]}`;
  const lastUpdate = field("آخرین تغییر") !== "—" ? field("آخرین تغییر") : field("تاریخ ثبت") !== "—" ? field("تاریخ ثبت") : field("تاریخ");
  const statusTone = record?.status?.includes("rejected") || record?.status === "Overdue" ? "badge-danger" : record?.status === "converted" ? "badge-info" : ["Paid", "approved", "customer_approved", "delivered", "finalized", "financial_approved", "manager_approved"].includes(record?.status || "") ? "badge-success" : "badge-warning";

  const withFullTable = async <T,>(action: () => Promise<T>) => {
    if (exportLock.current) throw new Error("خروجی دیگری در حال آماده‌سازی است.");
    exportLock.current = true;
    flushSync(() => { setExporting(true); setExportError(""); });
    try { return await action(); }
    finally { setExporting(false); exportLock.current = false; }
  };
  const getFiles = () => withFullTable(async () => {
    const element = formal ? printRef.current : documentRef.current;
    if (!element) throw new Error("اطلاعات سند آماده نیست.");
    return exportDocumentFiles(element, formal ? { formal: true } : undefined);
  });
  const download = async (type: "jpg" | "pdf") => {
    try {
      const files = await getFiles();
      const name = `${kind}-${id}.${type}`;
      setDownloadLink({ url: downloadDocumentFile(files[type], name), name, key });
    }
    catch (e) { setExportError(e instanceof Error ? e.message : "ساخت خروجی ناموفق بود."); }
  };

  if (!record) return <main dir="rtl" className="p-4 lg:p-6 space-y-4">
    <h1 className="font-display font-bold text-[21px]">{title}</h1>
    <section className="surface-card p-8 text-center space-y-4">
      {error ? <><p role="alert" className="u-color-color-danger-600">{error}</p><button type="button" className="btn btn-outline" onClick={() => setRetry(v => v + 1)}>تلاش دوباره</button></> : <p role="status">در حال دریافت جزئیات…</p>}
      <Link to={backPath} className="btn btn-outline">بازگشت به لیست</Link>
    </section>
  </main>;

  return <main ref={documentRef} dir="rtl" className={`sales-document-page p-4 lg:p-6 space-y-4 w-full min-w-0${formal ? " sales-document-page--formal" : ""}`}>
    {formal ? createPortal(<div ref={printRef} className="sales-document-print-container"><PrintableSalesDocument kind={isOrder ? "order" : kind as "quote" | "request" | "reservation"} record={record} customer={printCustomer} company={printCompany} settlementOptions={settlementOptions} /></div>, document.body) : null}
    {location.state?.notice ? <p data-document-control role="alert" className="surface-card p-3 u-color-color-warning-600">{location.state.notice}</p> : null}
    {record.archivedAt ? <span className="badge-soft badge-neutral">بایگانی‌شده</span> : null}
    {kind === "quote" && !isOrder ? <QuoteActions id={Number(id)} status={record.status} archivedAt={record.archivedAt} canArchive={record.canArchive} onDeleted={() => navigate(backPath)} onArchiveChanged={() => navigate(record.archivedAt ? "/customer-invoices" : "/archived-quotes")} /> : null}
    {kind === "request" && record.status === "approved" ? <Link data-document-control className="btn btn-primary" to={`/quotation-add?requestId=${id}`}>ایجاد پیش‌فاکتور از درخواست</Link> : null}
    <div className="sales-document-hero grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-4 items-stretch">
      <header className="surface-card p-5 lg:p-6 flex flex-col min-w-0">
        <div className="flex items-start gap-3">
          <Link data-document-control to={backPath} className="header-icon-btn shrink-0" aria-label="بازگشت به لیست"><i aria-hidden="true" className="icon-arrow-right text-[16px]" style={{ transform: "none" }} /></Link>
          <div className="min-w-0">
            <h1 className="font-display font-bold text-[26px] break-words" aria-label={title}>{typeof record.id === "number" ? detailNumber(record.id) : record.id}</h1>
            <p className="sales-document-customer-name mt-1.5 u-color-text-secondary">{field("مشتری")}</p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">تاریخ صدور: {field("تاریخ")}{field("سررسید") !== "—" ? ` · سررسید: ${field("سررسید")}` : ""}</p>
          </div>
        </div>
        <dl className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 mt-5 pt-5 border-t u-border-color-border-subtle">
          {primaryFields.map(f => (
            <div key={f.label} className="min-w-0 rounded-[5px] p-3 u-background-surface-sunken_border-1px-solid-border-subtle">
              <dt className="text-[12.5px] font-semibold u-color-text-tertiary">{f.label}</dt>
              <dd className="text-[12.5px] font-semibold mt-1.5 u-color-text-secondary break-words">
                {f.label === "وضعیت"
                  ? <span className={`badge-soft sales-document-status-badge ${statusTone}`}>{f.value}</span>
                  : f.label === "شماره موبایل"
                    ? <span dir="ltr" className="inline-block">{f.value}</span>
                    : f.value}
              </dd>
            </div>
          ))}
        </dl>
      </header>
      <section className="surface-card sales-document-status-card p-5 min-w-0" aria-label={statusTitle}>
        <div data-document-control className="flex items-center gap-2 mb-4">
          <button aria-label="پرینت سند" disabled={exporting || settlementLoading} type="button" className="btn btn-primary sales-document-print-btn !text-[11.5px] justify-center" onClick={() => void withFullTable(async () => { await waitForDocumentAssets(printRef.current || documentRef.current!); window.print(); }).catch(e => setExportError(String(e)))}><span>پرینت</span><i aria-hidden="true" className="icon-printer text-[13px]" /></button>
          <button aria-label="دانلود PDF" disabled={exporting || settlementLoading} type="button" className="btn btn-outline !text-[11.5px] flex-1 justify-center" onClick={() => void download("pdf")}><i aria-hidden="true" className="icon-file-text text-[13px]" />PDF</button>
          <button aria-label="دانلود JPG" disabled={exporting || settlementLoading} type="button" className="btn btn-outline !text-[11.5px] flex-1 justify-center" onClick={() => void download("jpg")}><i aria-hidden="true" className="icon-image text-[13px]" />JPG</button>
        </div>
        <div className="space-y-3 pt-1">
          <h2 className="font-display font-bold text-[15px]">{statusTitle}</h2>
          <span className={`badge-soft sales-document-status-badge ${statusTone}`}>{status}</span>
          <p className="text-[12px] sales-document-status-last-update">آخرین تغییر: {lastUpdate}</p>
          <div className="mt-4 border-t u-border-color-border-subtle pt-3 text-[12px] space-y-2" aria-label="وضعیت تأیید حسابداری">
            <p className="font-semibold">تأیید حسابداری: <span className={accountingApproved ? "u-color-color-success-600" : "u-color-color-warning-600"}>{accountingApproved ? "تأیید شده" : "در انتظار تأیید"}</span></p>
            <p className="u-color-text-tertiary">تاریخ تأیید: {record?.accountingApprovedAt ? fieldDateTime(record.accountingApprovedAt) : "اطلاعات ثبت نشده"}</p>
            <p className="u-color-text-tertiary">تأییدکننده: {record?.accountingApprovedByName || "اطلاعات ثبت نشده"}</p>
          </div>
        </div>
      </section>
    </div>
    {exportError ? <p data-document-control role="alert" className="surface-card p-3 u-color-color-danger-600">{exportError}</p> : null}
    {exporting ? <p data-document-control role="status" className="text-[12px] u-color-text-tertiary">در حال آماده‌سازی خروجی کامل سند…</p> : null}
    {downloadLink?.key === key ? <p data-document-control role="status" className="text-[12px] u-color-color-primary-600">خروجی سند آماده شد. <a href={downloadLink.url} download={downloadLink.name} className="underline font-semibold">دریافت دوباره فایل</a></p> : null}
    <div className="sales-document-body grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
      <div className="xl:col-span-8 min-w-0 space-y-4">
    <section className="surface-card !p-0 overflow-hidden">
      <div className="p-5 flex flex-wrap items-center justify-between gap-3 border-b u-border-color-border-subtle">
        <div><h2 className="font-display font-bold text-[16px]">جدول {documentTitles[kind]}</h2></div>
      </div>
      <div className="overflow-x-auto scroll-thin"><table className="data-table w-full min-w-[680px]">
        <thead><tr><th>ردیف</th><th>کد کالا</th><th>کالا</th>{warehouse ? <th>انبار</th> : null}<th>واحد</th><th>تعداد</th>{kind === "reservation" ? <th>مقدار رزروشده از انبار</th> : null}{priced ? <><th>قیمت واحد</th><th>جمع</th></> : null}</tr></thead>
        <tbody>{items.map((item, index) => <tr key={index}>
          <td>{detailNumber(index + 1)}</td><td>{item.productId != null ? detailNumber(item.productId) : "—"}</td><td className="font-medium">{item.name || item.product || "—"}</td>
          {warehouse ? <td>{item.warehouseName || (item.warehouseId != null ? detailNumber(item.warehouseId) : "—")}</td> : null}
          <td>{detailQuantity(undefined, item.unit).replace(/^—\s*/, "") || "—"}</td><td>{detailNumber(item.quantity)}</td>
          {kind === "reservation" ? <td>{detailQuantity(item.inventoryQuantity, item.stockUnit)}</td> : null}
          {priced ? <><td className="whitespace-nowrap">{detailMoney(item.price)}</td><td className="whitespace-nowrap font-semibold">{item.quantity != null && item.price != null ? detailMoney(Number(item.quantity) * Number(item.price)) : "—"}</td></> : null}
        </tr>)}{!items.length ? <tr><td colSpan={12} className="text-center py-8 u-color-text-tertiary">موردی برای این سند ثبت نشده است.</td></tr> : null}</tbody>
      </table></div>
    </section>

    {record.description ? <section className="surface-card p-5"><h2 className="font-bold text-[14px] mb-3">یادداشت‌ها</h2><p className="text-[12px] whitespace-pre-wrap break-words">{record.description}</p></section> : null}
    {record.accountingNote ? <section className="surface-card p-5"><h2 className="font-bold text-[14px] mb-3">یادداشت حسابداری</h2><p className="text-[12px] whitespace-pre-wrap break-words">{record.accountingNote}</p></section> : null}
    {order ? <section className="surface-card p-5 grid md:grid-cols-2 gap-5 text-[12px]">
      <div><h2 className="font-bold text-[14px] mb-3">اطلاعات مشتری</h2><p>ایمیل: {order.customer.email || "—"}</p><p className="mt-2">نشانی: {[order.customer.province, order.customer.city, order.customer.address].filter(Boolean).join("، ") || "—"}</p><p className="mt-2">تعداد سفارش: {detailNumber(order.customer.orderCount)}</p><p className="mt-2">ارزش خرید: {detailMoney(order.customer.totalSpent)}</p></div>
      <div><h2 className="font-bold text-[14px] mb-3">اطلاعات حمل</h2>{order.shipment ? <div className="space-y-2"><p>وضعیت: {({ draft: "آماده‌سازی", announced: "اعلام بار / ارسال", finalized: "نهایی و تحویل‌شده" } as Record<string, string>)[order.shipment.status] || order.shipment.status}</p><p>شرکت باربری: {order.shipment.shippingCompanyName || "—"}</p><p>مقصد: {order.shipment.destination || "—"}</p><p>نوع خودرو: {order.shipment.vehicleType || "—"}</p><p>کرایه: {detailMoney(order.shipment.freightAmount)}</p>{order.shipment.adminComment ? <p>{order.shipment.adminComment}</p> : null}</div> : <p>برای این سند اطلاعات حمل ثبت نشده است.</p>}</div>
    </section> : null}

      </div>
      <aside className="xl:col-span-4 min-w-0 space-y-4" aria-label="اطلاعات مرتبط با سند">
        <section className="surface-card p-5">
          <div className="flex items-center justify-between gap-3 mb-4"><h2 className="font-display font-bold text-[14px]">مشتری</h2>{record.customerId ? <Link data-document-control to={`/customer-profile/${record.customerId}`} className="text-[11.5px] font-semibold u-color-color-primary-600">مشاهده پروفایل</Link> : null}</div>
          <div className="flex items-center gap-3"><span className="icon-chip is-neutral size-10 shrink-0"><i aria-hidden="true" className="icon-user-round text-[17px]" /></span><p className="sales-document-customer-name break-words">{field("مشتری")}</p></div>
          <div className="mt-4 pt-3 border-t u-border-color-border-subtle space-y-3 text-[12px] u-color-text-tertiary">
            <p className="flex items-center gap-2.5"><span className="icon-chip is-neutral size-8 shrink-0"><i aria-hidden="true" className="icon-phone text-[13px]" /></span><span dir="ltr">{record.customerPhone || "شماره تماس ثبت نشده"}</span></p>
            <p className="flex items-center gap-2.5"><span className="icon-chip is-neutral size-8 shrink-0"><i aria-hidden="true" className="icon-calendar text-[13px]" /></span><span>تاریخ سند: {field("تاریخ")}</span></p>
          </div>
          {record.customerPhone ? <div data-document-control dir="rtl" className="mt-4 flex flex-wrap items-center justify-start gap-2">
            <a href={`tel:${record.customerPhone}`} className="btn btn-primary btn-sm"><i aria-hidden="true" className="icon-phone text-[12px]" />تماس با مشتری</a>
            <button type="button" className="btn btn-outline btn-sm" disabled={!record.customerId || !/^09\d{9}$/.test(normalizeCustomerMobile(record.customerPhone))} title={!record.customerId ? "شناسه مشتری برای ارسال پیام مشخص نیست" : !/^09\d{9}$/.test(normalizeCustomerMobile(record.customerPhone)) ? "شماره موبایل معتبر برای ارسال پیام ثبت نشده است" : undefined} onClick={() => { setMessageNotice(""); setMessageModalOpen(true); }}><i aria-hidden="true" className="icon-message-square text-[12px]" />ارسال sms</button>
          </div> : null}
          {messageNotice ? <p data-document-control role="status" className="text-[11.5px] u-color-color-success-600 mt-2">{messageNotice}</p> : null}
        </section>
        {extraFields.length ? <section className="surface-card p-5"><h2 className="font-display font-bold text-[14px] mb-4">اطلاعات تکمیلی</h2><dl className="space-y-3">{extraFields.map(f => <div key={f.label} className="flex flex-wrap items-start justify-between gap-2 text-[12px]"><dt className="u-color-text-tertiary">{f.label}</dt><dd className="font-semibold break-words">{f.value}</dd></div>)}</dl></section> : null}
      </aside>
    </div>
    {!record.archivedAt && <DocumentShare key={`${kind}:${id}`} kind={kind} record={record} getFiles={getFiles} />}
    <CustomerMessageModal
      key={`${kind}:${isOrder}:${id}:${record.customerId || "none"}`}
      open={messageModalOpen}
      onClose={() => setMessageModalOpen(false)}
      onSent={() => setMessageNotice("پیام به سامانه پیامک تحویل داده شد.")}
      customerId={record.customerId}
      customerName={record.customerName || field("مشتری")}
      phone={record.customerPhone}
    />
  </main>;
}

export const QuotationDetails = () => <SalesDocumentDetailsPage kind="quote" />;
export const ReservationDetails = () => <SalesDocumentDetailsPage kind="reservation" />;
export const ProductRequestDetails = () => <SalesDocumentDetailsPage kind="request" />;
export const InvoiceRecordDetails = () => <SalesDocumentDetailsPage kind="invoice" />;
