import AiPrefillNotice from "../../../components/ai/AiPrefillNotice";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";
import DatePicker from "../../../components/date-picker/DatePicker";
import { apiPatch, apiPost, apiRequest } from "../../../core/api/apiClient";
import type { PreparedAiAction } from "../../../core/api/aiActionPreparation";
import {
  getFollowUpOptions,
  type FollowUpDefinition,
  type FollowUpOptions,
  type FollowUpPayload,
} from "../../../core/api/salesFollowUpsApi";
import { all_routes } from "../../../routes/all_routes";
import {
  emptyFollowUp,
  followUpPrompt,
  validateFollowUp,
} from "./followUpContext";
import FollowUpAiCard from "./FollowUpAiCard";
import SalesFollowUpsList from "./SalesFollowUpsList";
import "../leads/LeadScorePanel.css";

type ExistingFollowUp = Partial<FollowUpPayload> & {
  id: string;
  customerId: string;
  productId: number;
  customerNeeds?: Array<{ id: string }>;
};

const steps = [
  { title: "مشتری و مرحله فروش", detail: "انتخاب مشتری، محصول و مرحله فعلی" },
  { title: "جزئیات مذاکره", detail: "روش پیگیری، منبع و نیاز مشتری" },
  { title: "ارزیابی فروش", detail: "قیمت، قدرت خرید، اولویت و وضعیت" },
  { title: "پیگیری بعدی", detail: "زمان، احتمال موفقیت و یادداشت" },
];
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <p className="text-[12px] font-semibold u-color-text-secondary">
        {label}
      </p>
      {children}
    </div>
  );
}
function DefinitionSelect({
  label,
  items,
  value,
  disabled,
  onChange,
}: {
  label: string;
  items: FollowUpDefinition[];
  value?: string | null;
  disabled: boolean;
  onChange: (value: string | null) => void;
}) {
  return (
    <Field label={label}>
      <Select
        aria-label={label}
        options={items.map((item) => ({
          value: item.id,
          label: item.name,
          color: item.color || undefined,
        }))}
        value={value || null}
        onChange={onChange}
        isClearable
        isDisabled={disabled}
        placeholder={
          items.length ? "انتخاب " + label : "گزینه فعالی تعریف نشده"
        }
      />
    </Field>
  );
}

// These checks compare the saved PostgreSQL representation with the actual
// fields submitted by the employee. An HTTP 200 alone is NOT proof of a save.
const normalizeNote = (value: unknown) => String(value ?? '').replace(/\s+/g, ' ').trim();
const followUpFingerprint = (value: FollowUpPayload) => JSON.stringify({
  customerId: value.customerId,
  productId: value.productId,
  leadId: value.leadId || null,
  salesStageDefinitionId: value.salesStageDefinitionId || null,
  followUpMethodDefinitionId: value.followUpMethodDefinitionId || null,
  referralSourceDefinitionId: value.referralSourceDefinitionId || null,
  purchasePowerDefinitionId: value.purchasePowerDefinitionId || null,
  activityStatusDefinitionId: value.activityStatusDefinitionId || null,
  priceDecisionDefinitionId: value.priceDecisionDefinitionId || null,
  priorityDefinitionId: value.priorityDefinitionId || null,
  customerNeedDefinitionIds: [...(value.customerNeedDefinitionIds || [])].sort(),
  successProbability: value.successProbability,
  note: normalizeNote(value.note),
  nextFollowUpAt: value.nextFollowUpAt ? new Date(value.nextFollowUpAt).getTime() : null,
});
const savedFollowUpMatches = (saved: ExistingFollowUp, requested: FollowUpPayload): boolean => {
  const restored: FollowUpPayload = {
    customerId: saved.customerId,
    productId: saved.productId,
    leadId: saved.leadId || null,
    salesStageDefinitionId: saved.salesStageDefinitionId || null,
    followUpMethodDefinitionId: saved.followUpMethodDefinitionId || null,
    referralSourceDefinitionId: saved.referralSourceDefinitionId || null,
    purchasePowerDefinitionId: saved.purchasePowerDefinitionId || null,
    activityStatusDefinitionId: saved.activityStatusDefinitionId || null,
    priceDecisionDefinitionId: saved.priceDecisionDefinitionId || null,
    priorityDefinitionId: saved.priorityDefinitionId || null,
    customerNeedDefinitionIds: Array.isArray(saved.customerNeeds) ? saved.customerNeeds.map(row => row.id) : [],
    successProbability: Number(saved.successProbability),
    note: saved.note || '',
    nextFollowUpAt: saved.nextFollowUpAt || null,
  };
  return followUpFingerprint(restored) === followUpFingerprint(requested);
};

