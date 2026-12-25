import { useEffect, useRef, useState } from "react";
import { apiRequest, apiPost } from "../../../core/api/apiClient";
import ImageWithBasePath from "../../../components/image-with-base-path";
import type { FollowUpPayload } from "../../../core/api/salesFollowUpsApi";
import MarkdownMessage from "../../../components/ai/MarkdownMessage";

export default function FollowUpAiCard({
  customerId,
  prompt,
  ready,
  draft,
  onUseDraft,
  onUseSuggestion,
}: {
  customerId: string;
  prompt: string;
  ready: boolean;
  draft: FollowUpPayload;
  onUseDraft?: (draft: Partial<FollowUpPayload>, reviewFields: string[]) => void;
  onUseSuggestion?: (text: string) => void;
}) {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [statusError, setStatusError] = useState("");
  const [retry, setRetry] = useState(0);
  const [answer, setAnswer] = useState("");
  const [suggestedDraft, setSuggestedDraft] = useState<Partial<FollowUpPayload> | null>(null);
  const [reviewFields, setReviewFields] = useState<string[]>([]);
  const [analysedDraftSnapshot, setAnalysedDraftSnapshot] = useState("");
  const sameDraft = Boolean(analysedDraftSnapshot && analysedDraftSnapshot === JSON.stringify(draft));
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const request = useRef<AbortController | null>(null);
  const mounted = useRef(false);
  const inFlight = useRef(false);
  useEffect(() => {
    let active = true;
    mounted.current = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    void apiRequest<{ enabled: boolean }>("/ai/status", {
      signal: controller.signal,
    })
      .then((status) => {
        if (active) {
          setEnabled(status.enabled);
          setStatusError("");
        }
      })
      .catch(() => {
        if (active) setStatusError("دریافت وضعیت دستیار ناموفق بود.");
      })
      .finally(() => clearTimeout(timer));
    return () => {
      active = false;
      mounted.current = false;
      controller.abort();
      clearTimeout(timer);
      request.current?.abort();
    };
  }, [retry]);
  const ask = async () => {
    if (!ready || !enabled || inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setError("");
    setAnswer("");
    setSuggestedDraft(null);
    setReviewFields([]);
    setAnalysedDraftSnapshot("");
    const requestDraftSnapshot = JSON.stringify(draft);
    const controller = new AbortController();
    request.current = controller;
    const timer = setTimeout(() => controller.abort(), 195000);
    try {
      const response = await apiPost<{ content: string; actions?: Array<{ type: string; reason: string; draft?: { followUp?: Partial<FollowUpPayload> & { reviewFields?: string[] } } }> }>(
        `/ai/customers/${encodeURIComponent(customerId)}/advice`,
        { content: prompt, surface: 'followup', followUpDraft: {
          productId: draft.productId, leadId: draft.leadId,
          salesStageDefinitionId: draft.salesStageDefinitionId,
          followUpMethodDefinitionId: draft.followUpMethodDefinitionId,
          referralSourceDefinitionId: draft.referralSourceDefinitionId,
          purchasePowerDefinitionId: draft.purchasePowerDefinitionId,
          activityStatusDefinitionId: draft.activityStatusDefinitionId,
          priceDecisionDefinitionId: draft.priceDecisionDefinitionId,
          priorityDefinitionId: draft.priorityDefinitionId,
          customerNeedDefinitionIds: draft.customerNeedDefinitionIds,
          successProbability: draft.successProbability,
          nextFollowUpAt: draft.nextFollowUpAt,
          note: draft.note,
        } },
        { signal: controller.signal },
      );
      if (!response.content?.trim())
        throw Error("دستیار پاسخی تولید نکرد؛ دوباره تلاش کنید.");
      if (mounted.current) {
        setAnswer(response.content);
        setAnalysedDraftSnapshot(requestDraftSnapshot);
        const action = response.actions?.find(row => row.type === 'CREATE_FOLLOW_UP' && row.draft?.followUp);
        const { reviewFields: warnings = [], ...fields } = action?.draft?.followUp || {};
        if (action) {
          setSuggestedDraft(fields);
          setReviewFields(Array.isArray(warnings) ? warnings : []);
        }
      }
    } catch (reason) {
      if (mounted.current)
        setError(
          controller.signal.aborted
            ? "پاسخ‌گویی طولانی شد؛ دوباره تلاش کنید."
            : reason instanceof Error
              ? reason.message
              : "دریافت پیشنهاد ناموفق بود.",
        );
    } finally {
      clearTimeout(timer);
      inFlight.current = false;
      if (mounted.current) setBusy(false);
    }
  };
  return (
    <section
      className="surface-card p-5 space-y-4"
      aria-labelledby="followup-ai-title"
    >
      <div className="flex items-center gap-3">
        <ImageWithBasePath
          src="vector/ai-vector.webp"
          alt=""
          className="size-16 shrink-0 object-contain"
        />
        <div>
          <h2 id="followup-ai-title" className="font-display font-bold text-[14px]">پیشنهاد هوش مصنوعی</h2>
        </div>
      </div>
      {!ready ? (
        <p className="text-[12px] leading-6 u-color-text-tertiary">
          ابتدا مشتری و محصول را انتخاب کنید.
        </p>
      ) : null}
      {enabled === false && !statusError ? (
        <p className="text-[12px] leading-6 u-color-text-tertiary">
          هوش مصنوعی در تنظیمات سرور غیرفعال است. پس از فعال‌سازی، پیشنهاد این
          پیگیری قابل دریافت است.
        </p>
      ) : null}
      {statusError ? (
        <div role="alert" className="space-y-2 text-[12px]">
          <p>{statusError}</p>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => setRetry((value) => value + 1)}
          >
            بررسی دوباره
          </button>
        </div>
      ) : null}
      <button
        type="button"
        className="btn btn-primary w-full justify-center !text-[12px]"
        disabled={!ready || !enabled || busy || Boolean(statusError)}
        onClick={() => void ask()}
      >
        <i
          aria-hidden="true"
          className={busy ? "icon-loader-circle animate-spin" : "icon-sparkles"}
        />
        {busy
          ? "در حال بررسی…"
          : answer
            ? "دریافت پیشنهاد تازه"
            : "دریافت پیشنهاد AI"}
      </button>
      {error ? (
        <p
          role="alert"
          className="text-[12px] leading-6 text-[var(--color-danger-600)]"
        >
          {error}
        </p>
      ) : null}
      {busy ? (
        <p role="status" className="text-[12px] u-color-text-tertiary">
          در حال بررسی زمینه این پیگیری…
        </p>
      ) : null}
      {answer ? (
        <div className="space-y-2">
          <div className="rounded-lg p-4 u-background-surface-sunken text-[12.5px] leading-7 whitespace-pre-wrap">
            <MarkdownMessage content={answer} />
          </div>
          {onUseDraft && suggestedDraft ? (
            <button type="button" className="btn btn-primary btn-sm w-full !text-[11.5px]"
              onClick={() => onUseDraft(suggestedDraft, reviewFields)} disabled={busy || !sameDraft}>
              <i className="icon-list-check" aria-hidden="true" /> اعمال فیلدهای پیشنهادی در فرم برای بازبینی
            </button>
          ) : null}
          {onUseSuggestion ? (
            <button type="button" className="btn btn-outline btn-sm w-full !text-[11.5px]" disabled={busy || !sameDraft} onClick={() => onUseSuggestion(answer)}>
              <i className="icon-pencil" aria-hidden="true" /> افزودن پیشنهاد به یادداشت فرم برای بازبینی
            </button>
          ) : null}
          {!sameDraft && !busy ? <p role="status" className="text-[11px] leading-5 u-color-text-tertiary">فرم بعد از تحلیل تغییر کرده است؛ برای اعمال پیشنهاد، تحلیل تازه دریافت کنید.</p> : null}
          <p className="text-[11px] leading-5 u-color-text-tertiary">افزودن متن به فرم به معنی ثبت نتیجه یا ذخیره پیگیری نیست. اطلاعات و ادعاهای AI را قبل از ثبت بررسی کنید.</p>
        </div>
      ) : null}
    </section>
  );
}
