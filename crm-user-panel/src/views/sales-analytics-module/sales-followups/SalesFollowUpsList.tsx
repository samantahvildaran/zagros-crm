import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import { apiGet, apiPost } from "../../../core/api/apiClient";
import { all_routes } from "../../../routes/all_routes";
import type { FollowUpOptions } from "../../../core/api/salesFollowUpsApi";

type Definition = { id?: string; name?: string | null } | null;
type FollowUp = {
  id: string;
  customerId: string;
  createdAt: string;
  nextFollowUpAt: string | null;
  resultRegisteredAt: string | null;
  resultType: string | null;
  note: string | null;
  resultNote: string | null;
  successProbability: number | null;
  isActive?: boolean;
  customer?: { firstName?: string | null; lastName?: string | null; fullName?: string | null } | null;
  product?: { name?: string | null } | null;
  salesStage?: Definition;
  followUpMethod?: Definition;
  activityStatus?: Definition;
  priority?: Definition;
  referralSource?: Definition;
  purchasePower?: Definition;
  priceDecision?: Definition;
  customerNeeds?: Array<Definition>;
};

type Status = "done" | "overdue" | "scheduled" | "unscheduled";
const fa = (value: number) => value.toLocaleString("fa-IR");
const dateText = (value?: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  const diffMinutes = Math.round((Date.now() - date.getTime()) / 60000);
  const amount = Math.abs(diffMinutes);
  if (amount < 60) return diffMinutes >= 0 ? `${fa(Math.max(1, amount))} دقیقه پیش` : `${fa(Math.max(1, amount))} دقیقه دیگر`;
  const hours = Math.round(amount / 60);
  if (hours < 24) return diffMinutes >= 0 ? `${fa(hours)} ساعت پیش` : `${fa(hours)} ساعت دیگر`;
  const days = Math.round(hours / 24);
  return diffMinutes >= 0 ? `${fa(days)} روز پیش` : `${fa(days)} روز دیگر`;
};
const customerName = (row: FollowUp) =>
  row.customer?.fullName?.trim() || [row.customer?.firstName, row.customer?.lastName].filter(Boolean).join(" ") || "مشتری بدون نام";
const resultLabels: Record<string, string> = {
  catalog_sent: "ارسال کاتالوگ",
  activity_status_registered: "ثبت وضعیت فعالیت",
  in_person_meeting: "ملاقات حضوری",
};
const statusOf = (row: FollowUp): Status => {
  if (row.resultRegisteredAt || row.resultType) return "done";
  const deadline = row.nextFollowUpAt ? new Date(row.nextFollowUpAt).getTime() : NaN;
  if (Number.isFinite(deadline)) return deadline < Date.now() ? "overdue" : "scheduled";
  return "unscheduled";
};
const statusMeta: Record<Status, { label: string; tone: string; icon: string }> = {
  done: { label: "نتیجه ثبت شده", tone: "badge-success", icon: "icon-circle-check" },
  overdue: { label: "موعد گذشته", tone: "badge-warning", icon: "icon-clock-alert" },
  scheduled: { label: "در انتظار پیگیری", tone: "badge-info", icon: "icon-calendar-clock" },
  unscheduled: { label: "بدون موعد", tone: "badge-neutral", icon: "icon-clock" },
};
const field = (label: string, value?: string | null) => ({ label, value: value || "—" });

