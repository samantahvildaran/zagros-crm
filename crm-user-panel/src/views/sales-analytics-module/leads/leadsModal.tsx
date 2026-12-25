import AiPrefillNotice from "../../../components/ai/AiPrefillNotice";
import AmountInput from "../../../components/amount-input/AmountInput";
import { useEffect, useId, useMemo, useState, type ChangeEvent } from "react";
import DatePicker from "../../../components/date-picker/DatePicker";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import AsyncEntitySelect from "../../../components/select/AsyncEntitySelect";
import { apiGet, apiPatch, apiPost } from "../../../core/api/apiClient";
import { validateCustomerName, validateCustomerPhone } from "../../../utils/customerFormValidation";
import LeadScorePanel from "./LeadScorePanel";
import "./leadsModal.css";
import { type LeadQualification, type LeadBoardStage } from "./leadScoring";

export type LeadDefinition = {
  id: string;
  name: string | null;
  type: string;
  isActive?: boolean;
  sortOrder?: number;
};

export type LeadUserOption = {
  id: string;
  firstName: string;
  familyName: string;
  jobTitle?: string | null;
};

export type LeadCustomerOption = {
  id: string;
  loyaltyTier?: string | null;
  loyaltyLevel?: string | null;
  customerTypeDefinition?: { name?: string | null } | null;
  firstName: string;
  lastName: string;
  phone?: string | null;
  email?: string | null;
};

export type LeadOptionsResponse = {
  definitions: LeadDefinition[];
  users: LeadUserOption[];
  customers: LeadCustomerOption[];
  currentUserId: string;
};

export type LeadApiRecord = {
  boardStage?: LeadBoardStage;
  qualification?: LeadQualification;
  score?: number;
  temperature?: "cold" | "warm" | "hot";
  id: string;
  title: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string | null;
  customerId: string | null;
  sourceDefinitionId: string | null;
  statusDefinitionId: string | null;
  salesStageDefinitionId: string | null;
  industryDefinitionId: string | null;
  assignedUserId: string | null;
  estimatedValue: number | string | null;
  nextFollowUpAt: string | null;
  notes: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  source?: LeadDefinition | null;
  status?: LeadDefinition | null;
  salesStage?: LeadDefinition | null;
  industry?: LeadDefinition | null;
  assignedUser?: LeadUserOption | null;
  customer?: LeadCustomerOption | null;
  matchingCustomer?: LeadCustomerOption | null;
};

export type LeadCreatePayload = {
  qualification?: LeadQualification;
  title: string;
  firstName: string;
  lastName: string;
  phone: string;
  email?: string | null;
  customerId?: string | null;
  sourceDefinitionId?: string | null;
  statusDefinitionId?: string | null;
  salesStageDefinitionId?: string | null;
  industryDefinitionId?: string | null;
  assignedUserId?: string | null;
  estimatedValue?: number | null;
  nextFollowUpAt?: string | null;
  notes?: string | null;
  isActive: boolean;
};

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";

const normalizePhone = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/\D/g, "")
    .slice(0, 11);

const option = (id: string, label: string) => ({ value: id, label });

const definitionOptions = (definitions: LeadDefinition[], type: string) =>
  definitions
    .filter((item) => item.type === type && item.isActive !== false)
    .map((item) => option(item.id, item.name || "بدون عنوان"));

const emptyPayload = (): LeadCreatePayload => ({
  qualification: { scores: {} },
  title: "",
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  customerId: "",
  sourceDefinitionId: "",
  statusDefinitionId: "",
  salesStageDefinitionId: "",
  industryDefinitionId: "",
  assignedUserId: "",
  estimatedValue: undefined,
  nextFollowUpAt: "",
  notes: "",
  isActive: true,
});

const preferredDefinition = (definitions: LeadDefinition[], type: string, tokens: string[]) => {
  const rows = definitions.filter((item) => item.type === type && item.isActive !== false);
  const found = rows.find((row) => {
    const value = String(row.name || "").toLocaleLowerCase("fa-IR");
    return tokens.some((token) => value.includes(token));
  });
  return found?.id || rows[0]?.id || "";
};

