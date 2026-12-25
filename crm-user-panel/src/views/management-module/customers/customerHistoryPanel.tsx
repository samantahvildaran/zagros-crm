import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { apiGet, apiPost } from "../../../core/api/apiClient";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import { documentPagePath } from "../../../utils/salesDocumentDetails";

export type HistoryTab = "activities" | "notes" | "feedback" | "calls" | "sms";
type HistoryRow = {
  id: string; kind: "note" | "call" | "sms" | "followup" | "task" | "quote";
  title: string; body: string; occurredAt: string; actor: string; status: string | null;
  details: { direction?: string; durationSeconds?: number; source?: string; providerMessageId?: string; error?: string; total?: number };
};
type HistoryResponse = { data: HistoryRow[]; meta: { page: number; limit: number; total: number } };
const titles = { activities: "فعالیت‌ها", notes: "یادداشت‌ها", feedback: "فیدبک مشتری", calls: "تماس‌ها", sms: "اس‌ام‌اس‌های ارسال‌شده" };
const icons = { note: "icon-file-text", call: "icon-phone", sms: "icon-message-square", followup: "icon-clock", task: "icon-check-circle", quote: "icon-receipt" };
const statuses: Record<string, string> = {
  answered: "پاسخ داده‌شده", missed: "بی‌پاسخ", rejected: "ردشده", busy: "مشغول", failed: "ناموفق", canceled: "لغوشده",
  sent: "تحویل به سامانه پیامک", delivered: "تحویل به گیرنده", done: "انجام‌شده",
  draft: "پیش‌نویس", submitted: "ارسال‌شده", financial_approved: "تأیید مالی", manager_approved: "تأیید مدیر",
  awaiting_customer: "در انتظار مشتری", customer_approved: "تأیید مشتری", customer_rejected: "رد مشتری",
};
const date = (value: string, time = false) => {
  const parsed = new Date(value);
  if (!Number.isFinite(parsed.getTime())) return "—";
  return new Intl.DateTimeFormat("fa-IR", { timeZone: "Asia/Tehran", year: "numeric", month: "long", day: "numeric", ...(time ? { hour: "2-digit", minute: "2-digit" } as const : {}) }).format(parsed);
};

