import { useEffect, useState, type FormEvent } from "react";
import ImageWithBasePath from "../image-with-base-path";
import { chatConversations, chatThreadMessages, type ChatConversation } from "./headerData";

interface ChatOffcanvasProps {
  open: boolean;
  onClose: () => void;
}

const groups = ["This week", "Earlier"] as const;
const groupLabels: Record<(typeof groups)[number], string> = { "This week": "این هفته", Earlier: "قبلی‌ها" };

// Slide-in messages panel opened from the topbar.
const ChatOffcanvas = ({ open, onClose }: ChatOffcanvasProps) => {
  const [search, setSearch] = useState("");
  const [activeChat, setActiveChat] = useState<ChatConversation | null>(null);
  const [messages, setMessages] = useState(chatThreadMessages);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  const openConversation = (conversation: ChatConversation) => {
    setActiveChat(conversation);
    setMessages(chatThreadMessages);
    setDraft("");
  };

  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((current) => [...current, { from: "me", text }]);
    setDraft("");
  };

  const query = search.trim().toLowerCase();
  const visible = chatConversations.filter(
    (c) => !query || c.name.toLowerCase().includes(query) || c.preview.toLowerCase().includes(query)
  );

  const closeButton = (
    <button type="button" className="header-icon-btn" aria-label="بستن پیام‌ها" onClick={onClose}>
      <i className="icon-x text-[16px]" />
    </button>
  );

  return (
    <>
      <div
        className={`${open ? "" : "hidden "}fixed inset-0 z-[60] bg-[rgb(10_12_11_/_0.5)]`}
        aria-hidden="true"
        onClick={onClose}
      />
      <aside
        className={`chat-offcanvas fixed top-0 end-0 h-full w-full max-w-sm z-[61] flex flex-col bg-[var(--surface-raised)] [border-inline-start:1px_solid_var(--border-subtle)] shadow-[var(--shadow-xl)] [transition:transform_0.25s_cubic-bezier(0.4,0,0.2,1)] ${open ? "is-open" : ""}`}
        aria-label="پیام‌ها"
        aria-hidden={!open}
        inert={!open}
      >
        {!activeChat ? (
          /* Conversation list view */
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between px-4 py-3.5 border-b shrink-0 border-[var(--border-subtle)]">
              <p className="font-display font-bold text-[15px]">پیام‌ها</p>
              {closeButton}
            </div>
            <div className="p-3 shrink-0">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--surface-sunken)]">
                <i className="icon-search text-[13px] text-[var(--text-tertiary)]" />
                <input
                  type="text"
                  placeholder="جستجوی گفتگوها…"
                  aria-label="جستجوی گفتگوها"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="flex-1 bg-transparent border-0 outline-none text-[13px]"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto scroll-thin">
              {groups.map((group, index) => {
                const items = visible.filter((c) => c.group === group);
                if (!items.length) return null;
                return (
                  <div key={groupLabels[group]}>
                    <p
                      className={`px-4 ${index === 0 ? "pt-1" : "pt-3"} pb-2 text-[10.5px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)]`}
                    >
                      {groupLabels[group]}
                    </p>
                    {items.map((conversation) => (
                      <button
                        key={conversation.name}
                        type="button"
                        onClick={() => openConversation(conversation)}
                        className="chat-conv-item w-full flex items-start gap-3 px-4 py-3 hover:bg-[var(--surface-sunken)] text-start"
                      >
                        <span className="relative shrink-0">
                          <ImageWithBasePath
                            src={conversation.avatar}
                            className="size-10 rounded-full object-cover"
                            alt={`${conversation.name} avatar`}
                          />
                          {conversation.online && (
                            <span className="absolute bottom-0 end-0 size-2.5 rounded-full border-2 bg-[var(--color-success-500)] border-[var(--surface-raised)]" />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-[13px] truncate">{conversation.name}</span>
                            <span className="text-[10.5px] shrink-0 text-[var(--text-tertiary)]">{conversation.time}</span>
                          </span>
                          <span className="block text-[12px] truncate text-[var(--text-secondary)]">
                            {conversation.preview}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                );
              })}
              {!visible.length && (
                <p className="px-4 py-6 text-center text-[12.5px] text-[var(--text-tertiary)]">گفتگویی پیدا نشد.</p>
              )}
            </div>
          </div>
        ) : (
          /* Thread view */
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-3 px-4 py-3.5 border-b shrink-0 border-[var(--border-subtle)]">
              <button
                type="button"
                className="header-icon-btn"
                aria-label="بازگشت به گفتگوها"
                onClick={() => setActiveChat(null)}
              >
                <i className="icon-arrow-left text-[16px]" />
              </button>
              <ImageWithBasePath
                src={activeChat.avatar}
                className="size-8 rounded-full object-cover shrink-0"
                alt={`${activeChat.name} avatar`}
              />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-[13px] truncate">{activeChat.name}</span>
                <span className="flex items-center gap-1 text-[10.5px] text-[var(--color-success-500)]">
                  <span className="size-1.5 rounded-full bg-[var(--color-success-500)]" />
                  آنلاین
                </span>
              </span>
              {closeButton}
            </div>
            <div className="flex-1 overflow-y-auto scroll-thin p-4 space-y-3">
              {messages.map((message, index) => (
                <div key={index} className={`flex ${message.from === "me" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={
                      message.from === "me"
                        ? "max-w-[75%] rounded-2xl rounded-br-sm px-3.5 py-2.5 text-[13px] text-white bg-[var(--color-primary-600)]"
                        : "max-w-[75%] rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-[13px] bg-[var(--surface-sunken)]"
                    }
                  >
                    {message.text}
                  </div>
                </div>
              ))}
            </div>
            <form className="p-3 border-t shrink-0 flex items-center gap-2 border-[var(--border-subtle)]" onSubmit={sendMessage}>
              <input
                type="text"
                placeholder="پیام خود را بنویسید…"
                aria-label="پیام"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                className="flex-1 px-3.5 py-2.5 rounded-xl text-[13px] border-0 outline-none bg-[var(--surface-sunken)]"
              />
              <button
                type="submit"
                className="grid place-items-center size-9 rounded-xl shrink-0 text-white bg-[var(--color-primary-600)]"
                aria-label="ارسال"
              >
                <i className="icon-send text-[14px]" />
              </button>
            </form>
          </div>
        )}
      </aside>
    </>
  );
};

export default ChatOffcanvas;
