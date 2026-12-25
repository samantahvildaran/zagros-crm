import { useCallback, useEffect, useMemo, useState, type KeyboardEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { DeleteRecordModal, SelectFieldModal } from "../shared/recordModals";
import { apiDelete, apiGet, apiPatch } from "../../../core/api/apiClient";
import { all_routes } from "../../../routes/all_routes";
import type { LeadApiRecord, LeadOptionsResponse } from "./leadsModal";
import { AddLeadModal } from "./leadsModal";
import LeadScorePanel from "./LeadScorePanel";
import { leadAssessment } from "./leadScoring";
import { leadBoardStage, LEAD_BOARD_COLUMNS, leadContact } from "./leadPresentation";
import { customerClassification, convertedLeadCustomer } from "./customerClassification";

type CustomerRelation = {
  id: string;
  firstName?: string;
  lastName?: string;
  phone?: string | null;
  email?: string | null;
  province?: string | null;
  city?: string | null;
  address?: string | null;
  postalCode?: string | null;
  metadata?: Record<string, unknown> | null;
};

type AssignedUser = {
  id: string;
  firstName?: string;
  familyName?: string;
  jobTitle?: string | null;
  email?: string | null;
  mobile?: string | null;
};

type LeadDetail = LeadApiRecord & {
  customer?: (CustomerRelation & { loyaltyTier?: string | null; loyaltyLevel?: string | null; customerTypeDefinition?: { name?: string | null } | null }) | null;
  assignedUser?: AssignedUser | null;
};

type FollowUp = {
  id: string;
  successProbability: number;
  note: string | null;
  nextFollowUpAt: string | null;
  resultType: string | null;
  resultNote: string | null;
  resultRegisteredAt: string | null;
  createdAt: string;
  updatedAt: string;
  product?: { id?: number; name?: string | null } | null;
  salesStage?: { id?: string; name?: string | null } | null;
  followUpMethod?: { id?: string; name?: string | null } | null;
  referralSource?: { id?: string; name?: string | null } | null;
  purchasePower?: { id?: string; name?: string | null } | null;
  activityStatus?: { id?: string; name?: string | null } | null;
  priority?: { id?: string; name?: string | null } | null;
};

type DialogName = "reassign" | "delete" | null;

const fa = (value: number) => value.toLocaleString("fa-IR");
const money = (value: number | string | null | undefined) =>
  value == null || value === "" ? "—" : `${Number(value || 0).toLocaleString("fa-IR")} ریال`;

const dateText = (value?: string | null, withTime = false) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    year: "numeric",
    month: "short",
    day: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  }).format(date);
};

const leadName = (lead?: LeadDetail | null) => {
  if (!lead) return "سرنخ";
  return leadContact(lead).name || lead.title || "سرنخ";
};

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

const userName = (user?: AssignedUser | null) =>
  user ? `${user.firstName || ""} ${user.familyName || ""}`.replace(/\s+/g, " ").trim() || "کاربر" : "بدون مسئول";

