import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../components/image-with-base-path";
import ConfirmDeleteModal, { type DeleteRequest } from "../../components/modal/ConfirmDeleteModal";
import { apiGet, apiPost } from "../../core/api/apiClient";
import { all_routes } from "../../routes/all_routes";

type Presence = "online" | "offline" | "away";
type Contact = {
  id: string;
  name: string;
  avatar: string;
  presence: Presence;
  preview: { text: string; icon?: string; typing?: boolean; inline?: boolean };
  time: string;
  receipt?: "read" | "sent";
  unread?: number;
  align: "center" | "start";
  group?: boolean;
};
type ChatItem =
  | { kind: "divider"; id: string; label: string }
  | { kind: "message"; id: string; from: "them" | "me"; text: string; time: string; receipt?: "read" | "sent" };

type TicketReply = {
  id: number;
  sender_type: "admin" | "user";
  sender_name: string;
  body: string;
  created_at: string;
};
type Ticket = {
  id: number;
  title: string;
  customer_name: string;
  customer_email: string;
  status: string;
  priority: string;
  opened_at: string;
  short_date: string;
  snippet: string;
  body: string;
  assigned_to: string;
  replies: TicketReply[];
};
type TicketListResponse = { success: boolean; data: Ticket[]; total: number };
type TicketReplyResponse = { success: boolean; data: TicketReply };

const avatar = (n: number) => `assets/img/avatar/avatar-${String(n).padStart(2, "0")}.jpg`;
const SELF_AVATAR = avatar(1);
const ticketAvatar = (id: number) => avatar((Math.abs(id) % 10) + 1);
const formatTime = (value?: string) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  const today = new Date();
  if (date.toDateString() === today.toDateString()) return date.toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" });
  return date.toLocaleDateString("fa-IR", { month: "short", day: "numeric" });
};
const ticketPresence = (status: string): Presence => status === "بسته" ? "offline" : status === "در حال بررسی" ? "away" : "online";
const ticketToContact = (ticket: Ticket): Contact => ({
  id: String(ticket.id),
  name: ticket.customer_name || ticket.title || `گفتگو ${ticket.id}`,
  avatar: ticketAvatar(ticket.id),
  presence: ticketPresence(ticket.status),
  preview: { text: ticket.replies?.[ticket.replies.length - 1]?.body || ticket.snippet || ticket.body || ticket.title, inline: true },
  time: formatTime(ticket.replies?.[ticket.replies.length - 1]?.created_at || ticket.opened_at),
  receipt: "read",
  align: "center",
});
const ticketToThread = (ticket: Ticket): ChatItem[] => {
  const items: ChatItem[] = [];
  if (ticket.body) {
    items.push({ kind: "message", id: `ticket-${ticket.id}`, from: "me", text: ticket.body, time: formatTime(ticket.opened_at), receipt: "read" });
  }
  for (const reply of ticket.replies || []) {
    items.push({
      kind: "message",
      id: `reply-${reply.id}`,
      from: reply.sender_type === "user" ? "me" : "them",
      text: reply.body,
      time: formatTime(reply.created_at),
      receipt: reply.sender_type === "user" ? "read" : undefined,
    });
  }
  return items;
};

const PRESENCE_DOT: Record<Presence, string> = {
  online: "u-background-color-success-500_border-color-surface-card",
  offline: "u-background-color-danger-500_border-color-surface-card",
  away: "bg-[var(--color-warning-500)] border-[var(--surface-card)]",
};
const PRESENCE_LABEL: Record<Presence, { dot: string; label: string }> = {
  online: { dot: "bg-success-500", label: "باز" },
  offline: { dot: "bg-danger-500", label: "بسته" },
  away: { dot: "bg-warning-500", label: "در حال بررسی" },
};
const ROW_ALIGN = { center: "items-center", start: "items-start" };
type ChatFilter = "all" | "unread" | "groups";
const FILTERS: { id: ChatFilter; label: string }[] = [
  { id: "all", label: "همه" },
  { id: "unread", label: "خوانده‌نشده" },
  { id: "groups", label: "گروه‌ها" },
];
const ATTACH_OPTIONS = [
  { icon: "icon-camera", label: "دوربین" },
  { icon: "icon-image", label: "گالری" },
  { icon: "icon-headphones", label: "صدا" },
  { icon: "icon-map-pin", label: "موقعیت مکانی" },
  { icon: "icon-contact", label: "مخاطب" },
];
const MENU_ITEM = "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const ContactPreview = ({ preview }: { preview: Contact["preview"] }) => (
  <span className="text-[11px] truncate flex items-center text-tertiary">
    {preview.icon && <i className={`${preview.icon} me-1 text-sm`} />}
    {preview.text}
  </span>
);