const CustomerHistoryPanel = ({ customerId, tab, smsRevision }: { customerId: string; tab: HistoryTab; smsRevision: number }) => {
  const [rows, setRows] = useState<HistoryRow[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<"desc" | "asc">("desc");
  const [revision, setRevision] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    apiGet<HistoryResponse>(`/customers/${encodeURIComponent(customerId)}/history`, { tab, page, sort, limit: 20 })
      .then((response) => {
        if (cancelled) return;
        setRows(response.data);
        setTotal(response.meta.total);
      })
      .catch((reason) => { if (!cancelled) setError(reason instanceof Error ? reason.message : "دریافت سوابق ناموفق بود."); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [customerId, tab, page, sort, revision, smsRevision]);

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (saving || tab !== "notes") return;
    if (!title.trim() || !body.trim()) { setFormError("عنوان و متن یادداشت را وارد کنید."); return; }
    if (title.trim().length > 50 || body.trim().length > 500) { setFormError("عنوان یادداشت حداکثر ۵۰ و متن آن حداکثر ۵۰۰ کاراکتر باشد."); return; }
    setSaving(true);
    setFormError("");
    try {
      await apiPost(`/customers/${encodeURIComponent(customerId)}/notes`, { title: title.trim(), body: body.trim() });
      setFormOpen(false);
      setTitle(""); setBody("");
      setPage(1); setRevision((value) => value + 1);
    } catch (reason) { setFormError(reason instanceof Error ? reason.message : "ذخیره ناموفق بود."); }
    finally { setSaving(false); }
  };

  const card = (row: HistoryRow) => (
    <article key={`${row.kind}-${row.id}`} className="rounded-xl border border-[var(--border-subtle)] p-4">
      <div className="flex items-start gap-3">
        <span className={`icon-chip ${row.kind === "call" ? "is-success" : "is-info"} size-9 shrink-0`}><i className={`${icons[row.kind]} text-[16px]`} aria-hidden="true" /></span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-[12.5px] font-semibold">{row.kind === "call" ? `تماس ${row.details.direction === "incoming" ? "ورودی" : "خروجی"}` : row.title}</p>
              <p className="text-[10.5px] mt-1 u-color-text-tertiary">{row.actor} · {date(row.occurredAt, true)}</p>
            </div>
            {row.status ? <span className={`badge-soft ${["failed", "customer_rejected"].includes(row.status) ? "badge-danger" : ["answered", "delivered", "done", "customer_approved"].includes(row.status) ? "badge-success" : "badge-neutral"}`}>{statuses[row.status] || row.status}</span> : null}
          </div>
          {row.body ? <p className="text-[12px] leading-6 whitespace-pre-wrap break-words mt-3 u-color-text-secondary">{row.body}</p> : null}
          {row.kind === "call" ? <p className="text-[11px] mt-2 u-color-text-tertiary">مدت تماس: {Number(row.details.durationSeconds || 0).toLocaleString("fa-IR")} ثانیه{row.details.source === "android" ? " · ثبت از موبایل" : ""}</p> : null}
          {row.kind === "sms" && row.details.error ? <p className="text-[11px] mt-2 u-color-color-danger-600">{row.details.error}</p> : null}
          {row.kind === "quote" ? <div className="flex items-center justify-between gap-2 mt-3"><span className="text-[11.5px]">{Number(row.details.total || 0).toLocaleString("fa-IR")} ریال</span><Link to={documentPagePath("quote", row.id)} className="btn btn-outline btn-sm !text-[11px]">مشاهده جزئیات</Link></div> : null}
        </div>
      </div>
    </article>
  );

  return (
    <>
      <section className="surface-card !p-0 overflow-hidden" aria-labelledby={`customer-${tab}-title`}>
        <div className="p-5 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2"><h2 id={`customer-${tab}-title`} className="font-display font-bold text-[14px]">{titles[tab]}</h2><span className="badge-soft badge-neutral">{total.toLocaleString("fa-IR")}</span></div>
          <div className="flex flex-wrap items-center gap-2">
            <Select
              inputId={`customer-${tab}-sort`}
              aria-label="مرتب‌سازی سوابق"
              className="w-[180px] max-w-full"
              options={[{ value: "desc", label: "جدیدترین ابتدا" }, { value: "asc", label: "قدیمی‌ترین ابتدا" }]}
              value={sort}
              isSearchable={false}
              onChange={(value) => { setSort(value === "asc" ? "asc" : "desc"); setPage(1); }}
            />
            <button type="button" className="header-icon-btn" aria-label="به‌روزرسانی سوابق" disabled={loading} onClick={() => setRevision((value) => value + 1)}><i className="icon-refresh-cw text-[14px]" /></button>
            {tab === "notes" ? <button type="button" className="btn btn-primary btn-sm" onClick={() => { setFormError(""); setFormOpen(true); }}><i className="icon-plus text-[13px]" />یادداشت جدید</button> : null}
          </div>
        </div>
        <div className="p-5 space-y-3" aria-busy={loading}>
          {loading ? <p role="status" className="text-[12px] py-6 text-center u-color-text-tertiary">در حال دریافت سوابق…</p> : error ? <p role="alert" className="text-[12px] u-color-color-danger-600">{error}</p> : rows.length ? rows.map((row, index) => (
            <div key={`${row.kind}-${row.id}`}>
              {tab === "activities" && (index === 0 || date(rows[index - 1].occurredAt) !== date(row.occurredAt)) ? <p className="mb-3 mt-4"><span className="badge-soft badge-info"><i className="icon-calendar text-[11px]" />{date(row.occurredAt)}</span></p> : null}
              {card(row)}
            </div>
          )) : <div className="py-10 text-center"><i className="icon-inbox text-[26px] u-color-text-tertiary" /><p className="text-[12.5px] mt-3 u-color-text-tertiary">{tab === "sms" ? "پیامک ارسال‌شده‌ای برای این مشتری ثبت نشده است." : tab === "notes" ? "یادداشتی برای این مشتری ثبت نشده است." : tab === "feedback" ? "فیدبکی برای محصولات این مشتری ثبت نشده است." : tab === "calls" ? "تماسی برای این مشتری ثبت نشده است." : "فعالیتی برای این مشتری ثبت نشده است."}</p></div>}
        </div>
        {!error && total > 20 ? <div className="px-5 pb-4 flex items-center justify-between gap-2 text-[11.5px]"><button type="button" className="btn btn-outline btn-sm" disabled={loading || page <= 1} onClick={() => setPage((value) => value - 1)}>قبلی</button><span>صفحه {page.toLocaleString("fa-IR")} از {Math.ceil(total / 20).toLocaleString("fa-IR")}</span><button type="button" className="btn btn-outline btn-sm" disabled={loading || page * 20 >= total} onClick={() => setPage((value) => value + 1)}>بعدی</button></div> : null}
      </section>

      <Modal open={tab === "notes" && formOpen} onClose={() => { if (!saving) setFormOpen(false); }} dialogClassName="!max-w-[520px] p-5" labelledBy="customer-history-form-title">
        <div className="flex items-center justify-between mb-4"><h2 id="customer-history-form-title" className="font-display text-[15px] font-bold">یادداشت جدید</h2><button type="button" className="header-icon-btn" disabled={saving} onClick={() => setFormOpen(false)} aria-label="بستن"><i className="icon-x" /></button></div>
        <form onSubmit={save} className="space-y-4">
          <div><label className="field-label" htmlFor="customer-note-title">عنوان یادداشت</label><input id="customer-note-title" className="field-control w-full" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={50} required disabled={saving} /></div>
          <div><label className="field-label" htmlFor="customer-history-body">متن یادداشت</label><textarea id="customer-history-body" rows={5} className="field-control w-full py-2 resize-y" value={body} onChange={(event) => setBody(event.target.value)} maxLength={500} required disabled={saving} /></div>
          {formError ? <p role="alert" className="text-[11.5px] u-color-color-danger-600">{formError}</p> : null}
          <div className="flex justify-end gap-2"><button type="button" className="btn btn-outline order-last" disabled={saving} onClick={() => setFormOpen(false)}>انصراف</button><button type="submit" className="btn btn-primary" disabled={saving}>{saving ? "در حال ذخیره…" : "ذخیره"}</button></div>
        </form>
      </Modal>
    </>
  );
};

export default CustomerHistoryPanel;