const metadataText = (metadata: Record<string, unknown> | null | undefined, keys: string[]) => {
  for (const key of keys) {
    const value = metadata?.[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return "";
};

const LeadView = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [lead, setLead] = useState<LeadDetail | null>(null);
  const [followUps, setFollowUps] = useState<FollowUp[]>([]);
  const [options, setOptions] = useState<LeadOptionsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [dialog, setDialog] = useState<DialogName>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  const load = useCallback(async () => {
    if (!id) return;
    try {
      setLoading(true);
      setError("");
      const [leadRow, followUpRows, optionRows] = await Promise.all([
        apiGet<LeadDetail>(`/leads/${id}`),
        apiGet<FollowUp[]>("/sales-followups", { leadId: id }),
        apiGet<LeadOptionsResponse>("/leads/options"),
      ]);
      setLead(leadRow);
      setFollowUps(Array.isArray(followUpRows) ? followUpRows : []);
      setOptions(optionRows);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "دریافت جزئیات سرنخ ناموفق بود");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void load();
  }, [load]);

  const name = leadName(lead);
  const boardStatus = LEAD_BOARD_COLUMNS.find(column => column.stage === leadBoardStage(lead))!;
  const statusName = boardStatus.label;
  const badge = { className: `badge-soft ${boardStatus.badge}`, icon: "icon-columns-3" };
  const contact = leadContact(lead);
  const owner = userName(lead?.assignedUser);
  const company = metadataText(lead?.customer?.metadata, ["businessName", "companyName", "company", "business_name"]);
  const manager = metadataText(lead?.customer?.metadata, ["managerName", "managerFullName", "manager_name"]);
  const liaison = metadataText(lead?.customer?.metadata, ["liaisonFullName", "liaisonName", "contactPerson", "contact_person"]);
  const website = metadataText(lead?.customer?.metadata, ["website", "site", "websiteUrl"]);
  const convertedCustomer = convertedLeadCustomer(lead);
  const customerDisplayName = `${lead?.customer?.firstName || ""} ${lead?.customer?.lastName || ""}`.replace(/\s+/g, " ").trim();
  const businessLabel = company || customerDisplayName || "بدون شرکت مرتبط";

  const sortedFollowUps = useMemo(
    () => [...followUps].sort((a, b) => new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime()),
    [followUps],
  );
  const lastActivityAt = sortedFollowUps[0]?.resultRegisteredAt || sortedFollowUps[0]?.updatedAt || sortedFollowUps[0]?.createdAt || null;
  const assessment = leadAssessment(lead?.qualification?.scores);
  const leadScore = assessment.score;

  const upcoming = useMemo(() => {
    const items: Array<{ key: string; title: string; detail: string }> = [];
    if (lead?.nextFollowUpAt) {
      items.push({ key: "lead-next", title: "پیگیری بعدی سرنخ", detail: dateText(lead.nextFollowUpAt, true) });
    }
    for (const item of sortedFollowUps) {
      if (!item.nextFollowUpAt) continue;
      items.push({
        key: item.id,
        title: item.product?.name || item.followUpMethod?.name || "پیگیری فروش",
        detail: dateText(item.nextFollowUpAt, true),
      });
      if (items.length >= 4) break;
    }
    return items;
  }, [lead?.nextFollowUpAt, sortedFollowUps]);

  const internalNotes = useMemo(
    () => String(lead?.notes || "").split(/\n+/).map((item) => item.trim()).filter(Boolean),
    [lead?.notes],
  );

  const ownerOptions = options?.users || [];
  const currentOwnerLabel = owner;

  const updateOwner = async (label: string) => {
    if (!lead) return;
    const user = ownerOptions.find((row) => `${row.firstName || ""} ${row.familyName || ""}`.replace(/\s+/g, " ").trim() === label);
    if (!user) return;
    try {
      await apiPatch(`/leads/${lead.id}`, { assignedUserId: user.id });
      setDialog(null);
      if (user.id !== options?.currentUserId) {
        navigate(all_routes.leads);
        return;
      }
      await load();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "تغییر مسئول ناموفق بود");
    }
  };

  const addNote = async () => {
    const text = noteDraft.trim();
    if (!lead || !text) return;
    try {
      setSavingNote(true);
      const notes = [lead.notes?.trim(), text].filter(Boolean).join("\n");
      await apiPatch(`/leads/${lead.id}`, { notes });
      setNoteDraft("");
      await load();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "ثبت یادداشت ناموفق بود");
    } finally {
      setSavingNote(false);
    }
  };

  const deleteLead = async () => {
    if (!lead) return;
    try {
      await apiDelete(`/leads/${lead.id}`);
      navigate(all_routes.leads);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "حذف سرنخ ناموفق بود");
      setDialog(null);
    }
  };

  if (loading) {
    return (
      <>
        <Breadcrumb title="جزئیات سرنخ" />
        <main className="p-4 lg:p-6 max-w-full mx-auto w-full" dir="rtl">
          <div className="surface-card p-8 text-center text-[12.5px] u-color-text-tertiary">در حال دریافت اطلاعات سرنخ…</div>
        </main>
      </>
    );
  }

  if (!lead) {
    return (
      <>
        <Breadcrumb title="جزئیات سرنخ" />
        <main className="p-4 lg:p-6 max-w-full mx-auto w-full" dir="rtl">
          <div className="surface-card p-8 text-center">
            <p className="text-[13px] u-color-color-danger-600">{error || "سرنخ پیدا نشد."}</p>
            <Link to={all_routes.leads} className="btn btn-outline !text-[12.5px] mt-4">بازگشت به سرنخ‌ها</Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Breadcrumb title={name} />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full" dir="rtl">
        {error && <div className="surface-card p-4 text-[12.5px] u-color-color-danger-600">{error}</div>}

        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto]">
            <div className="p-5 lg:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <Link to={all_routes.leads} className="header-icon-btn !size-9 shrink-0" aria-label="بازگشت به سرنخ‌ها" title="بازگشت به سرنخ‌ها">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                  <span className="icon-chip is-primary size-12 !rounded-xl text-[14px] font-bold shrink-0">{initials(name) || "س"}</span>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h1 className="font-display font-bold text-[20px]">{name}</h1>
                      <span className={badge.className}>
                        <i className={`${badge.icon} text-[9px]`} />
                        {statusName}
                      </span>
                      {lead.salesStage?.name && <span className="badge-soft badge-warning">{lead.salesStage.name}</span>}
                      <span className={`badge-soft ${assessment.badge}`}>{assessment.label}</span>
                    </div>
                    <p className="text-[12.5px] mt-1 u-color-text-tertiary">
                      {[businessLabel, lead.source?.name, owner ? `مسئول: ${owner}` : ""].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 mt-4">
                <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setEditOpen(true)}>ویرایش و امتیازدهی</button>
                {lead.customerId ? <Link to={`${all_routes.salesFollowUpAdd}?${new URLSearchParams({ customerId: lead.customerId, leadId: lead.id })}`} className="btn btn-outline !text-[12.5px]"><i aria-hidden="true" className="icon-plus" />ثبت پیگیری فروش</Link> : null}
                {contact.email ? (
                  <a href={`mailto:${contact.email}`} className="btn btn-outline !text-[12.5px]">
                    <i className="icon-mail text-[13px]" />
                    ایمیل
                  </a>
                ) : (
                  <button type="button" className="btn btn-outline !text-[12.5px]" disabled>
                    <i className="icon-mail text-[13px]" />
                    ایمیل
                  </button>
                )}
                <a href={`tel:${contact.phone}`} className="btn btn-outline !text-[12.5px]">
                  <i className="icon-phone text-[13px]" />
                  تماس
                </a>
                <Link to={all_routes.leads} className="btn btn-outline !text-[12.5px]">
                  <i className="icon-columns-3 text-[13px]" />تغییر وضعیت در برد
                </Link>
                <button type="button" className="btn btn-outline !text-[12.5px] u-color-color-danger-600" onClick={() => setDialog("delete")}>
                  <i className="icon-trash-2 text-[13px]" />
                  حذف
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-5">
                <div>
                  <p className="text-[11px] u-color-text-tertiary">منبع</p>
                  <p className="text-[15px] font-display font-bold mt-1">{lead.source?.name || "—"}</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">ایجادشده</p>
                  <p className="text-[15px] font-display font-bold mt-1">{dateText(lead.createdAt)}</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">آخرین پیگیری</p>
                  <p className="text-[15px] font-display font-bold mt-1 u-color-color-primary-600">{dateText(lastActivityAt)}</p>
                </div>
              </div>
            </div>

            <div className="p-5 lg:p-6 flex flex-col items-center justify-center text-center lg:w-56 u-background-linear-gradient-135deg-color-primary-700-color-pr">
              <p className="text-[11px] u-color-rgb-255-255-255-0-72 uppercase tracking-wide font-semibold">ارزش تخمینی</p>
              <p className="font-display font-bold text-[24px] u-color-fff mt-1">{money(lead.estimatedValue)}</p>
              <div className="h-px w-10 my-3 u-background-rgb-255-255-255-0-12" />
              <p className="text-[11px] u-color-rgb-255-255-255-0-72 uppercase tracking-wide font-semibold">امتیاز سرنخ</p>
              <p className="font-display font-bold text-[22px] u-color-fff mt-1">
                {leadScore == null ? "—" : fa(leadScore)}
                {leadScore != null && <span className="text-[12px] font-normal u-color-rgb-255-255-255-0-72">/۱۰۰</span>}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            <LeadScorePanel scores={lead.qualification?.scores} />
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3"><h2 className="font-display font-bold text-[14px]">اطلاعات تماس</h2></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 px-5 pb-5 text-[12.5px]">
                <p className="flex items-center gap-2"><i className="icon-mail text-[12px] u-color-text-tertiary" />{contact.email || "ایمیل ثبت نشده"}</p>
                <p className="flex items-center gap-2"><i className="icon-phone text-[12px] u-color-text-tertiary" /><span dir="ltr">{contact.phone || "—"}</span></p>
                <p className="flex items-center gap-2"><i className="icon-briefcase text-[12px] u-color-text-tertiary" />{lead.title || "عنوان ثبت نشده"}</p>
                <p className="flex items-center gap-2"><i className="icon-map-pin text-[12px] u-color-text-tertiary" />{[lead.customer?.city, lead.customer?.province].filter(Boolean).join("، ") || "موقعیت ثبت نشده"}</p>
                <p className="flex items-center gap-2"><i className="icon-building-2 text-[12px] u-color-text-tertiary" />{businessLabel}</p>
                <p className="flex items-center gap-2"><i className="icon-user-round text-[12px] u-color-text-tertiary" />{liaison || manager || "مسئول رابط ثبت نشده"}</p>
              </div>
            </div>

            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3 flex items-center justify-between">
                <h2 className="font-display font-bold text-[14px]">پیگیری‌های مرتبط</h2>
                <span className="badge-soft badge-neutral">{fa(followUps.length)} مورد</span>
              </div>
              {sortedFollowUps.length > 0 ? (
                <div className="divide-y divide-[var(--border-subtle)]">
                  {sortedFollowUps.slice(0, 6).map((item) => (
                    <div key={item.id} className="flex items-center gap-3 px-5 py-3.5">
                      <span className="icon-chip is-primary size-10 shrink-0"><i className="icon-handshake text-[16px]" /></span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-semibold truncate">{item.product?.name || item.followUpMethod?.name || "پیگیری فروش"}</p>
                        <p className="text-[11px] u-color-text-tertiary truncate">{item.note || item.resultNote || `ثبت‌شده در ${dateText(item.createdAt)}`}</p>
                      </div>
                      {item.salesStage?.name && <span className="badge-soft badge-info shrink-0">{item.salesStage.name}</span>}
                      <p className="text-[12px] font-semibold shrink-0 w-20 text-end">{fa(Number(item.successProbability || 0))}٪</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="px-5 py-8 text-center text-[12px] u-color-text-tertiary">برای این سرنخ هنوز پیگیری فروشی ثبت نشده است.</div>
              )}
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">اقدام بعدی</h2>
              {upcoming.length > 0 ? (
                <div className="space-y-2.5">
                  {upcoming.map((step) => (
                    <div key={step.key} className="flex items-start gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                      <span className="mt-0.5 size-4 rounded-full border-2 u-border-color-color-primary-500" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[12.5px] font-medium">{step.title}</span>
                        <span className="block text-[11px] mt-0.5 u-color-text-tertiary">{step.detail}</span>
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[12px] u-color-text-tertiary">اقدام بعدی برای این سرنخ ثبت نشده است.</p>
              )}
            </div>

            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">فعالیت</h2>
                <span className="text-[11.5px] u-color-text-tertiary">{fa(sortedFollowUps.length)} فعالیت ثبت‌شده</span>
              </div>
              {sortedFollowUps.length > 0 ? (
                <div className="space-y-0">
                  {sortedFollowUps.slice(0, 8).map((item, index) => (
                    <div key={item.id} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <span className="icon-chip is-info size-8 shrink-0"><i className="icon-message-circle text-[13px]" /></span>
                        {index < Math.min(sortedFollowUps.length, 8) - 1 && <span className="w-px flex-1 my-1 u-background-border-subtle" />}
                      </div>
                      <div className="pb-4">
                        <p className="text-[12.5px] font-medium">{item.resultNote || item.note || item.followUpMethod?.name || "پیگیری فروش ثبت شد"}</p>
                        <p className="text-[11px] mt-0.5 u-color-text-tertiary">{dateText(item.resultRegisteredAt || item.updatedAt || item.createdAt, true)} · {item.salesStage?.name || "بدون مرحله"}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[12px] u-color-text-tertiary">فعالیتی برای این سرنخ ثبت نشده است.</p>
              )}
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">یادداشت‌های داخلی</h2>
              <div className="space-y-3 mb-3">
                {internalNotes.length > 0 ? internalNotes.map((text, index) => (
                  <div key={`${index}-${text}`} className="flex items-start gap-2.5">
                    <span className="icon-chip is-neutral size-7 !rounded-full text-[10px] font-bold shrink-0 mt-0.5">{initials(owner) || "ک"}</span>
                    <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                      <p className="text-[12px]"><span className="font-semibold">{owner}</span></p>
                      <p className="text-[12.5px] mt-0.5">{text}</p>
                    </div>
                  </div>
                )) : <p className="text-[12px] u-color-text-tertiary">یادداشتی ثبت نشده است.</p>}
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="افزودن یادداشت داخلی…"
                  aria-label="یادداشت داخلی"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  value={noteDraft}
                  onChange={(event) => setNoteDraft(event.target.value)}
                  onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => {
                    if (event.key === "Enter" && !savingNote) void addNote();
                  }}
                />
                <button type="button" className="btn btn-primary !text-[12px]" onClick={() => void addNote()} disabled={savingNote || !noteDraft.trim()}>
                  {savingNote ? "در حال ثبت…" : "افزودن"}
                </button>
              </div>
            </div>
          </div>

          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13px]">مسئول</h2>
                <button type="button" className="text-[11px] font-semibold u-color-color-primary-600" onClick={() => setDialog("reassign")}>تغییر مسئول</button>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="icon-chip is-primary size-10 !rounded-full text-[11px] font-bold">{initials(owner) || "ک"}</span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">{owner}</span>
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">{lead.assignedUser?.jobTitle || "عنوان شغلی ثبت نشده"}</span>
                </span>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">شرکت / مشتری مرتبط</h2>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="icon-chip is-neutral size-10 shrink-0"><i className="icon-building-2 text-[16px]" /></span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">{businessLabel}</span>
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">{lead.industry?.name || "صنعت ثبت نشده"}</span>
                </span>
              </div>
              <div className="pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary"><i className="icon-map-pin text-[12px]" />{[lead.customer?.city, lead.customer?.province].filter(Boolean).join("، ") || "موقعیت ثبت نشده"}</p>
                <p className="flex items-center gap-2 u-color-text-tertiary"><i className="icon-globe text-[12px]" />{website || "وب‌سایت ثبت نشده"}</p>
                {convertedCustomer && <Link to={`${all_routes.customerProfile}/${convertedCustomer.id}`} className="inline-flex text-[11.5px] font-semibold u-color-color-primary-600">مشتری: {customerClassification(convertedCustomer)}</Link>}
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">ارزیابی سرنخ</h2>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1"><span>امتیاز سرنخ</span><span className="font-semibold">{fa(leadScore)}٪</span></div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken"><div className="h-full rounded-full u-background-color-success-500" style={{ width: `${leadScore || 0}%` }} /></div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1"><span>تعداد پیگیری</span><span className="font-semibold">{fa(followUps.length)}</span></div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken"><div className="h-full rounded-full u-background-color-primary-500" style={{ width: `${Math.min(100, followUps.length * 20)}%` }} /></div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1"><span>اطلاعات تماس</span><span className="font-semibold">{contact.complete ? "کامل" : "ناقص"}</span></div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken"><div className="h-full rounded-full" style={{ width: contact.complete ? "100%" : contact.phone || contact.name ? "50%" : "0%", backgroundColor: contact.complete ? "var(--color-success-500)" : "var(--color-warning-500)" }} /></div>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3"><h2 className="font-display font-bold text-[13px]">اسناد</h2></div>
              <div className="rounded-lg p-4 text-center u-background-surface-sunken">
                <i className="icon-file-text text-[18px] u-color-text-tertiary" />
                <p className="text-[11.5px] mt-2 u-color-text-tertiary">برای سرنخ‌ها در بک‌اند فعلی فایل ضمیمه تعریف نشده است.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <AddLeadModal open={editOpen} lead={lead} onClose={() => setEditOpen(false)} onCreated={() => void load()} />
      <SelectFieldModal
        open={dialog === "reassign"}
        onClose={() => setDialog(null)}
        title="تغییر مسئول"
        label="مسئول جدید"
        options={ownerOptions.map((row) => `${row.firstName || ""} ${row.familyName || ""}`.replace(/\s+/g, " ").trim() || "کاربر")}
        initial={currentOwnerLabel}
        confirmLabel="ثبت مسئول"
        onConfirm={(next) => void updateOwner(next)}
      />
      <DeleteRecordModal
        open={dialog === "delete"}
        onClose={() => setDialog(null)}
        title="این سرنخ حذف شود؟"
        message={`سرنخ «${name}» از فهرست فعال خارج می‌شود.`}
        keepLabel="نگه داشتن"
        deleteLabel="حذف سرنخ"
        onConfirm={() => void deleteLead()}
      />
    </>
  );
};

export default LeadView;