const Chat = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [activeId, setActiveId] = useState<string | undefined>();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<ChatFilter>("all");
  const [draft, setDraft] = useState("");
  const [paneOpen, setPaneOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const scrollOnRender = useRef(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    apiGet<TicketListResponse>("/tickets")
      .then((response) => {
        if (cancelled) return;
        const rows = Array.isArray(response?.data) ? response.data : [];
        setTickets(rows);
        setActiveId((current) => current || (rows[0] ? String(rows[0].id) : undefined));
      })
      .catch((reason: unknown) => {
        if (!cancelled) setError(reason instanceof Error ? reason.message : "دریافت گفتگوها ناموفق بود.");
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const contacts = useMemo(() => tickets.map(ticketToContact), [tickets]);
  const threads = useMemo(() => Object.fromEntries(tickets.map((ticket) => [String(ticket.id), ticketToThread(ticket)])), [tickets]);
  const active = contacts.find((contact) => contact.id === activeId);
  const thread = activeId ? (threads[activeId] ?? []) : [];
  const search = query.trim().toLowerCase();
  const visibleContacts = contacts.filter(
    (contact) => contact.name.toLowerCase().includes(search) && (filter === "all" || (filter === "unread" ? !!contact.unread : !!contact.group)),
  );

  useEffect(() => {
    if (!scrollOnRender.current || !bodyRef.current) return;
    scrollOnRender.current = false;
    bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [threads]);

  const openChat = (id: string) => {
    setActiveId(id);
    setPaneOpen(true);
  };

  const sendMessage = async (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || !activeId || sending) return;
    const ticketId = Number(activeId);
    try {
      setSending(true);
      setError("");
      const response = await apiPost<TicketReplyResponse>(`/tickets/${ticketId}/replies`, { body: text });
      const reply = response?.data;
      if (reply) {
        scrollOnRender.current = true;
        setTickets((list) => list.map((ticket) => ticket.id === ticketId ? { ...ticket, status: "در حال بررسی", replies: [...(ticket.replies || []), reply], snippet: reply.body } : ticket));
      }
      setDraft("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "ارسال پیام ناموفق بود.");
    } finally {
      setSending(false);
    }
  };

  const clearChat = () => undefined;
  const askDeleteChat = () => undefined;
  const onContactKey = (event: KeyboardEvent, id: string) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    openChat(id);
  };

  return (
    <>
      <Breadcrumb title="گفتگو" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title Area ============ */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display font-bold text-[21px]">گفتگو</h1>
        </div>
        {/* ============ Chat ============ */}
        <div className="chat-wrapper flex gap-6 w-full relative">
          {/* Chats sidebar */}
          <div className="sidebar-group surface-card !p-0 w-full xl:w-[340px]! shrink-0 chat-user-nav">
            <div id="chats" className="sidebar-content active overflow-x-hidden" data-simplebar="">
              <div className="w-full xl:w-[340px]! overflow-x-hidden" data-simplebar="">
                <div className="chat-search-header p-5 border-b border-color-subtle">
                  <div className="header-title flex items-center justify-between mb-3">
                    <h2 className="mb-0 text-[16px] font-display font-bold">گفتگوها</h2>
                    <button type="button" className="header-icon-btn !size-8 !rounded-full" aria-label="گفتگوی جدید">
                      <i className="icon-square-pen text-[14px]" />
                    </button>
                  </div>
                  {/* Chat Search */}
                  <div className="search-wrap">
                    <form onSubmit={(event) => event.preventDefault()}>
                      <div className="relative">
                        <input
                          type="text"
                          name="hs-table-search"
                          id="hs-table-search"
                          className="block w-full py-2 ps-8 pe-3 rounded-full text-[12.5px]! outline-none bg-sunken-bordered"
                          placeholder="جستجوی گفتگوها"
                          aria-label="جستجوی گفتگوها"
                          value={query}
                          onChange={(event) => setQuery(event.target.value)}
                        />
                        <div className="absolute top-1/2 start-3 -translate-y-1/2 pointer-events-none flex">
                          <i className="icon-search text-[13px] text-tertiary" />
                        </div>
                      </div>
                    </form>
                  </div>
                  {/* /Chat Search */}
                  <div className="flex items-center gap-1.5 mt-3.5">
                    {FILTERS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={filter === item.id}
                        onClick={() => setFilter(item.id)}
                        className={
                          filter === item.id
                            ? "px-3 py-1.5 rounded-full text-[11px] font-semibold text-white u-background-color-primary-600"
                            : "px-3 py-1.5 rounded-full text-[11px] font-medium bg-sunken-bordered text-secondary"
                        }
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
                {/* Start Users */}
                <div className="sidebar-body chat-body p-4 sm:p-5" id="chatsidebar">
                  <div className="chat-users-wrap flex flex-col gap-2">
                    {visibleContacts.map((contact) => {
                      const isActive = contact.id === activeId;
                      return (
                        <div
                          key={contact.id}
                          role="button"
                          tabIndex={0}
                          aria-current={isActive || undefined}
                          onClick={() => openChat(contact.id)}
                          onKeyDown={(event) => onContactKey(event, contact.id)}
                          className={`user-item flex items-center gap-3 p-3 rounded-xl is-interactive w-full${
                            isActive
                              ? " bg-[var(--surface-sunken)] [box-shadow:inset_2px_0_0_var(--color-primary-600)]"
                              : ""
                          }`}
                        >
                          <div className="relative shrink-0">
                            <ImageWithBasePath
                              src={contact.avatar}
                              alt={contact.name}
                              className={`w-10 h-10 rounded-full object-cover${
                                isActive ? " ring-2 [--tw-ring-color:var(--surface-card)]" : ""
                              }`}
                            />
                            <span
                              className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 ${PRESENCE_DOT[contact.presence]}`}
                            />
                          </div>
                          <div className={`flex justify-between ${ROW_ALIGN[contact.align]} w-full`}>
                            <div className="items-baseline">
                              <h3 className={`text-sm ${isActive ? "font-semibold" : "font-medium"} truncate mb-1`}>
                                {contact.name}
                              </h3>
                              <ContactPreview preview={contact.preview} />
                            </div>
                            <div className="text-end">
                              <p
                                className={`text-[11px] ${contact.align === "center" ? "mb-1" : "mb-0"} text-tertiary`}
                              >
                                {contact.time}
                              </p>
                              {contact.unread ? (
                                <div className="flex items-center justify-center w-4 h-4 ml-auto rounded-full text-white text-[10px] font-medium leading-0 bg-[var(--text-primary)]">
                                  {contact.unread}
                                </div>
                              ) : contact.receipt === "read" ? (
                                <span className="flex items-center justify-end text-[12px] text-success-500">
                                  <i className="icon-check-check" />
                                </span>
                              ) : contact.receipt === "sent" ? (
                                <span className="flex items-center justify-end text-[12px] text-tertiary">
                                  <i className="icon-check" />
                                </span>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    {!visibleContacts.length && (
                      <p className="text-[12px] text-tertiary text-center py-6">{loading ? "در حال دریافت گفتگوها…" : error || "گفتگویی پیدا نشد"}</p>
                    )}
                  </div>
                </div>
                {/* End Users */}
              </div>
            </div>
          </div>
          {/* / Chats sidebar */}
          {/* Start Chat */}
          <div
            className={`chat chat-messages${paneOpen ? "" : " hide-chatbar"} show surface-card !p-0 w-full`}
            id="middle"
          >
            <div>
              {/* Chat Header */}
              <div className="chat-header border-b p-5 border-color-subtle">
                <div className="px-4 py-3 rounded-sm md:rounded-full flex flex-wrap gap-3 items-center justify-between bg-sunken-bordered">
                  <div className="user-details flex items-center gap-3">
                    <div className="xl:hidden block">
                      <Link
                        className="chat-close text-tertiary"
                        to="#"
                        aria-label="بازگشت"
                        onClick={(event) => {
                          event.preventDefault();
                          setPaneOpen(false);
                        }}
                      >
                        <i className="icon-arrow-left" />
                      </Link>
                    </div>
                    {active && (
                      <div className="flex items-center gap-3">
                        <div className="relative shrink-0">
                          <ImageWithBasePath
                            src={active.avatar}
                            alt={active.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <span
                            className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 ${PRESENCE_DOT[active.presence]}`}
                          />
                        </div>
                        <div className="flex flex-col justify-center w-full gap-0.5">
                          <h4 className="text-[15px] font-display font-bold truncate mb-0 leading-tight">
                            {active.name}
                          </h4>
                          <span className="text-[11px] flex items-center gap-1.5 text-tertiary">
                            <span className={`w-1.5 h-1.5 rounded-full block ${PRESENCE_LABEL[active.presence].dot}`} />{" "}
                            {PRESENCE_LABEL[active.presence].label}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="chat-options flex items-center gap-2">
                    <Link
                      to={all_routes.voiceCall}
                      className="header-icon-btn !size-8 !rounded-full"
                      aria-label="تماس صوتی"
                    >
                      <i className="icon-phone text-[14px]" />
                    </Link>
                    <Link
                      to={all_routes.videoCall}
                      className="header-icon-btn !size-8 !rounded-full"
                      aria-label="تماس تصویری"
                    >
                      <i className="icon-video text-[14px]" />
                    </Link>
                    <button type="button" className="header-icon-btn !size-8 !rounded-full" aria-label="جستجو در گفتگو">
                      <i className="icon-search text-[13px]" />
                    </button>
                    {/* Drop Down */}
                    <div className="hs-dropdown [--placement:bottom-end] relative">
                      <button
                        type="button"
                        className="hs-dropdown-toggle header-icon-btn !size-8 !rounded-full"
                        aria-haspopup="menu"
                        aria-expanded="false"
                        aria-label="گزینه‌های بیشتر"
                      >
                        <i className="icon-ellipsis-vertical text-[15px]" />
                      </button>
                      <div
                        className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-52 surface-card !p-1.5 z-50"
                        role="menu"
                        aria-orientation="vertical"
                      >
                        <Link to="#" className={MENU_ITEM}>
                          <i className="icon-volume-off text-[13px]" />
                          بی‌صدا کردن اعلان‌ها
                        </Link>
                        <Link to="#" className={MENU_ITEM}>
                          <i className="icon-clock text-[13px]" />
                          پیام‌های ناپدیدشونده
                        </Link>
                        <Link
                          to="#"
                          className={MENU_ITEM}
                          onClick={(event) => {
                            event.preventDefault();
                            clearChat();
                          }}
                        >
                          <i className="icon-circle-x text-[13px]" />
                          پاک کردن پیام‌ها
                        </Link>
                        <Link
                          to="#"
                          className={MENU_ITEM}
                          onClick={(event) => {
                            event.preventDefault();
                            askDeleteChat();
                          }}
                        >
                          <i className="icon-trash-2 text-[13px]" />
                          حذف گفتگو
                        </Link>
                        <Link to="#" className={`${MENU_ITEM} text-danger-600`}>
                          <i className="icon-blocks text-[13px]" />
                          مسدود کردن
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Chat Body */}
              <div className="chat-body chat-page-group p-5" data-simplebar="" ref={bodyRef}>
                <div className="messages">
                  {thread.map((item, index) => {
                    if (item.kind === "divider")
                      return (
                        <div key={item.id} className="flex items-center my-6">
                          <div className="flex-grow h-px bg-border-subtle" />
                          <span className="flex-none mx-4 px-4 py-1 text-sm font-medium rounded-full bg-[var(--surface-sunken)] text-[var(--text-primary)]">
                            {item.label}
                          </span>
                          <div className="flex-grow h-px bg-border-subtle" />
                        </div>
                      );
                    // Messages are spaced, except before a date line and as the last item.
                    const next = thread[index + 1];
                    const spaced = next ? next.kind !== "divider" : !!active?.preview.typing;
                    if (item.from === "me")
                      return (
                        <div
                          key={item.id}
                          className={`chats chats-right flex items-start justify-end gap-2${spaced ? " mb-6" : ""}`}
                        >
                          <div className="chat-content">
                            <div className="chat-info">
                              <div className="message-content p-3 rounded-2xl rounded-br-md mb-1.5 text-sm text-white u-background-color-primary-600">
                                {item.text}
                              </div>
                              <p className="text-[11px] mb-0 flex items-center justify-end gap-2 text-tertiary">
                                {item.receipt === "read" ? (
                                  <i className="icon-check-check text-[11px] text-success-500" />
                                ) : (
                                  <i className="icon-check text-[11px]" />
                                )}
                                {item.time}
                              </p>
                            </div>
                          </div>
                          <div className="chat-avatar shrink-0">
                            <ImageWithBasePath
                              src={SELF_AVATAR}
                              alt="شما"
                              className="w-8 h-8 rounded-full object-cover shrink-0"
                            />
                          </div>
                        </div>
                      );
                    return (
                      <div key={item.id} className={`chats flex items-start gap-2${spaced ? " mb-6" : ""}`}>
                        <div className="chat-avatar shrink-0">
                          <ImageWithBasePath
                            src={active?.avatar ?? SELF_AVATAR}
                            alt={active?.name ?? ""}
                            className="w-8 h-8 rounded-full object-cover shrink-0"
                          />
                        </div>
                        <div className="chat-content">
                          <div className="chat-info">
                            <div className="message-content p-3 rounded-2xl rounded-bl-md mb-1.5 text-sm bg-sunken-bordered">
                              {item.text}
                            </div>
                            <p className="text-[11px] mb-0 text-tertiary">{item.time}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  {false && active?.preview.typing && (
                    <div className="chats flex items-start gap-2">
                      <div className="chat-avatar shrink-0">
                        <ImageWithBasePath
                          src={active?.avatar ?? SELF_AVATAR}
                          alt={active?.name ?? ""}
                          className="w-8 h-8 rounded-full object-cover shrink-0"
                        />
                      </div>
                      <div className="chat-content">
                        <div className="chat-info">
                          <div className="message-content p-3 rounded-2xl rounded-bl-md mb-1.5 text-sm bg-sunken-bordered">
                            در حال تایپ...
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            {/* Start Chat Footer */}
            <div className="chat-footer px-2 sm:px-5 pb-5">
              <form className="footer-form mt-6 pt-6 border-t border-color-subtle" onSubmit={sendMessage}>
                <div className="flex items-center w-full p-2 mx-auto rounded-full bg-[var(--surface-card)] border u-border-color-border-subtle">
                  <div className="flex items-center space-x-1 px-0 sm:px-2">
                    {/* Opens upward: the composer sits at the bottom of the page. */}
                    <div className="hs-dropdown [--placement:top-start] relative">
                      <button
                        type="button"
                        className="hs-dropdown-toggle header-icon-btn !size-8 !rounded-full"
                        aria-haspopup="menu"
                        aria-expanded="false"
                        aria-label="گزینه‌های بیشتر"
                      >
                        <i className="icon-ellipsis-vertical text-[14px]" />
                      </button>
                      <div
                        className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden bottom-full mb-1 w-44 surface-card !p-1.5 z-50"
                        role="menu"
                        aria-orientation="vertical"
                      >
                        {ATTACH_OPTIONS.map((option) => (
                          <Link key={option.label} to="#" className={MENU_ITEM}>
                            <i className={`${option.icon} text-[13px]`} />
                            {option.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                    <button type="button" className="header-icon-btn !size-8 !rounded-full" aria-label="افزودن ایموجی">
                      <i className="icon-smile text-[14px]" />
                    </button>
                    <button type="button" className="header-icon-btn !size-8 !rounded-full" aria-label="میکروفون">
                      <i className="icon-mic text-[14px]" />
                    </button>
                  </div>
                  <div className="h-4 w-px mx-2 bg-border-subtle" />
                  <input
                    type="text"
                    placeholder="پیام خود را بنویسید..."
                    aria-label="پیام"
                    className="flex-1 bg-transparent border-none focus:ring-0 px-2 outline-none text-[13px] text-primary-c"
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                  />
                  <button
                    type="submit"
                    className="flex items-center justify-center w-8 h-8 text-white rounded-full text-[14px] transition-all ml-2 shrink-0 u-background-color-primary-600"
                    aria-label="ارسال"
                    disabled={sending || !activeId}
                  >
                    <i className="icon-send" />
                  </button>
                </div>
              </form>
            </div>
            {/* End Chat Footer */}
          </div>
          {/* Start Chat */}
        </div>
        {/* End Grid */}
      </main>
      <ConfirmDeleteModal request={deleteRequest} onClose={() => setDeleteRequest(null)} />
    </>
  );
};

export default Chat;