export const AddLeadModal = ({
  open,
  onClose,
  onCreated,
  lead,
  variant = "full",
  initialSuggestion,
  reviewFields,
  aiSuggestionId,
}: {
  open: boolean;
  initialSuggestion?: Partial<LeadCreatePayload>;
  reviewFields?: string[];
  aiSuggestionId?: string;
  onClose: () => void;
  onCreated?: (lead: LeadApiRecord) => void;
  lead?: LeadApiRecord | null;
  variant?: "quick" | "full";
}) => {
  const id = useId();
  const [values, setValues] = useState<LeadCreatePayload>(emptyPayload);
  const [optionsData, setOptionsData] = useState<LeadOptionsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [customerLabel, setCustomerLabel] = useState("");
  const [newCustomerOpen, setNewCustomerOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerError, setCustomerError] = useState("");
  const [customerSaving, setCustomerSaving] = useState(false);
  const [customerNotice, setCustomerNotice] = useState("");

  useEffect(() => {
    if (!open) return;
    setError("");
    setValues(lead ? { ...lead, email: lead.email || "", customerId: lead.customerId || "", sourceDefinitionId: lead.sourceDefinitionId || "", statusDefinitionId: lead.statusDefinitionId || "", salesStageDefinitionId: lead.salesStageDefinitionId || "", industryDefinitionId: lead.industryDefinitionId || "", assignedUserId: lead.assignedUserId || "", estimatedValue: lead.estimatedValue == null ? undefined : Number(lead.estimatedValue), nextFollowUpAt: lead.nextFollowUpAt || "", notes: lead.notes || "" }
      : { ...emptyPayload(), ...(initialSuggestion || {}),
          title: (initialSuggestion?.title || '').slice(0, 200), notes: (initialSuggestion?.notes || '').slice(0, 3000) });
    setCustomerLabel(lead?.customer ? `${lead.customer.firstName || ""} ${lead.customer.lastName || ""}`.trim()
      : (initialSuggestion ? `${initialSuggestion.firstName || ''} ${initialSuggestion.lastName || ''}`.trim() : ''));
    setNewCustomerOpen(false);
    setCustomerError("");
    setCustomerNotice("");
    setLoading(true);
    apiGet<LeadOptionsResponse>("/leads/options")
      .then((result) => {
        setOptionsData(result);
        const matched = !lead && initialSuggestion?.customerId
          ? result.customers.find(c => c.id === initialSuggestion.customerId) : undefined;
        if (matched) setCustomerLabel(`${matched.firstName || ''} ${matched.lastName || ''}`.trim());
        setValues((current) => ({
          ...current,
          ...(!lead && matched ? { customerId: matched.id, firstName: matched.firstName || '', lastName: matched.lastName || '', phone: matched.phone || '', email: matched.email || '' } : {}),
          assignedUserId: lead ? lead.assignedUserId || "" : (initialSuggestion?.assignedUserId && result.users.some(u => u.id === initialSuggestion.assignedUserId) ? initialSuggestion.assignedUserId : result.currentUserId || ""),
          statusDefinitionId: lead ? lead.statusDefinitionId || "" : (initialSuggestion?.statusDefinitionId && result.definitions.some(d => d.id === initialSuggestion.statusDefinitionId && d.type === 'lead_status' && d.isActive !== false) ? initialSuggestion.statusDefinitionId : (initialSuggestion ? "" : preferredDefinition(result.definitions, "lead_status", ["جدید"]))),
          salesStageDefinitionId: lead ? lead.salesStageDefinitionId || "" : (initialSuggestion?.salesStageDefinitionId && result.definitions.some(d => d.id === initialSuggestion.salesStageDefinitionId && d.type === 'sales_stage' && d.isActive !== false) ? initialSuggestion.salesStageDefinitionId : ''),
        }));
      })
      .catch((reason) => setError(reason instanceof Error ? reason.message : "دریافت گزینه‌های سرنخ ناموفق بود"))
      .finally(() => setLoading(false));
  }, [open, lead, initialSuggestion]);

  const definitions = optionsData?.definitions || [];
  const sourceOptions = useMemo(() => definitionOptions(definitions, "referral_source"), [definitions]);
  const stageOptions = useMemo(() => definitionOptions(definitions, "sales_stage"), [definitions]);
  const industryOptions = useMemo(() => definitionOptions(definitions, "industry"), [definitions]);

  const setText = (field: "title" | "notes") =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((current) => ({ ...current, [field]: event.target.value }));

  const submit = async () => {
    if (saving || customerSaving) return;
    if (newCustomerOpen) return setError("ابتدا مشتری جدید را ثبت کنید یا ثبت سریع مشتری را ببندید.");
    setError("");
    if (!values.customerId) return setError("مشتری را انتخاب یا ثبت کنید.");

    const payload: LeadCreatePayload = {
      ...values,
      title: values.title.trim(),
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      phone: values.phone,
      email: values.email?.trim() || (lead ? null : undefined),
      customerId: values.customerId || (lead ? null : undefined),
      sourceDefinitionId: values.sourceDefinitionId || (lead ? null : undefined),
      statusDefinitionId: values.statusDefinitionId || (lead ? null : undefined),
      salesStageDefinitionId: values.salesStageDefinitionId || (lead ? null : undefined),
      industryDefinitionId: values.industryDefinitionId || (lead ? null : undefined),
      assignedUserId: values.assignedUserId || (lead ? null : undefined),
      estimatedValue:
        values.estimatedValue === undefined || values.estimatedValue === null || Number.isNaN(Number(values.estimatedValue))
          ? (lead ? null : undefined)
          : Number(values.estimatedValue),
      nextFollowUpAt: values.nextFollowUpAt || (lead ? null : undefined),
      notes: values.notes?.trim() || (lead ? null : undefined),
    };

    try {
      setSaving(true);
      const customerResponse = await apiGet<{ success: boolean; data?: { firstName?: string; lastName?: string; fullName?: string; mobile?: string | null; phone?: string | null; email?: string | null } }>(`/customers/${values.customerId}`);
      const customer = customerResponse.data;
      if (!customerResponse.success || !customer) throw new Error("دریافت اطلاعات مشتری ناموفق بود؛ دوباره تلاش کنید.");
      const phone = normalizePhone(customer.mobile || customer.phone || "");
      if (!/^09\d{9}$/.test(phone)) throw new Error("شماره همراه مشتری انتخاب‌شده معتبر نیست؛ اطلاعات مشتری را اصلاح کنید.");
      payload.firstName = customer.firstName ?? customer.fullName ?? "";
      payload.lastName = customer.lastName || "";
      payload.phone = phone;
      payload.email = customer.email || null;
      payload.title = values.title.trim() || `سرنخ ${customer.fullName || `${payload.firstName} ${payload.lastName}`.trim() || "مشتری"}`;
      const created = lead ? await apiPatch<LeadApiRecord>(`/leads/${lead.id}`, payload) : await apiPost<LeadApiRecord>("/leads", payload);
      if (!created || typeof created.id !== 'string' || !created.id) throw new Error('سرنخ در سرور تأیید نشده است؛ وضعیت فهرست را بررسی کنید.');
      if (!lead && aiSuggestionId && created.id) {
        await apiPost('/ai/suggestion-decisions', { suggestionKey: aiSuggestionId, status: 'accepted', feedback: `CREATE_LEAD:${created.id}` }).catch(() => undefined);
      }
      onCreated?.(created);
      onClose();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "ثبت سرنخ ناموفق بود");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal open={open} onClose={() => { if (!saving && !customerSaving) onClose(); }} labelledBy={`${id}-title`} dialogClassName="!max-w-[760px] p-5 max-h-[90vh] overflow-y-auto">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 id={`${id}-title`} className="font-display font-bold text-[18px]">{lead ? "ویرایش سرنخ" : variant === "quick" ? "ثبت سریع سرنخ" : "سرنخ جدید"}</h2>
          <p className="text-[11.5px] mt-1 u-color-text-tertiary">انتخاب مشتری و ارزیابی سرنخ فروش کاشی</p>
        </div>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose} disabled={saving || customerSaving}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>

      {!lead && <AiPrefillNotice fields={reviewFields} />}
      {error && <div className="mb-4 rounded-lg border border-[var(--color-danger-300)] bg-[color-mix(in_oklab,var(--color-danger-500)_8%,transparent)] px-3 py-2 text-[12px] u-color-color-danger-600">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div className="md:col-span-2">
          <label className={LABEL} htmlFor={`${id}-title-input`}>عنوان سرنخ (اختیاری)</label>
          <input id={`${id}-title-input`} className="w-full field-control" value={values.title} onChange={setText("title")} placeholder="در صورت خالی بودن، از نام مشتری ساخته می‌شود" disabled={loading || saving} />
        </div>
        <div className="md:col-span-2 space-y-2">
          <div className="flex items-center justify-between gap-2"><label className={LABEL}>مشتری مرتبط <span className="u-color-color-danger-600">*</span></label>
            <button type="button" className="btn btn-outline !text-[11px]" disabled={loading || saving || customerSaving} onClick={() => {
              setNewCustomerOpen(!newCustomerOpen); setCustomerName(`${values.firstName} ${values.lastName}`.trim()); setCustomerPhone(values.phone); setCustomerError("");
            }}>{newCustomerOpen ? "بستن ثبت مشتری" : "+ ثبت سریع مشتری"}</button>
          </div>
          <AsyncEntitySelect key={values.customerId || "no-customer"} entity="customer" value={values.customerId || null} selectedLabel={customerLabel} onChange={(value, entity) => {
            const customer = entity && "fullName" in entity ? entity : null;
            setCustomerLabel(customer?.fullName || "");
            setCustomerNotice("");
            setValues(current => ({ ...current, customerId: value || "", ...(customer ? { firstName: customer.fullName, lastName: "", phone: normalizePhone(customer.mobile || customer.phone || current.phone) } : {}) }));
          }} placeholder="انتخاب از لیست یا جستجوی نام و شماره مشتری" isClearable isDisabled={loading || saving || customerSaving || newCustomerOpen} />
          {customerNotice && <p role="status" className="text-[12px] u-color-color-primary-600">{customerNotice}</p>}
          {newCustomerOpen && <div className="rounded-lg border u-border-color-border-subtle p-3 space-y-3 u-background-surface-sunken">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label htmlFor={`${id}-customer-name`} className={LABEL}>نام مشتری</label><input id={`${id}-customer-name`} maxLength={50} value={customerName} onChange={e => setCustomerName(e.target.value)} disabled={customerSaving} className="w-full field-control" /></div>
              <div><label htmlFor={`${id}-customer-phone`} className={LABEL}>شماره همراه مشتری</label><input id={`${id}-customer-phone`} value={customerPhone} onChange={e => setCustomerPhone(normalizePhone(e.target.value))} disabled={customerSaving} dir="ltr" inputMode="tel" className="w-full field-control" /></div>
            </div>
            {customerError && <p role="alert" className="text-[12px] u-color-color-danger-600">{customerError}</p>}
            <button type="button" className="btn btn-primary !text-[12px]" disabled={customerSaving} onClick={async () => {
              if (customerSaving) return;
              const fullName = customerName.replace(/\s+/g, " ").trim();
              const phone = normalizePhone(customerPhone);
              const message = validateCustomerName(fullName, "نام مشتری", true, 50) || validateCustomerPhone(phone);
              if (message) { setCustomerError(message); return; }
              setCustomerError(""); setCustomerSaving(true);
              try {
                const result = await apiPost<{ success: boolean; created?: boolean; message?: string; data?: { id: string; fullName?: string; firstName?: string; lastName?: string; phone?: string; mobile?: string } }>("/customers", { fullName, phone, isActive: true });
                if (!result.success || !result.data?.id) throw new Error(result.message || "ثبت مشتری ناموفق بود");
                const savedName = result.data.fullName || `${result.data.firstName || ""} ${result.data.lastName || ""}`.trim() || fullName;
                setCustomerLabel(savedName);
                setValues(current => ({ ...current, customerId: result.data!.id, firstName: savedName, lastName: "", phone: result.data?.mobile || result.data?.phone || phone }));
                setNewCustomerOpen(false);
                setCustomerNotice(result.created === false ? "مشتری از قبل ثبت شده بود و انتخاب شد." : "مشتری ثبت و برای این سرنخ انتخاب شد.");
              } catch (reason) { setCustomerError(reason instanceof Error ? reason.message : "ثبت مشتری ناموفق بود"); }
              finally { setCustomerSaving(false); }
            }}>{customerSaving ? "در حال ثبت مشتری…" : "ثبت و انتخاب مشتری"}</button>
          </div>}
        </div>
        <div className="md:col-span-2">
          <label className={LABEL}>نوع مشتری</label>
          <Select options={industryOptions} value={values.industryDefinitionId || null} onChange={(value) => setValues((current) => ({ ...current, industryDefinitionId: value || "" }))} placeholder={industryOptions.length ? "انتخاب نوع مشتری از فهرست صنعت" : "صنعتی در تعاریف ثبت نشده است"} isClearable isDisabled={loading || saving || customerSaving || industryOptions.length === 0} />
          <p className="mt-1 text-[10.5px] u-color-text-tertiary">گزینه‌ها از بخش تعاریف صنعت در مدیریت دریافت می‌شوند.</p>
        </div>
        <div className="md:col-span-2">
          <LeadScorePanel scores={values.qualification?.scores} onChange={scores => setValues(current => ({ ...current, qualification: { ...current.qualification, scores } }))} disabled={loading || saving || customerSaving} />
          {!lead && initialSuggestion && (!initialSuggestion.qualification?.scores || Object.keys(initialSuggestion.qualification.scores).length < 5) && (
            <p className="mt-2 text-[11px] u-color-text-tertiary">امتیازهای بدون شواهد هنوز ارزیابی نشده‌اند؛ مجموع ناقص نباید به‌عنوان سرنخ سرد تلقی شود. موارد نامشخص را پس از بررسی تکمیل کنید.</p>
          )}
        </div>
        <div className="md:col-span-2">
          <label className={LABEL} htmlFor={`${id}-notes`}>کامنت / توضیحات سرنخ</label>
          <textarea id={`${id}-notes`} rows={3} className="w-full field-control resize-y" value={values.notes || ""} onChange={setText("notes")} placeholder="کامنت و نکات تکمیلی را بعد از امتیازدهی ثبت کنید..." disabled={loading || saving || customerSaving} />
        </div>
        {variant === "full" && <details className="lead-extra-fields md:col-span-2" open>
          <summary className="lead-extra-fields__header">
            <span className="lead-extra-fields__icon" aria-hidden="true"><i className="icon-sliders-horizontal" /></span>
            <span className="lead-extra-fields__heading"><span className="lead-extra-fields__title">اطلاعات تکمیلی سرنخ</span><span className="lead-extra-fields__hint">جزئیات فروش و برنامه پیگیری</span></span>
            <span className="lead-extra-fields__optional">اختیاری</span>
            <i className="icon-chevron-down lead-extra-fields__chevron" aria-hidden="true" />
          </summary>
          <div className="lead-extra-fields__body grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div className="md:col-span-2">
          <label className={LABEL}>منبع</label>
          <Select options={sourceOptions} value={values.sourceDefinitionId || null} onChange={(value) => setValues((current) => ({ ...current, sourceDefinitionId: value || "" }))} placeholder="انتخاب منبع" isClearable isDisabled={loading || saving} />
        </div>
        <p className="md:col-span-2 text-[11.5px] u-color-text-tertiary">وضعیت تماس با جابه‌جایی کارت در برد سرنخ‌ها تعیین می‌شود.</p>
        <div>
          <label className={LABEL}>مرحله فروش</label>
          <Select options={stageOptions} value={values.salesStageDefinitionId || null} onChange={(value) => setValues((current) => ({ ...current, salesStageDefinitionId: value || "" }))} placeholder="انتخاب مرحله" isClearable isDisabled={loading || saving} />
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-value`}>ارزش تخمینی (ریال)</label>
          <AmountInput id={`${id}-value`} min="0" className="w-full field-control" value={values.estimatedValue ?? ""} onValueChange={(rawValue) => setValues((current) => ({ ...current, estimatedValue: rawValue === "" ? undefined : Number(rawValue) }))} placeholder="0" disabled={loading || saving} />
        </div>
        <div>
          <label className={LABEL}>زمان پیگیری بعدی</label>
          <DatePicker calendar="jalali" enableTime dateFormat="Y-m-d H:i" value={values.nextFollowUpAt || null} onChange={(dates) => setValues((current) => ({ ...current, nextFollowUpAt: dates[0]?.toISOString() || "" }))} placeholder="انتخاب تاریخ و ساعت" disabled={loading || saving} />
        </div>
        <label className="md:col-span-2 flex items-center gap-2 rounded-lg p-3 u-background-surface-sunken text-[12.5px] font-medium cursor-pointer">
          <input type="checkbox" className="filter-check size-4 rounded u-accent-color-color-primary-600" checked={values.isActive} onChange={(event) => setValues((current) => ({ ...current, isActive: event.target.checked }))} disabled={loading || saving} />
          سرنخ فعال باشد
        </label>
          </div>
        </details>}
      </div>

      <div className="flex items-center gap-2 mt-5 pt-4 border-t u-border-color-border-subtle">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose} disabled={saving || customerSaving}>انصراف</button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={() => void submit()} disabled={loading || saving || customerSaving}>
          <i className="icon-user-plus text-[13px]" />
          {saving ? "در حال ثبت..." : lead ? "ذخیره تغییرات" : "ثبت سرنخ"}
        </button>
      </div>
    </Modal>
  );
};
