import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { useNavigate } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import { apiDelete, apiGet, apiPost } from "../../../core/api/apiClient";
import ImageWithBasePath from "../../../components/image-with-base-path";
import MarkdownMessage from "../../../components/ai/MarkdownMessage";
import Modal from "../../../components/modal/Modal";
import ConfirmDeleteModal, { type DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";
import { useAiStatus } from "../../../hooks/useAiStatus";

type ActionType = "CALL" | "SMS" | "CREATE_NOTE" | "CREATE_TASK" | "CREATE_LEAD" | "CREATE_FOLLOW_UP";
type SuggestedAction = {
  type: ActionType;
  label: string;
  reason: string;
  draft?: { title?: string; body?: string; followUp?: {
    productId?: number; leadId?: string; salesStageDefinitionId?: string;
    followUpMethodDefinitionId?: string; referralSourceDefinitionId?: string;
    purchasePowerDefinitionId?: string; activityStatusDefinitionId?: string;
    priceDecisionDefinitionId?: string; priorityDefinitionId?: string;
    customerNeedDefinitionIds?: string[]; successProbability?: number;
    nextFollowUpAt?: string; note?: string; reviewFields?: string[];
  } };
};
type CustomerAiMessage = {
  id?: string;
  role: "user" | "assistant";
  content: string;
  actions?: SuggestedAction[];
  createdAt?: string;
};
type AdviceResponse = { content: string; actions: SuggestedAction[] };
type HistoryResponse = { messages: CustomerAiMessage[]; total: number; hasEarlierMessages: boolean };
const INITIAL_PROMPT = "برای همین مشتری تحلیل عملیاتی انجام بده: وضعیت پیش‌فاکتورهای باز و بارگیری‌های نهایی، پیگیری‌های موعدگذشته و ثبت‌نتیجه‌نشده، سرنخ‌ها، وظایف و یادداشت‌های باز، سابقه خرید و محدودیت‌های اعتبار را بررسی و با هم تطبیق بده. سه شاهد مهم را با شماره سند یا تاریخ در صورت وجود مشخص کن؛ سپس فقط مهم‌ترین اقدامِ غیرتکراری را با دلیل و نتیجه مورد انتظار پیشنهاد بده. اگر سند کافی نیست یا اقدامی لازم نیست، صریح بگو. هیچ مبلغ، تخفیف، موجودی، موعد یا نتیجه تماس را حدس نزن.";

const CustomerAiAssistant = ({ customerId, phone, onSmsRequest, onNoteSaved }: {
  customerId: string;
  phone?: string | null;
  onSmsRequest?: (draft?: string) => void;
  onNoteSaved?: () => void;
}) => {
  const { enabled, loading: statusLoading } = useAiStatus();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<CustomerAiMessage[]>([]);
  const [input, setInput] = useState("");
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [earlier, setEarlier] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [noteDraft, setNoteDraft] = useState<{ title: string; body: string } | null>(null);
  const [confirmClear, setConfirmClear] = useState<DeleteRequest | null>(null);
  const [clearingHistory, setClearingHistory] = useState(false);
  const [savingNote, setSavingNote] = useState(false);
  const [noteError, setNoteError] = useState("");
  const request = useRef<AbortController | null>(null);
  const inFlight = useRef(false);
  const conversation = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    let cancelled = false;
    setMessages([]);
    setLoadingHistory(true);
    setError("");
    setEarlier(false);
    apiGet<HistoryResponse>(`/ai/customers/${encodeURIComponent(customerId)}/advice/history`)
      .then((data) => { if (!cancelled) { setMessages(Array.isArray(data.messages) ? data.messages : []); setEarlier(Boolean(data.hasEarlierMessages)); } })
      .catch((reason: unknown) => { if (!cancelled) setError(reason instanceof Error ? reason.message : "بازیابی گفت‌وگوی مشتری ناموفق بود."); })
      .finally(() => { if (!cancelled) setLoadingHistory(false); });
    return () => { cancelled = true; request.current?.abort(); };
  }, [customerId]);

  useEffect(() => {
    if (conversation.current) conversation.current.scrollTop = conversation.current.scrollHeight;
  }, [messages, sending]);

  const ask = async (content: string) => {
    const text = content.trim();
    if (!text || inFlight.current || !enabled || statusLoading || loadingHistory) return;
    inFlight.current = true;
    setSending(true);
    setError("");
    const controller = new AbortController();
    request.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 195_000);
    try {
      const data = await apiPost<AdviceResponse>(`/ai/customers/${encodeURIComponent(customerId)}/advice`, { content: text }, { signal: controller.signal });
      if (!data.content?.trim()) throw new Error("پاسخ معتبر دریافت نشد.");
      // The response is already committed server-side; a failed follow-up GET must not hide it.
      try {
        const stored = await apiGet<HistoryResponse>(`/ai/customers/${encodeURIComponent(customerId)}/advice/history`);
        setMessages(Array.isArray(stored.messages) ? stored.messages : []);
        setEarlier(Boolean(stored.hasEarlierMessages));
      } catch {
        setMessages((current) => [...current, { role: "user", content: text }, { role: "assistant", content: data.content, actions: data.actions || [] }]);
      }
      setInput("");
    } catch (reason) {
      setError(controller.signal.aborted ? "زمان پاسخ‌گویی طولانی شد. گفت‌وگو را دوباره باز کنید تا نتیجه ذخیره‌شده بررسی شود." : reason instanceof Error ? reason.message : "دریافت راهکار ناموفق بود.");
    } finally {
      window.clearTimeout(timeout);
      request.current = null;
      inFlight.current = false;
      setSending(false);
    }
  };

  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); void ask(input); };
  const onInputKey = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); void ask(input); }
  };

  const runAction = (action: SuggestedAction) => {
    const title = (action.draft?.title || "اقدام مرتبط با مشتری").slice(0, 200);
    const body = (action.draft?.body || action.reason || "بررسی وضعیت فروش مشتری").slice(0, 2000);
    if (action.type === "CALL") return;
    if (action.type === "SMS") { onSmsRequest?.(action.draft?.body); return; }
    if (action.type === "CREATE_NOTE") {
      setNoteDraft({ title: title.slice(0, 50), body: body.slice(0, 500) });
      setNoteError("");
      return;
    }
    if (action.type === "CREATE_TASK") {
      navigate(`${all_routes.kanbanBoard}?create=1`, { state: {
        aiSuggestedAction: { type: "CREATE_TASK", payload: { title, description: body, customerId } },
        aiReviewFields: ["مسئول، زمان و اولویت را پیش از ثبت بررسی کنید."],
      } });
      return;
    }
    if (action.type === "CREATE_LEAD") {
      navigate(`${all_routes.leads}?create=1`, { state: {
        aiSuggestedAction: { type: "CREATE_LEAD", payload: { title, customerId, notes: body } },
        aiReviewFields: ["وجود سرنخ مشابه و اطلاعات فروش را پیش از ثبت بررسی کنید."],
      } });
      return;
    }
    if (action.type === "CREATE_FOLLOW_UP") {
      const { reviewFields = [], ...followUpFields } = action.draft?.followUp || {};
      navigate(`${all_routes.salesFollowUpAdd}?${new URLSearchParams({ customerId })}`, { state: {
        aiSuggestedAction: { type: "CREATE_FOLLOW_UP", payload: {
          ...followUpFields,
          customerId,
          note: followUpFields.note || body,
        } },
        aiReviewFields: reviewFields.length ? reviewFields : ["اطلاعات پیشنهادشده را پیش از ثبت بررسی کنید."],
      } });
    }
  };

  const saveNote = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!noteDraft || savingNote) return;
    const title = noteDraft.title.trim();
    const body = noteDraft.body.trim();
    if (!title || !body) { setNoteError("عنوان و متن یادداشت الزامی است."); return; }
    setSavingNote(true);
    setNoteError("");
    try {
      const saved = await apiPost<{ id: string }>(`/customers/${encodeURIComponent(customerId)}/notes`, { title, body });
      if (!saved?.id) throw new Error("تأیید ثبت یادداشت از سرور دریافت نشد.");
      setNoteDraft(null);
      onNoteSaved?.();
    } catch (reason) {
      setNoteError(reason instanceof Error ? reason.message : "ثبت یادداشت ناموفق بود.");
    } finally { setSavingNote(false); }
  };

  const clearHistory = async () => {
    if (clearingHistory || sending) return;
    setClearingHistory(true);
    setError("");
    try {
      const result = await apiDelete<{ success: boolean; deletedCount: number }>(`/ai/customers/${encodeURIComponent(customerId)}/advice/history`);
      if (result?.success !== true) throw new Error("تأیید حذف تاریخچه از سرور دریافت نشد.");
      setMessages([]);
      setEarlier(false);
      setConfirmClear(null);
    } catch (reason) {
      const errorMessage = reason instanceof Error ? reason.message : "حذف تاریخچه ناموفق بود.";
      setError(errorMessage);
      throw reason instanceof Error ? reason : new Error(errorMessage);
    } finally {
      setClearingHistory(false);
    }
  };

  const normalizedPhone = String(phone || "").replace(/[^\d+]/g, "");
  const callable = /^\+?\d{7,15}$/.test(normalizedPhone);

  return (
    <section className="surface-card p-5 min-w-0" aria-labelledby="customer-ai-heading" dir="rtl">
      <div className="flex items-center gap-3 mb-3">
        <ImageWithBasePath src="vector/ai-vector.webp" alt="" className="size-20 shrink-0 object-contain" />
        <div className="min-w-0">
          <h2 id="customer-ai-heading" className="font-display font-bold text-[13px]">دستیار هوش مصنوعی فروش</h2>
          <p className="text-[11px] mt-1 leading-5 u-color-text-tertiary">راهکار مخصوص این مشتری</p>
        </div>
        {messages.length > 0 && !loadingHistory ? (
          <button type="button" title="حذف تاریخچه گفت‌وگوی این مشتری" aria-label="حذف تاریخچه گفت‌وگوی این مشتری"
            className="btn btn-danger btn-sm ms-auto !p-2" disabled={sending || clearingHistory}
            onClick={() => setConfirmClear({
              title: "حذف تاریخچه گفت‌وگو",
              message: "پیام‌ها و پیشنهادهای ذخیره‌شده دستیار برای این مشتری حذف می‌شوند. این کار برگشت‌پذیر نیست.",
              onConfirm: clearHistory,
            })}>
            <i className="icon-trash-2 text-[14px]" aria-hidden="true" />
          </button>
        ) : null}
      </div>
      {!statusLoading && !enabled ? <p className="rounded-lg p-3 mb-3 u-background-surface-sunken text-[12px]">دستیار هوش مصنوعی غیرفعال است.</p> : null}
      <button type="button" className="btn btn-primary w-full !text-[12.5px]" disabled={sending || loadingHistory || !enabled || statusLoading} onClick={() => void ask(INITIAL_PROMPT)}>
        <i className={sending ? "icon-loader-circle animate-spin text-[14px]" : "icon-sparkles text-[14px]"} aria-hidden="true" />
        {sending ? "در حال تحلیل…" : "راهکار بده"}
      </button>
      {loadingHistory ? <p role="status" className="text-[11px] mt-3">در حال بازیابی گفت‌وگو…</p> : null}
      {earlier ? <p className="text-[10px] mt-2 u-color-text-tertiary">۱۰۰ پیام آخر نمایش داده می‌شود؛ سابقه قدیمی‌تر در سرور محفوظ است.</p> : null}
      {messages.length > 0 ? (
        <div ref={conversation} role="log" aria-label="گفت‌وگوی دستیار فروش" aria-live="polite" className="max-h-96 overflow-y-auto scroll-thin space-y-2.5 mt-4">
          {messages.map((message, index) => (
            <div key={message.id || index} className={`rounded-xl p-3 text-[12px] leading-6 break-words ${message.role === "user" ? "bg-[color-mix(in_oklab,var(--color-primary-500)_10%,var(--surface-card))]" : "u-background-surface-sunken"}`}>
              <span className="block text-[10px] font-semibold mb-1 u-color-text-tertiary">{message.role === "user" ? "شما" : "دستیار فروش"}</span>
              {message.role === "assistant" ? <MarkdownMessage content={message.content} /> : <p className="whitespace-pre-wrap">{message.content}</p>}
              {message.role === "assistant" && Array.isArray(message.actions) && message.actions.length > 0 ? (
                <div className="flex flex-wrap gap-2 mt-3">
                  {message.actions.map((action, i) => {
                    if (action.type === "CALL" && !callable) return null;
                    if (action.type === "SMS" && !onSmsRequest) return null;
                    if (action.type === "CALL") return <a key={`${action.type}-${i}`} href={`tel:${normalizedPhone}`} className="btn btn-outline btn-sm !text-[11px]" title={action.reason}><i className="icon-phone" aria-hidden="true" />{action.label}</a>;
                    return <button key={`${action.type}-${i}`} type="button" className={`btn ${i === 0 ? "btn-primary" : "btn-outline"} btn-sm !text-[11px]`} onClick={() => runAction(action)} title={action.reason}>{action.label}</button>;
                  })}
                </div>
              ) : null}
            </div>
          ))}
          {sending ? <p className="text-[11px] py-2 u-color-text-tertiary">در حال تحلیل شواهد پرونده…</p> : null}
        </div>
      ) : null}
      {error ? <p role="alert" className="text-[11px] mt-3 u-color-color-danger-600">{error}</p> : null}
      <form onSubmit={submit} className="mt-3">
        <label htmlFor="customer-ai-question" className="block text-[11px] font-semibold mb-1.5">پرسش از دستیار</label>
        <textarea ref={inputRef} id="customer-ai-question" value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={onInputKey} maxLength={2000} rows={2} disabled={sending || loadingHistory} placeholder="برای پیگیری بعدی چه پیشنهادی داری؟" className="field-control w-full resize-y py-2 text-[12px]" />
        <button type="submit" disabled={sending || loadingHistory || !enabled || !input.trim()} className="btn btn-outline w-full mt-2 !text-[12px]"><i className="icon-send text-[13px]" aria-hidden="true" />ارسال پرسش</button>
      </form>
      <ConfirmDeleteModal request={confirmClear} onClose={() => { if (!clearingHistory) setConfirmClear(null); }} />
      <Modal open={Boolean(noteDraft)} onClose={() => { if (!savingNote) setNoteDraft(null); }} dialogClassName="!max-w-[520px] p-5" labelledBy="customer-ai-note-title">
        {noteDraft ? <form onSubmit={(event) => void saveNote(event)} className="space-y-3" dir="rtl">
          <h3 id="customer-ai-note-title" className="font-bold text-[14px]">یادداشت برای این مشتری</h3>
          <label className="block text-[12px]">عنوان</label>
          <input className="field-control w-full" maxLength={50} value={noteDraft.title} onChange={(event) => setNoteDraft({ ...noteDraft, title: event.target.value })} required />
          <label className="block text-[12px]">توضیحات</label>
          <textarea className="field-control w-full" maxLength={500} rows={4} value={noteDraft.body} onChange={(event) => setNoteDraft({ ...noteDraft, body: event.target.value })} required />
          {noteError ? <p role="alert" className="text-[12px] u-color-color-danger-600">{noteError}</p> : null}
          <div className="flex justify-end gap-2"><button type="button" className="btn btn-outline btn-sm" disabled={savingNote} onClick={() => setNoteDraft(null)}>انصراف</button><button type="submit" className="btn btn-primary btn-sm" disabled={savingNote}>{savingNote ? "در حال ثبت…" : "ثبت یادداشت"}</button></div>
        </form> : null}
      </Modal>
    </section>
  );
};

export default CustomerAiAssistant;