export default function SalesFollowUpsList({ options, refreshKey }: { options: FollowUpOptions | null; refreshKey?: string }) {
  const [rows, setRows] = useState<FollowUp[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [stage, setStage] = useState("all");
  const [status, setStatus] = useState("all");
  const [visibleCount, setVisibleCount] = useState(10);
  const [selected, setSelected] = useState<FollowUp | null>(null);
  const [resultFollowUp, setResultFollowUp] = useState<FollowUp | null>(null);
  const [resultType, setResultType] = useState<string | null>(null);
  const [resultNote, setResultNote] = useState("");
  const [resultSaving, setResultSaving] = useState(false);
  const [resultError, setResultError] = useState("");
  const beginResult = (row: FollowUp) => {
    if (statusOf(row) === "done") return;
    setSelected(null);
    setResultFollowUp(row);
    setResultType(null);
    setResultNote("");
    setResultError("");
  };
  const saveResult = async () => {
    if (!resultFollowUp || resultSaving) return;
    if (!resultType || !Object.hasOwn(resultLabels, resultType)) {
      setResultError("نوع نتیجه را از فهرست انتخاب کنید.");
      return;
    }
    if (!resultNote.trim()) {
      setResultError("نتیجه واقعی گفتگو یا اقدام انجام‌شده را توضیح دهید.");
      return;
    }
    setResultSaving(true);
    setResultError("");
    try {
      const response = await apiPost<{ success: boolean; data?: { id?: string; resultRegisteredAt?: string | null } }>(
        `/sales-followups/${encodeURIComponent(resultFollowUp.id)}/result`,
        { resultType, note: resultNote.trim().slice(0, 2000) },
      );
      if (!response?.success || response.data?.id !== resultFollowUp.id || !response.data?.resultRegisteredAt) {
        throw new Error("ثبت نتیجه توسط سرور تأیید نشد؛ پیش از تلاش دوباره سابقه پیگیری را بررسی کنید.");
      }
      setResultFollowUp(null);
      await load();
    } catch (reason) {
      setResultError(reason instanceof Error ? reason.message : "ثبت نتیجه پیگیری ناموفق بود.");
    } finally {
      setResultSaving(false);
    }
  };

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiGet<FollowUp[]>("/sales-followups");
      setRows(Array.isArray(data) ? data : []);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "دریافت پیگیری‌های فروش ناموفق بود.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load, refreshKey]);

  const filtered = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("fa-IR");
    return rows.filter(row => {
      if (stage !== "all" && row.salesStage?.id !== stage) return false;
      if (status !== "all" && statusOf(row) !== status) return false;
      if (!query) return true;
      const searchable = [customerName(row), row.product?.name, row.followUpMethod?.name,
        row.salesStage?.name, row.note, row.resultNote].filter(Boolean).join(" ").toLocaleLowerCase("fa-IR");
      return searchable.includes(query);
    });
  }, [rows, search, stage, status]);

  const completed = rows.filter(row => statusOf(row) === "done").length;
  const overdue = rows.filter(row => statusOf(row) === "overdue").length;
  const upcoming = rows.filter(row => statusOf(row) === "scheduled").length;
  const summary = [
    { label: "کل پیگیری‌ها", value: rows.length, icon: "icon-list-checks", tone: "is-primary" },
    { label: "در انتظار پیگیری", value: upcoming, icon: "icon-calendar-clock", tone: "is-info" },
    { label: "موعد گذشته", value: overdue, icon: "icon-clock-alert", tone: "is-accent" },
    { label: "نتیجه ثبت‌شده", value: completed, icon: "icon-circle-check", tone: "is-success" },
  ];
  const hasFilters = Boolean(search.trim()) || stage !== "all" || status !== "all";
  const resetFilters = () => { setSearch(""); setStage("all"); setStatus("all"); setVisibleCount(10); };

  return (
    <section id="sales-followups-list" className="scroll-mt-20 space-y-4" aria-label="فهرست پیگیری‌های فروش" dir="rtl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-[17px] font-bold">فهرست پیگیری‌های فروش</h2>
          <p className="mt-1 text-[12px] u-color-text-tertiary">سوابق پیگیری مشتریان، موعدهای بعدی و نتایج ثبت‌شده</p>
        </div>
        <button type="button" className="btn btn-outline btn-sm !text-[12px]" onClick={() => void load()} disabled={loading}>
          <i className={`icon-refresh-cw ${loading ? "animate-spin" : ""}`} aria-hidden="true" /> به‌روزرسانی
        </button>
      </div>

      <div className="surface-card !overflow-hidden !p-0">
        <div className="grid grid-cols-2 divide-x divide-x-reverse divide-y divide-[var(--border-subtle)] sm:grid-cols-4 sm:divide-y-0">
          {summary.map(item => (
            <div key={item.label} className="flex min-w-0 items-center gap-3 p-3.5 lg:p-4">
              <span className={`icon-chip ${item.tone} size-9 shrink-0`}><i className={`${item.icon} text-[15px]`} aria-hidden="true" /></span>
              <div className="min-w-0">
                <p className="text-[18px] font-display font-bold leading-7">{loading ? "—" : fa(item.value)}</p>
                <p className="text-[11px] leading-5 u-color-text-tertiary">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="surface-card p-3.5 lg:p-4">
        <div className="grid min-w-0 grid-cols-1 items-end gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(220px,1fr)_minmax(170px,210px)_minmax(170px,210px)_auto]">
          <div className="min-w-0">
            <label htmlFor="followups-search" className="mb-1.5 block text-[11.5px] font-semibold u-color-text-secondary">جستجو</label>
            <div className="relative">
              <i className="icon-search pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[14px] u-color-text-tertiary" aria-hidden="true" />
              <input id="followups-search" type="search" value={search}
                onChange={event => { setSearch(event.target.value); setVisibleCount(10); }}
                placeholder="نام مشتری، محصول یا توضیحات پیگیری"
                className="field-control h-[38px] w-full min-w-0 !pr-9 text-[12.5px]" autoComplete="off" />
            </div>
          </div>
          <div className="min-w-0">
            <label className="mb-1.5 block text-[11.5px] font-semibold u-color-text-secondary">مرحله فروش</label>
            <Select aria-label="مرحله فروش" className="w-full" value={stage}
              options={[{ value: "all", label: "همه مراحل فروش" }, ...(options?.definitions.salesStages || []).map(item => ({ value: item.id, label: item.name }))]}
              onChange={value => { setStage(value || "all"); setVisibleCount(10); }} />
          </div>
          <div className="min-w-0">
            <label className="mb-1.5 block text-[11.5px] font-semibold u-color-text-secondary">وضعیت پیگیری</label>
            <Select aria-label="وضعیت پیگیری" className="w-full" value={status}
              options={[{ value: "all", label: "همه وضعیت‌ها" }, { value: "scheduled", label: "در انتظار پیگیری" },
                { value: "overdue", label: "موعد گذشته" }, { value: "done", label: "نتیجه ثبت‌شده" },
                { value: "unscheduled", label: "بدون موعد" }]}
              onChange={value => { setStatus(value || "all"); setVisibleCount(10); }} />
          </div>
          <button type="button" className="btn btn-outline btn-sm h-[38px] w-full whitespace-nowrap sm:w-auto" onClick={resetFilters} disabled={!hasFilters}>
            <i className="icon-rotate-ccw text-[13px]" aria-hidden="true" /> پاک‌کردن فیلترها
          </button>
        </div>
      </div>

      <div className="surface-card !overflow-hidden !p-0">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-4 py-3">
          <h3 className="text-[13px] font-bold">سوابق پیگیری</h3>
          <span className="text-[11px] u-color-text-tertiary">{loading ? "در حال بارگذاری…" : `${fa(filtered.length)} مورد`}</span>
        </div>
        {error ? (
          <div role="alert" className="p-6 text-center text-[12.5px] text-[var(--color-danger-600)]">
            {error} <button type="button" className="ms-2 underline" onClick={() => void load()}>تلاش دوباره</button>
          </div>
        ) : loading ? (
          <div role="status" className="p-10 text-center text-[12px] u-color-text-tertiary">در حال دریافت پیگیری‌های فروش…</div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center">
            <i className="icon-clipboard-list mb-2 inline-block text-[28px] u-color-text-tertiary" aria-hidden="true" />
            <p className="text-[12.5px] u-color-text-tertiary">{rows.length ? "پیگیری‌ای با این فیلترها یافت نشد." : "هنوز پیگیری فروشی ثبت نشده است."}</p>
            {hasFilters ? <button type="button" className="btn btn-outline btn-sm mt-3" onClick={resetFilters}>نمایش همه پیگیری‌ها</button> : null}
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto lg:block">
              <table className="data-table w-full min-w-[850px]">
                <thead><tr>
                  <th scope="col">مشتری و موضوع</th>
                  <th scope="col">روش و مرحله فروش</th>
                  <th scope="col">تاریخ ثبت</th>
                  <th scope="col">پیگیری بعدی</th>
                  <th scope="col">وضعیت پیگیری</th>
                  <th scope="col">جزئیات</th>
                </tr></thead>
                <tbody>{filtered.slice(0, visibleCount).map(row => {
                  const state = statusMeta[statusOf(row)];
                  return <tr key={row.id}>
                    <td className="!whitespace-normal"><div className="flex min-w-[160px] items-center gap-2.5">
                      <span className="icon-chip is-info size-9 shrink-0"><i className="icon-phone-call text-[14px]" aria-hidden="true" /></span>
                      <div className="min-w-0"><p className="text-[12.5px] font-bold">{customerName(row)}</p>
                        <p className="mt-1 max-w-[220px] truncate text-[11px] u-color-text-tertiary" title={row.product?.name || ""}>{row.product?.name || "بدون محصول"}</p>
                      </div></div>
                    </td>
                    <td><p className="text-[12px] font-semibold">{row.followUpMethod?.name || "—"}</p>
                      <p className="mt-1 text-[11px] u-color-text-tertiary">{row.salesStage?.name || "مرحله تعیین نشده"}</p></td>
                    <td className="text-[11.5px] u-color-text-secondary">{dateText(row.createdAt)}</td>
                    <td className="text-[11.5px] u-color-text-secondary">{dateText(row.nextFollowUpAt)}</td>
                    <td><span className={`badge-soft ${state.tone} !whitespace-nowrap !text-[10.5px]`}><i className={`${state.icon} text-[12px]`} aria-hidden="true" /> {state.label}</span></td>
                    <td><button type="button" className="btn btn-outline btn-sm !whitespace-nowrap !text-[11px]" onClick={() => setSelected(row)}>
                      <i className="icon-eye text-[12px]" aria-hidden="true" /> مشاهده جزئیات
                    </button></td>
                  </tr>;
                })}</tbody>
              </table>
            </div>
            <div className="divide-y divide-[var(--border-subtle)] lg:hidden">
              {filtered.slice(0, visibleCount).map(row => {
                const state = statusMeta[statusOf(row)];
                return <article key={row.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="icon-chip is-info size-9 shrink-0"><i className="icon-phone-call text-[14px]" aria-hidden="true" /></span>
                      <div className="min-w-0"><h4 className="truncate text-[12.5px] font-bold">{customerName(row)}</h4>
                        <p className="mt-1 truncate text-[11px] u-color-text-tertiary">{row.product?.name || "بدون محصول"}</p></div>
                    </div>
                    <span className={`badge-soft ${state.tone} shrink-0 !text-[10px]`}>{state.label}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 rounded-lg p-3 text-[11.5px] u-background-surface-sunken">
                    <div><p className="u-color-text-tertiary">روش پیگیری</p><p className="mt-1 font-semibold">{row.followUpMethod?.name || "—"}</p></div>
                    <div><p className="u-color-text-tertiary">مرحله فروش</p><p className="mt-1 font-semibold">{row.salesStage?.name || "—"}</p></div>
                    <div><p className="u-color-text-tertiary">زمان ثبت</p><p className="mt-1 font-semibold">{dateText(row.createdAt)}</p></div>
                    <div><p className="u-color-text-tertiary">پیگیری بعدی</p><p className="mt-1 font-semibold">{dateText(row.nextFollowUpAt)}</p></div>
                  </div>
                  <button type="button" className="btn btn-outline btn-sm w-full !text-[11.5px]" onClick={() => setSelected(row)}>
                    <i className="icon-eye text-[12px]" aria-hidden="true" /> مشاهده جزئیات پیگیری
                  </button>
                </article>;
              })}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] px-4 py-3 text-[11px] u-color-text-tertiary">
              <span>نمایش {fa(Math.min(visibleCount, filtered.length))} از {fa(filtered.length)} پیگیری</span>
              {visibleCount < filtered.length ? <button type="button" className="btn btn-outline btn-sm !text-[11px]" onClick={() => setVisibleCount(value => value + 10)}>
                مشاهده بیشتر <i className="icon-chevron-down" aria-hidden="true" />
              </button> : null}
            </div>
          </>
        )}
      </div>

      <Modal open={selected !== null} onClose={() => setSelected(null)} dialogClassName="!max-w-[640px] max-h-[85vh] overflow-y-auto p-5" labelledBy="sales-followup-details-title">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 id="sales-followup-details-title" className="font-display text-[15px] font-bold">جزئیات پیگیری فروش</h2>
            <p className="mt-1 text-[12px] u-color-text-secondary">{selected ? customerName(selected) : ""}</p>
          </div>
          <button type="button" className="header-icon-btn shrink-0" onClick={() => setSelected(null)} aria-label="بستن پنجره جزئیات">
            <i className="icon-x text-[15px]" aria-hidden="true" />
          </button>
        </div>
        {selected ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] p-3">
              <div><p className="text-[11px] u-color-text-tertiary">مشتری</p><p className="mt-1 text-[12.5px] font-bold">{customerName(selected)}</p></div>
              <span className={`badge-soft ${statusMeta[statusOf(selected)].tone}`}>{statusMeta[statusOf(selected)].label}</span>
            </div>
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                field("محصول", selected.product?.name),
                field("روش پیگیری", selected.followUpMethod?.name),
                field("مرحله فروش", selected.salesStage?.name),
                field("وضعیت فعالیت", selected.activityStatus?.name),
                field("اولویت پیگیری", selected.priority?.name),
                field("منبع معرفی", selected.referralSource?.name),
                field("قدرت خرید", selected.purchasePower?.name),
                field("تصمیم قیمت", selected.priceDecision?.name),
                field("نیازهای مشتری", selected.customerNeeds?.map(need => need?.name).filter(Boolean).join("، ")),
                field("احتمال موفقیت", selected.successProbability == null ? null : `${fa(Number(selected.successProbability))}٪`),
                field("تاریخ ثبت", dateText(selected.createdAt)),
                field("پیگیری بعدی", dateText(selected.nextFollowUpAt)),
                field("نوع نتیجه", selected.resultType ? resultLabels[selected.resultType] || selected.resultType : null),
                field("زمان ثبت نتیجه", dateText(selected.resultRegisteredAt)),
              ].map(item => <div key={item.label} className="min-w-0 rounded-lg p-3 u-background-surface-sunken">
                <dt className="text-[11px] u-color-text-tertiary">{item.label}</dt>
                <dd className="mt-1 break-words text-[12.5px] font-semibold">{item.value}</dd>
              </div>)}
            </dl>
            {selected.note ? <div className="rounded-lg border border-[var(--border-subtle)] p-3">
              <h3 className="mb-1.5 text-[12px] font-bold">شرح پیگیری</h3>
              <p className="whitespace-pre-wrap break-words text-[12.5px] leading-6 u-color-text-secondary">{selected.note}</p>
            </div> : null}
            {selected.resultNote ? <div className="rounded-lg border border-[var(--border-subtle)] p-3">
              <h3 className="mb-1.5 text-[12px] font-bold">توضیحات نتیجه</h3>
              <p className="whitespace-pre-wrap break-words text-[12.5px] leading-6 u-color-text-secondary">{selected.resultNote}</p>
            </div> : null}
            <div className="flex flex-wrap justify-end gap-2 border-t border-[var(--border-subtle)] pt-3">
              {statusOf(selected) !== "done" ? (
                <button type="button" className="btn btn-outline btn-sm !text-[12px]" onClick={() => beginResult(selected)}>
                  <i className="icon-check-circle" aria-hidden="true" /> ثبت نتیجه پیگیری
                </button>
              ) : null}
              <Link to={`${all_routes.customerProfile}/${selected.customerId}#customer-followups`} className="btn btn-primary btn-sm !text-[12px]" onClick={() => setSelected(null)}>
                <i className="icon-user-round" aria-hidden="true" /> پرونده مشتری
              </Link>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setSelected(null)}>بستن</button>
            </div>
          </div>
        ) : null}
      </Modal>
      <Modal open={resultFollowUp !== null} onClose={() => { if (!resultSaving) setResultFollowUp(null); }} dialogClassName="!max-w-[560px] p-5" labelledBy="follow-up-result-dialog-title">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 id="follow-up-result-dialog-title" className="font-display text-[14px] font-bold">ثبت نتیجه همین پیگیری</h2>
            <p className="mt-1 text-[11.5px] u-color-text-secondary">نتیجه در پرونده موجود ثبت می‌شود؛ وظیفه یا پیگیری تازه ساخته نمی‌شود.</p>
          </div>
          <button type="button" className="header-icon-btn" aria-label="بستن" disabled={resultSaving} onClick={() => setResultFollowUp(null)}><i className="icon-x" aria-hidden="true" /></button>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[12px] font-semibold">نوع نتیجه *</label>
            <Select aria-label="نوع نتیجه" className="w-full" value={resultType}
              placeholder="انتخاب نوع نتیجه" isSearchable={false} isDisabled={resultSaving}
              options={Object.entries(resultLabels).map(([value, label]) => ({ value, label }))}
              onChange={(value) => { setResultType(value); setResultError(""); }} />
          </div>
          <div>
            <label htmlFor="followup-result-note" className="mb-1.5 block text-[12px] font-semibold">توضیحات نتیجه *</label>
            <textarea id="followup-result-note" value={resultNote} disabled={resultSaving} maxLength={2000} rows={3}
              onChange={(event) => { setResultNote(event.target.value); setResultError(""); }}
              className="field-control w-full text-[12px] leading-6" placeholder="نتیجه واقعی گفتگو یا اقدام انجام‌شده را بنویسید" />
          </div>
        </div>
        {resultError ? <p role="alert" className="mt-3 text-[11.5px] text-[var(--color-danger-600)]">{resultError}</p> : null}
        <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
          <button type="button" className="btn btn-outline btn-sm" disabled={resultSaving} onClick={() => setResultFollowUp(null)}>انصراف</button>
          <button type="button" className="btn btn-primary btn-sm" disabled={resultSaving || !resultType || !resultNote.trim()} onClick={() => void saveResult()}>
            <i className={resultSaving ? "icon-loader-circle animate-spin" : "icon-check"} aria-hidden="true" /> {resultSaving ? "در حال ثبت…" : "ثبت نتیجه"}
          </button>
        </div>
      </Modal>
    </section>
  );
}
