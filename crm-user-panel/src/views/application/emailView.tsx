import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../components/image-with-base-path";
import ConfirmDeleteModal, { type DeleteRequest } from "../../components/modal/ConfirmDeleteModal";
import SuccessModal, { type SuccessNotice } from "../../components/modal/SuccessModal";
import { apiDelete, apiDownload, apiGet, apiPost } from "../../core/api/apiClient";
import { getSession } from "../../core/auth/authService";
import { all_routes } from "../../routes/all_routes";
import EmailSidebar from "./components/EmailSidebar";

type Letter = {
  id: string;
  senderId: string;
  subject: string;
  body: string;
  status: "draft" | "sent";
  recipientIds: string[];
  readBy: string[];
  archivedBy: string[];
  starredBy: string[];
  deletedBy: string[];
  scheduledAt: string | null;
  attachments?: Array<{ name: string; path: string; size: number; mimeType: string }>;
  createdAt: string;
  updatedAt: string;
  replyToId?: string | null;
};
type UserOption = { id: string; firstName?: string; familyName?: string };
const avatarFor = (id: string) => `assets/img/avatar/avatar-${String((Array.from(id).reduce((sum, char) => sum + char.charCodeAt(0), 0) % 28) + 1).padStart(2, "0")}.jpg`;
const stripUnsafe = (html: string) => ({ __html: html || "" });