export default function SalesFollowUpAdd() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const action = (location.state as { aiSuggestedAction?: { type?: string; payload?: Partial<FollowUpPayload> } } | null)?.aiSuggestedAction;
  const [restoredAiAction, setRestoredAiAction] = useState<PreparedAiAction | null>(null);
  const [aiRestoreError, setAiRestoreError] = useState('');
  const aiChatId = searchParams.get('aiChatId');
  const aiMessageId = searchParams.get('aiMessageId');
  const aiCustomerId = searchParams.get('aiCustomerId');
  const hasServerActionReference = Boolean(aiChatId && aiMessageId &&
    /^[0-9a-f-]{36}$/i.test(aiChatId) && /^[0-9a-f-]{36}$/i.test(aiMessageId));
  const recovered = restoredAiAction?.action;
  const aiReviewFields = (location.state as { aiReviewFields?: string[] } | null)?.aiReviewFields || restoredAiAction?.reviewFields;
  const suggested = (action?.type === 'CREATE_FOLLOW_UP' ? action.payload :
    recovered?.type === 'CREATE_FOLLOW_UP' ? recovered.payload : undefined) as
    (Partial<FollowUpPayload> & { existingOpenFollowUpId?: string }) | undefined;
  const editFollowUpId = (location.state as { aiEditFollowUpId?: unknown } | null)?.aiEditFollowUpId ||
    (recovered?.type === 'VIEW_FOLLOW_UP' ? recovered.payload.followUpId : null);
  const existingFollowUpId = typeof editFollowUpId === 'string' && /^[0-9a-f-]{36}$/i.test(editFollowUpId) ? editFollowUpId : null;
  const [options, setOptions] = useState<FollowUpOptions | null>(null);
  const [values, setValues] = useState<FollowUpPayload>(emptyFollowUp);
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(true);
  const [retry, setRetry] = useState(0);
  const [loadError, setLoadError] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState<{
    id: string;
    customerId: string;
    leadId?: string | null;
  } | null>(null);
  const [uncertain, setUncertain] = useState(false);
  const [followUpAiWarnings, setFollowUpAiWarnings] = useState<string[]>([]);
  const initializedKey = useRef<string | null>(null);
  const savedOriginalFingerprint = useRef<string | null>(null);
  const inFlight = useRef(false);
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  // Navigation state is transient. Rebuild the exact authorized AI draft from
  // its persisted chat message if this form is refreshed or reopened by URL.
  useEffect(() => {
    if (action?.type || !hasServerActionReference || !aiChatId || !aiMessageId) return;
    let cancelled = false;
    setAiRestoreError('');
    void apiPost<PreparedAiAction | { requiresCustomer: true; message: string }>(
      `/ai/chat/${encodeURIComponent(aiChatId)}/messages/${encodeURIComponent(aiMessageId)}/prepare-action`,
      aiCustomerId && /^[0-9a-f-]{36}$/i.test(aiCustomerId) ? { customerId: aiCustomerId } : {},
    ).then(prepared => {
      if (cancelled) return;
      if ('requiresCustomer' in prepared) throw new Error(prepared.message);
      setRestoredAiAction(prepared);
    }).catch(reason => {
      if (!cancelled) setAiRestoreError(reason instanceof Error ? reason.message : 'بازیابی پیشنهاد هوش مصنوعی ناموفق بود.');
    });
    return () => { cancelled = true; };
  }, [action?.type, hasServerActionReference, aiChatId, aiMessageId, aiCustomerId, retry]);
  useEffect(() => {
    // Do not initialize a blank form while the verified draft is being restored.
    if (!action?.type && hasServerActionReference && !restoredAiAction) return;
    let active = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    const frame = requestAnimationFrame(() => {
      setLoading(true);
      setLoadError("");
      void getFollowUpOptions(controller.signal)
        .then(async (data) => {
          const existing = existingFollowUpId
            ? await apiRequest<ExistingFollowUp>(`/sales-followups/${encodeURIComponent(existingFollowUpId)}`, { signal: controller.signal })
            : null;
          if (!active) return;
          setOptions(data);
          const key = `${searchParams.toString()}|${(location.state as { aiSuggestionId?: string } | null)?.aiSuggestionId || ''}|${existingFollowUpId || ''}|${restoredAiAction?.preparedAt || ''}`;
          if (initializedKey.current !== key) {
            const initial = emptyFollowUp();
            const lead = data.leads.find(
              (row) => row.id === searchParams.get("leadId"),
            );
            const customerId =
              searchParams.get("customerId") || suggested?.customerId || lead?.customerId;
            if (
              customerId &&
              data.customers.some((row) => row.id === customerId)
            )
              initial.customerId = customerId;
            if (
              lead &&
              initial.customerId &&
              (!lead.customerId || lead.customerId === initial.customerId)
            ) {
              initial.leadId = lead.id;
              initial.referralSourceDefinitionId = lead.sourceDefinitionId;
              initial.salesStageDefinitionId =
                data.definitions.salesStages.some(
                  (row) => row.id === lead.salesStageDefinitionId,
                )
                  ? lead.salesStageDefinitionId
                  : null;
            }
            if (suggested?.productId && data.products.some(p => p.id === suggested.productId)) initial.productId = suggested.productId;
            if (suggested?.note) initial.note = suggested.note.slice(0, 4000);
            if (suggested?.leadId && data.leads.some(l => l.id === suggested.leadId && l.customerId === initial.customerId)) initial.leadId = suggested.leadId;
            const mapDefinition = [
              ['salesStageDefinitionId', data.definitions.salesStages],
              ['followUpMethodDefinitionId', data.definitions.followUpMethods],
              ['referralSourceDefinitionId', data.definitions.referralSources],
              ['purchasePowerDefinitionId', data.definitions.purchasePowers],
              ['activityStatusDefinitionId', data.definitions.activityStatuses],
              ['priceDecisionDefinitionId', data.definitions.priceDecisions],
              ['priorityDefinitionId', data.definitions.priorities],
            ] as const;
            for (const [key, definitions] of mapDefinition) {
              const id = suggested?.[key];
              if (id && definitions.some(d => d.id === id)) initial[key] = id;
            }
            if (suggested?.customerNeedDefinitionIds?.length) initial.customerNeedDefinitionIds =
              suggested.customerNeedDefinitionIds.filter(id => data.definitions.customerNeeds.some(d => d.id === id));
            if (typeof suggested?.successProbability === 'number' && Number.isInteger(suggested.successProbability) && suggested.successProbability >= 0 && suggested.successProbability <= 100)
              initial.successProbability = suggested.successProbability;
            if (suggested?.nextFollowUpAt && Number.isFinite(new Date(suggested.nextFollowUpAt).getTime()))
              initial.nextFollowUpAt = suggested.nextFollowUpAt;
            if (existing) {
              // Editing an authorized, already-open follow-up is not a new record.
              // The server GET endpoint validates the current user's ownership.
              if (!data.customers.some(row => row.id === existing.customerId) ||
                  !data.products.some(row => row.id === existing.productId)) {
                throw new Error('پیگیری موجود در محدوده مشتریان یا محصولات مجاز شما نیست.');
              }
              initial.customerId = existing.customerId;
              initial.productId = existing.productId;
              initial.leadId = existing.leadId && data.leads.some(row => row.id === existing.leadId && row.customerId === existing.customerId)
                ? existing.leadId : null;
              for (const [field, defs] of mapDefinition) {
                const value = existing[field];
                initial[field] = value && defs.some(row => row.id === value) ? value : null;
              }
              initial.customerNeedDefinitionIds = Array.isArray(existing.customerNeeds)
                ? existing.customerNeeds.map(row => row.id).filter(id => data.definitions.customerNeeds.some(row => row.id === id))
                : [];
              initial.successProbability = typeof existing.successProbability === 'number' && Number.isInteger(existing.successProbability)
                ? existing.successProbability : initial.successProbability;
              initial.note = typeof existing.note === 'string' ? existing.note : '';
              initial.nextFollowUpAt = existing.nextFollowUpAt || null;
            } else if (!initial.salesStageDefinitionId && !suggested) {
              initial.salesStageDefinitionId = data.definitions.salesStages[0]?.id || null;
            }
            savedOriginalFingerprint.current = existing ? followUpFingerprint(initial) : null;
            setValues(initial);
            setStep(0);
            setSaved(null);
            initializedKey.current = key;
            if (customerId && !initial.customerId)
              setError(
                "مشتری در فهرست مجاز ثبت پیگیری این حساب موجود نیست؛ مشتری را از فهرست انتخاب کنید.",
              );
          }
        })
        .catch((reason) => {
          if (active)
            setLoadError(
              controller.signal.aborted
                ? "دریافت اطلاعات طولانی شد؛ دوباره تلاش کنید."
                : reason instanceof Error
                  ? reason.message
                  : "دریافت اطلاعات فرم ناموفق بود.",
            );
        })
        .finally(() => {
          clearTimeout(timeout);
          if (active) setLoading(false);
        });
    });
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
      controller.abort();
    };
  }, [retry, searchParams, suggested, location.state, existingFollowUpId, restoredAiAction, aiRestoreError, hasServerActionReference, action?.type]);
  const update = <K extends keyof FollowUpPayload>(
    key: K,
    value: FollowUpPayload[K],
  ) => {
    setValues((previous) => ({ ...previous, [key]: value }));
    setError("");
  };
  const submit = async () => {
    if (!options || inFlight.current || uncertain) return;
    const validation = validateFollowUp(values, options);
    if (validation) {
      setError(validation);
      if (!values.customerId || !values.productId) setStep(0);
      return;
    }
    if (existingFollowUpId && savedOriginalFingerprint.current === followUpFingerprint(values)) {
      setError('هیچ تغییری در پیگیری قبلی انجام نشده است. این فرم در حالت ویرایش است و رکورد جدیدی ایجاد نمی‌کند.');
      setStep(3);
      return;
    }
    inFlight.current = true;
    setSaving(true);
    setError("");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 45000);
    let writeAcknowledged = false;
    try {
      const response = existingFollowUpId
        ? await apiPatch<{ id: string }>(`/sales-followups/${encodeURIComponent(existingFollowUpId)}`, values, { signal: controller.signal })
        : await apiPost<{ id: string }>("/sales-followups", values, { signal: controller.signal });
      if (!response || typeof response.id !== 'string' || !/^[0-9a-f-]{36}$/i.test(response.id) ||
          (existingFollowUpId && response.id !== existingFollowUpId))
        throw new Error('ذخیره پیگیری توسط سرور تأیید نشد؛ سوابق پیگیری را بررسی کنید.');
      writeAcknowledged = true;
      // Confirm the exact persisted record through the authenticated GET route.
      // Do not show a success message if the server returned an ID but silently
      // omitted or changed fields from the submitted form.
      const persisted = await apiRequest<ExistingFollowUp>(
        `/sales-followups/${encodeURIComponent(response.id)}`,
        { signal: controller.signal },
      );
      if (!persisted || persisted.id !== response.id || !savedFollowUpMatches(persisted, values)) {
        throw new Error('سرور به درخواست ثبت پاسخ داده است، اما همه اطلاعات ذخیره‌شده با فرم مطابقت ندارند. وضعیت پیگیری را در تاریخچه مشتری بررسی کنید.');
      }
      savedOriginalFingerprint.current = followUpFingerprint(values);
      const suggestionId = (location.state as { aiSuggestionId?: string } | null)?.aiSuggestionId;
      if (suggested && suggestionId && response.id) {
        await apiPost('/ai/suggestion-decisions', { suggestionKey: suggestionId, status: 'accepted', feedback: `CREATE_FOLLOW_UP:${response.id}` }).catch(() => undefined);
      }
      if (mounted.current)
        setSaved({
          id: response.id,
          customerId: values.customerId,
          leadId: values.leadId,
        });
    } catch (reason) {
      if (mounted.current) {
        const unknown = writeAcknowledged || controller.signal.aborted || reason instanceof TypeError;
        setUncertain(unknown);
        setError(
          controller.signal.aborted || reason instanceof TypeError
            ? 'ارتباط هنگام ثبت یا تأیید قطع شد؛ ممکن است داده ذخیره شده باشد. پیش از ارسال دوباره، تاریخچه مشتری را بررسی کنید.'
            : reason instanceof Error
              ? reason.message
              : 'ثبت پیگیری ناموفق بود.',
        );
      }
    } finally {
      clearTimeout(timeout);
      inFlight.current = false;
      if (mounted.current) setSaving(false);
    }
  };
  const next = () => {
    if (!options) return;
    const validation = validateFollowUp(values, options);
    if (validation) {
      setError(validation);
      return;
    }
    setError("");
    setStep((value) => Math.min(3, value + 1));
  };
  const prompt = options ? followUpPrompt(values, options) : "";
  const selectedCustomer = options?.customers.find(
    (row) => row.id === values.customerId,
  );
  const selectedProduct = options?.products.find(
    (row) => row.id === values.productId,
  );
  // رنگ یکپارچه نوار، نشانگر و درصد احتمال موفقیت.
  const probabilityAccent =
    values.successProbability < 10
      ? "#dc2626"
      : values.successProbability < 50
        ? "#ea580c"
        : values.successProbability < 70
          ? "#ca8a04"
          : "#16a34a";
  const disabled = saving || uncertain;
  return (
    <>
      <Breadcrumb title={existingFollowUpId ? "ویرایش پیگیری فروش" : "ثبت پیگیری فروش"} />
      <main
        className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full"
        dir="rtl"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display font-bold text-[21px]">
            {existingFollowUpId ? 'ویرایش پیگیری فروش' : 'ثبت پیگیری فروش'}
          </h1>
          <Link to={all_routes.leads} className="btn btn-outline !text-[12px]">
            سرنخ‌ها
          </Link>
        </div>
        {suggested && <AiPrefillNotice fields={aiReviewFields} />}
        {followUpAiWarnings.length > 0 && <AiPrefillNotice fields={followUpAiWarnings} />}
        {!existingFollowUpId && suggested?.existingOpenFollowUpId && (
          <div role="alert" className="surface-card px-4 py-3 text-[12px] text-[var(--text-secondary)]">
            برای این مشتری یک پیگیری باز دیگر وجود دارد. شما در حال <strong>ایجاد پیگیری جدید</strong> هستید؛ در صورت نیاز نداشتن به پرونده جداگانه، به پیگیری قبلی مراجعه کنید.
          </div>
        )}
        {aiRestoreError ? (
          <div role="alert" className="surface-card p-4 space-y-2 text-[12px]">
            <p>{aiRestoreError}</p>
            <button type="button" className="btn btn-outline" onClick={() => { setAiRestoreError(''); setRetry(value => value + 1); }}>
              تلاش دوباره
            </button>
          </div>
        ) : null}
        {existingFollowUpId && (
          <p className="surface-card px-4 py-3 text-[12px] text-[var(--text-secondary)]" role="status">
            برای این مشتری پیگیری باز وجود دارد. اطلاعات همان پیگیری در فرم کامل نمایش داده شده و با ذخیره، رکورد قبلی به‌روزرسانی می‌شود؛ پیگیری تکراری ساخته نمی‌شود.
          </p>
        )}
        {loading && !aiRestoreError ? (
          <div
            role="status"
            className="surface-card p-5 flex items-center gap-3 text-[12.5px]"
          >
            <i aria-hidden="true" className="icon-loader-circle animate-spin" />
            در حال دریافت مشتریان، محصولات و مراحل فروش…
          </div>
        ) : null}
        {loadError ? (
          <div role="alert" className="surface-card p-5 space-y-3">
            <p>{loadError}</p>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setRetry((value) => value + 1)}
            >
              تلاش دوباره
            </button>
          </div>
        ) : null}
        {saved ? (
          <section className="surface-card p-6 space-y-4">
            <h2
              role="status"
              className="font-bold text-[var(--color-success-600)]"
            >
              {existingFollowUpId ? 'تغییرات پیگیری فروش ذخیره شد' : 'پیگیری فروش ثبت شد'}
            </h2>
            <p className="text-[13px]">
              {existingFollowUpId ? 'تغییرات همان پیگیری قبلی در دیتابیس بررسی و تأیید شد؛ رکورد جدیدی ایجاد نشده است.' : 'پیگیری جدید در دیتابیس ثبت و اطلاعات آن با فرم تطبیق داده شد.'}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to={`${all_routes.customerProfile}/${saved.customerId}#customer-followups`}
                className="btn btn-primary"
              >
                مشاهده تاریخچه مشتری
              </Link>
              {saved.leadId ? (
                <Link
                  to={`${all_routes.leadView}/${saved.leadId}`}
                  className="btn btn-outline"
                >
                  مشاهده سرنخ
                </Link>
              ) : null}
              <Link
                className="btn btn-outline"
                to={{ pathname: all_routes.salesFollowUpAdd, search: `?customerId=${encodeURIComponent(saved.customerId)}` }}
                state={null}
              >
                ثبت پیگیری جدید
              </Link>
            </div>
          </section>
        ) : null}
        {options && !loading && !loadError && !saved ? (
          <>
            <ol
              className="surface-card p-4 grid grid-cols-2 lg:grid-cols-4 gap-4"
              aria-label="مراحل ثبت پیگیری"
            >
              {steps.map((item, index) => (
                <li
                  key={item.title}
                  aria-current={step === index ? "step" : undefined}
                  className="flex items-start gap-3"
                >
                  <span
                    className={`size-8 shrink-0 rounded-full grid place-items-center text-[12px] font-bold ${step === index ? "bg-[var(--color-primary-600)] text-white" : "u-background-surface-sunken u-color-text-tertiary"}`}
                  >
                    {(index + 1).toLocaleString("fa-IR")}
                  </span>
                  <div>
                    <p className="text-[12px] font-bold">{item.title}</p>
                    <p className="text-[10px] u-color-text-tertiary mt-1">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              <form
                className="surface-card p-5 lg:p-6 space-y-5 xl:col-span-8"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (step === 3) void submit();
                  else next();
                }}
              >
                <div>
                  <h2 className="font-display font-bold text-[15px]">
                    {steps[step].title}
                  </h2>
                  <p className="mt-2 text-[12px] u-color-text-tertiary">
                    {step === 0
                      ? "مشتری و محصول را مشخص کنید و مرحله فعلی فرایند فروش را انتخاب کنید."
                      : steps[step].detail}
                  </p>
                </div>
                {error ? (
                  <p
                    role="alert"
                    className="rounded-lg p-3 text-[12px] leading-6 bg-[var(--surface-sunken)] text-[var(--color-danger-600)]"
                  >
                    {error}
                  </p>
                ) : null}
                {step === 0 ? (
                  <>
                    <div className="overflow-x-auto rounded-xl p-4 u-background-surface-sunken">
                      <div
                        className="flex min-w-max gap-6 justify-between"
                        aria-label="مرحله فعلی فروش"
                      >
                        {options.definitions.salesStages.map((stage, index) => (
                          <button
                            key={stage.id}
                            type="button"
                            disabled={disabled}
                            aria-pressed={
                              values.salesStageDefinitionId === stage.id
                            }
                            onClick={() =>
                              update("salesStageDefinitionId", stage.id)
                            }
                            className="flex flex-col items-center gap-2 text-[11px]"
                          >
                            <span
                              className={`size-8 rounded-full border grid place-items-center ${values.salesStageDefinitionId === stage.id ? "bg-[var(--color-primary-600)] border-[var(--color-primary-600)] text-white" : "border-[var(--border-subtle)]"}`}
                            >
                              {(index + 1).toLocaleString("fa-IR")}
                            </span>
                            {stage.name}
                          </button>
                        ))}
                      </div>
                      {!options.definitions.salesStages.length ? (
                        <p className="text-[12px]">
                          مرحله فروشی تعریف نشده است.
                        </p>
                      ) : null}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Field label="مشتری *">
                        <Select
                          aria-label="مشتری"
                          options={options.customers.map((row) => ({
                            value: row.id,
                            label: row.fullName || "بدون نام",
                          }))}
                          value={values.customerId || null}
                          isSearchable
                          isDisabled={disabled}
                          placeholder="انتخاب مشتری…"
                          onChange={(value) => {
                            setValues((previous) => ({
                              ...previous,
                              customerId: value || "",
                              leadId: null,
                            }));
                            setError("");
                          }}
                        />
                      </Field>
                      <Field label="محصول *">
                        <Select
                          aria-label="محصول"
                          options={options.products.map((row) => ({
                            value: String(row.id),
                            label: row.name,
                          }))}
                          value={
                            values.productId ? String(values.productId) : null
                          }
                          isSearchable
                          isDisabled={disabled}
                          placeholder="انتخاب محصول…"
                          onChange={(value) =>
                            update("productId", Number(value) || 0)
                          }
                        />
                      </Field>
                      <Field label="سرنخ مرتبط">
                        <Select
                          aria-label="سرنخ مرتبط"
                          options={options.leads
                            .filter(
                              (row) =>
                                !row.customerId ||
                                row.customerId === values.customerId,
                            )
                            .map((row) => ({
                              value: row.id,
                              label: row.title,
                            }))}
                          value={values.leadId || null}
                          isDisabled={disabled || !values.customerId}
                          isClearable
                          placeholder="بدون سرنخ"
                          onChange={(value) => update("leadId", value)}
                        />
                      </Field>
                    </div>
                  </>
                ) : null}
                {step === 1 ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <DefinitionSelect
                        label="روش پیگیری"
                        items={options.definitions.followUpMethods}
                        value={values.followUpMethodDefinitionId}
                        disabled={disabled}
                        onChange={(value) =>
                          update("followUpMethodDefinitionId", value)
                        }
                      />
                      <DefinitionSelect
                        label="منبع آشنایی"
                        items={options.definitions.referralSources}
                        value={values.referralSourceDefinitionId}
                        disabled={disabled}
                        onChange={(value) =>
                          update("referralSourceDefinitionId", value)
                        }
                      />
                    </div>
                    <fieldset className="space-y-3" disabled={disabled}>
                      <legend className="text-[12px] font-semibold mb-3">
                        نیازهای مشتری
                      </legend>
                      <div className="flex flex-wrap gap-3">
                        {options.definitions.customerNeeds.map((item) => (
                          <label
                            key={item.id}
                            data-selected={values.customerNeedDefinitionIds.includes(
                              item.id,
                            )}
                            style={
                              values.customerNeedDefinitionIds.includes(item.id)
                                ? {
                                    borderColor:
                                      item.color || "var(--color-primary-600)",
                                    color:
                                      item.color || "var(--color-primary-600)",
                                    backgroundColor: item.color
                                      ? `${item.color}18`
                                      : "var(--color-primary-50)",
                                  }
                                : undefined
                            }
                            className={`flex items-center gap-2 rounded-lg px-3 py-2.5 border text-[12px] cursor-pointer transition-colors ${
                              values.customerNeedDefinitionIds.includes(item.id)
                                ? "font-semibold"
                                : "border-transparent u-background-surface-sunken"
                            }`}
                          >
                            <input
                              type="checkbox"
                              className="filter-check size-4 rounded u-accent-color-color-primary-600"
                              aria-label={item.name}
                              style={
                                item.color
                                  ? ({ accentColor: item.color } as CSSProperties)
                                  : undefined
                              }
                              checked={values.customerNeedDefinitionIds.includes(
                                item.id,
                              )}
                              onChange={(event) =>
                                update(
                                  "customerNeedDefinitionIds",
                                  event.target.checked
                                    ? [
                                        ...values.customerNeedDefinitionIds,
                                        item.id,
                                      ]
                                    : values.customerNeedDefinitionIds.filter(
                                        (id) => id !== item.id,
                                      ),
                                )
                              }
                            />
                            {item.name}
                          </label>
                        ))}
                      </div>
                      {!options.definitions.customerNeeds.length ? (
                        <p className="text-[12px] u-color-text-tertiary">
                          نیازی تعریف نشده است.
                        </p>
                      ) : null}
                    </fieldset>
                  </>
                ) : null}
                {step === 2 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <DefinitionSelect
                      label="تصمیم قیمت"
                      items={options.definitions.priceDecisions}
                      value={values.priceDecisionDefinitionId}
                      disabled={disabled}
                      onChange={(value) =>
                        update("priceDecisionDefinitionId", value)
                      }
                    />
                    <DefinitionSelect
                      label="قدرت خرید"
                      items={options.definitions.purchasePowers}
                      value={values.purchasePowerDefinitionId}
                      disabled={disabled}
                      onChange={(value) =>
                        update("purchasePowerDefinitionId", value)
                      }
                    />
                    <DefinitionSelect
                      label="اولویت پیگیری"
                      items={options.definitions.priorities}
                      value={values.priorityDefinitionId}
                      disabled={disabled}
                      onChange={(value) =>
                        update("priorityDefinitionId", value)
                      }
                    />
                    <DefinitionSelect
                      label="وضعیت فعالیت"
                      items={options.definitions.activityStatuses}
                      value={values.activityStatusDefinitionId}
                      disabled={disabled}
                      onChange={(value) =>
                        update("activityStatusDefinitionId", value)
                      }
                    />
                  </div>
                ) : null}
                {step === 3 ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Field label="زمان پیگیری بعدی">
                        <DatePicker
                          aria-label="زمان پیگیری بعدی"
                          calendar="jalali"
                          enableTime
                          dateFormat="Y-m-d H:i"
                          value={values.nextFollowUpAt || null}
                          onChange={(dates) =>
                            update(
                              "nextFollowUpAt",
                              dates[0]?.toISOString() || null,
                            )
                          }
                          disabled={disabled}
                          placeholder="انتخاب تاریخ و ساعت"
                        />
                      </Field>
                      <div
                        className="lead-score-panel__criterion"
                        style={{ "--lead-score-accent": probabilityAccent } as CSSProperties}
                      >
                        <div className="lead-score-panel__criterion-heading">
                          <label htmlFor="followup-success-probability">احتمال موفقیت · برآورد شما</label>
                          <output
                            htmlFor="followup-success-probability"
                            className="lead-score-panel__value"
                            dir="ltr"
                            style={{
                              color: probabilityAccent,
                              background: `color-mix(in srgb, ${probabilityAccent} 9%, var(--surface-sunken))`,
                            }}
                          >
                            <strong>{values.successProbability.toLocaleString("fa-IR")}</strong>
                            <span>٪</span>
                          </output>
                        </div>
                          <input
                            id="followup-success-probability"
                            aria-label="احتمال موفقیت"
                            aria-valuetext={`${values.successProbability.toLocaleString("fa-IR")} درصد`}
                            type="range"
                            min="0"
                            max="100"
                            step="1"
                            value={values.successProbability}
                            disabled={disabled}
                            onChange={(event) =>
                              update(
                                "successProbability",
                                Number(event.target.value),
                              )
                            }
                            className="lead-score-panel__range"
                            style={{ "--score-fill": `${values.successProbability}%` } as CSSProperties}
                          />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="followup-note"
                        className="block text-[12px] font-semibold mb-2"
                      >
                        یادداشت و نتیجه مذاکره
                      </label>
                      <textarea
                        id="followup-note"
                        maxLength={5000}
                        rows={5}
                        className="field-control w-full text-[12.5px] leading-7"
                        value={values.note}
                        disabled={disabled}
                        onChange={(event) => update("note", event.target.value)}
                        placeholder="جزئیات مذاکره، توافق‌ها و قدم بعدی…"
                      />
                    </div>
                    <div className="rounded-lg p-4 u-background-surface-sunken text-[12px] space-y-2">
                      <p>
                        مشتری: <b>{selectedCustomer?.fullName}</b>
                      </p>
                      <p>
                        محصول: <b>{selectedProduct?.name}</b>
                      </p>
                      <p>
                        مرحله فروش:{" "}
                        <b>
                          {options.definitions.salesStages.find(
                            (row) => row.id === values.salesStageDefinitionId,
                          )?.name || "انتخاب نشده"}
                        </b>
                      </p>
                      <p>ثبت نهایی فقط پس از تأیید اطلاعات ذخیره‌شده توسط سرور موفق محسوب می‌شود.</p>
                    </div>
                  </>
                ) : null}
                <div className="flex flex-wrap gap-3 justify-between border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    className="btn btn-outline !text-[12px]"
                    disabled={step === 0 || disabled}
                    onClick={() => {
                      setStep((value) => value - 1);
                      setError("");
                    }}
                  >
                    مرحله قبل
                  </button>
                  {uncertain ? (
                    <Link
                      to={`${all_routes.customerProfile}/${values.customerId}#customer-followups`}
                      className="btn btn-primary"
                    >
                      بررسی تاریخچه مشتری
                    </Link>
                  ) : (
                    <button
                      type="submit"
                      disabled={disabled}
                      className="btn btn-primary !text-[12px]"
                    >
                      {saving
                        ? "در حال ثبت…"
                        : step === 3
                          ? (existingFollowUpId ? 'ذخیره تغییرات پیگیری' : 'ثبت نهایی پیگیری')
                          : "مرحله بعد"}
                    </button>
                  )}
                </div>
              </form>
              <aside className="xl:col-span-4">
                <FollowUpAiCard
                  customerId={values.customerId}
                  prompt={prompt}
                  ready={Boolean(selectedCustomer && selectedProduct)}
                  draft={values}
                  onUseDraft={(suggestion, review) => {
                    // Never overwrite an employee's existing decisions or change the customer.
                    // IDs supplied by AI were reconciled with the user's real form options.
                    if (!options) return;
                    const lookups = [
                      ['salesStageDefinitionId', options.definitions.salesStages],
                      ['followUpMethodDefinitionId', options.definitions.followUpMethods],
                      ['referralSourceDefinitionId', options.definitions.referralSources],
                      ['purchasePowerDefinitionId', options.definitions.purchasePowers],
                      ['activityStatusDefinitionId', options.definitions.activityStatuses],
                      ['priceDecisionDefinitionId', options.definitions.priceDecisions],
                      ['priorityDefinitionId', options.definitions.priorities],
                    ] as const;
                    setValues(current => {
                      const updated: FollowUpPayload = { ...current };
                      for (const [field, choices] of lookups) {
                        const id = suggestion[field];
                        if (!updated[field] && id && choices.some(item => item.id === id)) updated[field] = id;
                      }
                      if (!current.leadId && suggestion.leadId && options.leads.some(l => l.id === suggestion.leadId && (!l.customerId || l.customerId === current.customerId)))
                        updated.leadId = suggestion.leadId;
                      if (!current.customerNeedDefinitionIds.length && suggestion.customerNeedDefinitionIds?.length)
                        updated.customerNeedDefinitionIds = suggestion.customerNeedDefinitionIds.filter(id => options.definitions.customerNeeds.some(d => d.id === id));
                      if (!current.nextFollowUpAt && suggestion.nextFollowUpAt && Number.isFinite(Date.parse(suggestion.nextFollowUpAt)))
                        updated.nextFollowUpAt = suggestion.nextFollowUpAt;
                      // Do not silently replace the current product, probability, or notes.
                      if (!current.note.trim() && suggestion.note?.trim()) updated.note = suggestion.note.trim().slice(0, 5000);
                      return updated;
                    });
                    setFollowUpAiWarnings([...new Set([
                      'فقط فیلدهای خالی تکمیل شده‌اند؛ محصول، احتمال موفقیت و تصمیم‌های قبلی تغییر نکرده‌اند.',
                      'پیش از ثبت، مرحله فروش، نیاز واقعی مشتری، محصول و موعد را کنترل کنید.',
                      ...review,
                    ])].slice(0, 12));
                    setStep(0);
                    setError('');
                  }}
                  onUseSuggestion={(suggestion) => {
                    // The assistant can draft text, never silently record a negotiation result.
                    const draft = suggestion.trim().slice(0, 1800);
                    if (!draft) return;
                    setValues(current => {
                      const addition = `پیشنهاد دستیار (نیازمند بررسی):\n${draft}`;
                      return current.note.includes(addition) ? current : {
                        ...current,
                        note: [current.note.trim(), addition].filter(Boolean).join('\n\n').slice(0, 5000),
                      };
                    });
                    setError('');
                    setStep(3);
                  }}
                />
              </aside>
            </div>
          </>
        ) : null}
        <SalesFollowUpsList options={options} refreshKey={saved?.id} />
      </main>
    </>
  );
}