const EmailView = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const id = params.get("id") || "";
  const session = getSession();
  const userId = session?.user.id || "";
  const [letter, setLetter] = useState<Letter | null>(null);
  const [thread, setThread] = useState<Letter[]>([]);
  const [users, setUsers] = useState<UserOption[]>([]);
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  const load = async () => {
    if (!id) {
      setError("شناسه پیام مشخص نشده است.");
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      setError("");
      const [row, options, conversation] = await Promise.all([
        apiGet<Letter>(`/letters/${id}`),
        apiGet<UserOption[]>("/letters/options"),
        apiGet<{ items: Letter[] }>(`/letters/${id}/thread`),
      ]);
      setLetter(row);
      setThread(Array.isArray(conversation?.items) ? conversation.items : [row]);
      setUsers(Array.isArray(options) ? options : []);
      window.dispatchEvent(new Event("unified-inbox-updated"));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "دریافت پیام ناموفق بود.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void load(); }, [id]);

  const names = useMemo(() => new Map(users.map((user) => [user.id, [user.firstName, user.familyName].filter(Boolean).join(" ") || "کاربر"])), [users]);
  const senderName = letter?.senderId === userId ? "من" : (letter ? names.get(letter.senderId) : "") || "کاربر سازمان";
  const recipientNames = letter?.recipientIds?.map((recipientId) => recipientId === userId ? "من" : names.get(recipientId) || "کاربر سازمان").join("، ") || "—";
  const starred = Boolean(letter?.starredBy?.includes(userId));
  const isInTrash = Boolean(letter?.deletedBy?.includes(userId));
  const time = letter ? new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeStyle: "short" }).format(new Date(letter.updatedAt)) : "—";

  const askDelete = () => {
    if (!letter) return;
    setDeleteRequest({
      title: isInTrash ? "حذف دائمی پیام؟" : "این پیام حذف شود؟",
      message: isInTrash
        ? "این پیام برای همیشه از حساب شما حذف می‌شود و قابل بازیابی نیست."
        : "پیام برای حساب شما به سطل زباله منتقل می‌شود.",
      onConfirm: () => {
        const path = isInTrash ? `/letters/${letter.id}/permanent` : `/letters/${letter.id}`;
        void apiDelete(path)
          .then(() => {
            window.dispatchEvent(new Event("unified-inbox-updated"));
            navigate(`${all_routes.email}?folder=${encodeURIComponent("سطل زباله")}`);
          })
          .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "حذف پیام ناموفق بود."));
      },
    });
  };

  const archive = async () => {
    if (!letter) return;
    try {
      await apiPost(`/letters/${letter.id}/archive`, { archived: true });
      navigate(all_routes.email);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "بایگانی پیام ناموفق بود.");
    }
  };

  const toggleStar = async () => {
    if (!letter) return;
    try {
      await apiPost(`/letters/${letter.id}/star`, { starred: !starred });
      await load();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "تغییر ستاره ناموفق بود.");
    }
  };

  const sendReply = async () => {
    if (!letter || !reply.trim() || letter.senderId === userId) return;
    try {
      setSending(true);
      setError("");
      await apiPost("/letters", {
        subject: letter.subject.startsWith("پاسخ:") ? letter.subject : `پاسخ: ${letter.subject}`,
        body: reply.trim(),
        recipientIds: [letter.senderId],
        status: "sent",
        replyToId: letter.id,
      });
      setReply("");
      // Sending has succeeded. A refresh failure must not report a false sending failure.
      try {
        const conversation = await apiGet<{ items: Letter[] }>(`/letters/${id}/thread`);
        setThread(Array.isArray(conversation?.items) ? conversation.items : []);
      } catch {
        setError("پاسخ ارسال شد، اما به‌روزرسانی گفتگو ناموفق بود. صفحه را بازخوانی کنید.");
      }
      window.dispatchEvent(new Event("unified-inbox-updated"));
      setNotice({ title: "پاسخ ارسال شد", message: `پاسخ شما برای ${senderName} ارسال شد.` });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "ارسال پاسخ ناموفق بود.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <Breadcrumb title="مشاهده پیام" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">مشاهده پیام</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">مشاهده پیام و پاسخ</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to={isInTrash ? `${all_routes.email}?folder=${encodeURIComponent("سطل زباله")}` : all_routes.email} className="btn btn-outline !text-[12.5px]"><i className="icon-arrow-left text-[13px]" />{isInTrash ? "بازگشت به سطل زباله" : "بازگشت به صندوق ورودی"}</Link>{" "}
            <Link to={all_routes.emailCompose} className="btn btn-primary !text-[12.5px]"><i className="icon-edit-3 text-[13px]" />پیام جدید</Link>
          </div>
        </div>

        {error ? <div className="surface-card p-3 text-[12px] u-color-color-danger-600">{error}</div> : null}

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 w-full items-start">
          <div className="xl:col-span-3"><EmailSidebar active={isInTrash ? "سطل زباله" : "صندوق ورودی"} /></div>
          <div className="xl:col-span-9">
            <div className="surface-card !p-0 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 border-b u-border-color-border-subtle">
                <h2 className="font-display font-bold text-[15px]">{loading ? "در حال دریافت…" : letter?.subject || "پیام"}</h2>
                <div className="flex items-center gap-1.5">
                  <button type="button" className="header-icon-btn !size-8" aria-label="بایگانی" onClick={() => void archive()}><i className="icon-archive text-[14px]" /></button>{" "}
                  <button type="button" className={`header-icon-btn !size-8${starred ? " u-color-color-warning-500" : ""}`} aria-label="ستاره" aria-pressed={starred} onClick={() => void toggleStar()}><i className="icon-star text-[14px]" /></button>{" "}
                  <button type="button" className="header-icon-btn !size-8" aria-label={isInTrash ? "حذف دائمی" : "حذف"} onClick={askDelete}><i className="icon-trash-2 text-[14px]" /></button>
                </div>
              </div>

              <div className="flex items-start gap-3 px-4 py-4 border-b u-border-color-border-subtle">
                <span className="grid place-items-center size-10 rounded-full overflow-hidden shrink-0">
                  <ImageWithBasePath src={avatarFor(letter?.senderId || "user")} className="w-full h-full object-cover" alt={senderName} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[13px] font-semibold">{senderName}</p>
                    <span className="text-[11px] shrink-0 u-color-text-tertiary">{time}</span>
                  </div>
                  <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">به: {recipientNames}</p>
                </div>
              </div>

              <div className="p-4 text-[13px] leading-relaxed space-y-3">
                {letter?.body ? <div dangerouslySetInnerHTML={stripUnsafe(letter.body)} /> : <p className="u-color-text-tertiary">متنی برای این پیام ثبت نشده است.</p>}
                {letter?.attachments?.length ? (
                  <div className="pt-3 border-t u-border-color-border-subtle">
                    <p className="text-[11.5px] font-semibold mb-2">پیوست‌ها</p>
                    <div className="flex flex-wrap gap-2">
                      {letter.attachments.map((attachment, index) => (
                        <button
                          key={`${attachment.name}-${index}`}
                          type="button"
                          className="btn btn-outline !text-[11.5px]"
                          onClick={() => void apiDownload(`/letters/${letter.id}/attachments/${index}`, attachment.name).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "دانلود پیوست ناموفق بود."))}
                        >
                          <i className="icon-paperclip text-[12px]" />{attachment.name}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              {thread.filter(item => item.id !== letter?.id).length > 0 && (
                <div className="border-t u-border-color-border-subtle" aria-label="پاسخ‌های گفتگو">
                  {thread.filter(item => item.id !== letter?.id).map(item => (
                    <div key={item.id} className="p-4 border-b last:border-b-0 u-border-color-border-subtle">
                      <div className="flex items-center justify-between gap-2 text-[12.5px] font-semibold">
                        <span>{item.senderId === userId ? "من" : names.get(item.senderId) || "کاربر سازمان"}</span>
                        <span className="text-[11px] font-normal u-color-text-tertiary">
                          {new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeStyle: "short" }).format(new Date(item.createdAt))}
                        </span>
                      </div>
                      <div className="mt-2 text-[13px] leading-relaxed whitespace-pre-wrap break-words" dangerouslySetInnerHTML={stripUnsafe(item.body)} />
                    </div>
                  ))}
                </div>
              )}

              <div className="border-t p-4 u-border-color-border-subtle">
                <label htmlFor="emailReply" className="text-[12.5px] font-semibold mb-1 inline-block">پاسخ</label>{" "}
                <textarea id="emailReply" rows={4} placeholder={letter?.senderId === userId ? "این پیام توسط شما ارسال شده است" : "پاسخ خود را بنویسید…"} className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle" value={reply} onChange={(event) => setReply(event.target.value)} disabled={letter?.senderId === userId || sending} />
                <div className="flex flex-wrap items-center justify-end gap-2 mt-3">
                  <button type="button" className="btn btn-outline !text-[12.5px]" title="پیوست در پاسخ در مرحله بعد اتصال فعال می‌شود"><i className="icon-paperclip text-[13px]" />پیوست</button>{" "}
                  <button type="button" className="btn btn-primary !text-[12.5px]" disabled={letter?.senderId === userId || sending || !reply.trim()} onClick={() => void sendReply()}><i className="icon-send text-[13px]" />{sending ? "در حال ارسال…" : "ارسال پاسخ"}</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <ConfirmDeleteModal request={deleteRequest} onClose={() => setDeleteRequest(null)} />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default EmailView;
