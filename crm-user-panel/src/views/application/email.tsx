import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../components/image-with-base-path";
import type { DeleteRequest } from "../../components/modal/ConfirmDeleteModal";
import { apiDelete, apiGet, apiPost } from "../../core/api/apiClient";
import { getSession } from "../../core/auth/authService";
import { all_routes } from "../../routes/all_routes";
import EmailModal from "./modals/emailModal";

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
  createdAt: string;
  updatedAt: string;
};
type LetterList = { items: Letter[]; total: number; page: number; limit: number };
type UserOption = { id: string; firstName?: string; familyName?: string };
type Email = {
  id: string;
  avatar: string;
  sender: string;
  count?: string;
  subject: string;
  preview: string;
  label?: { text: string; tone: string };
  time: string;
  starred?: boolean;
  unread?: boolean;
};

const MAIL_FOLDERS = [
  { name: "صندوق ورودی", icon: "icon-inbox" },
  { name: "ستاره‌دار", icon: "icon-star" },
  { name: "به‌تعویق‌افتاده", icon: "icon-alarm-clock" },
  { name: "ارسال‌شده", icon: "icon-send" },
  { name: "پیش‌نویس‌ها", icon: "icon-edit-3" },
  { name: "مهم", icon: "icon-flag" },
  { name: "زمان‌بندی‌شده", icon: "icon-clock" },
];
const OTHER_FOLDERS = [
  { name: "همه پیام‌ها", icon: "icon-mail" },
  { name: "هرزنامه", icon: "icon-alert-triangle" },
  { name: "سطل زباله", icon: "icon-trash-2" },
];
const LABELS = [
  { name: "شخصی", dot: "u-background-color-success-500" },
  { name: "مشتری", dot: "u-background-color-accent-500" },
  { name: "بازاریابی", dot: "u-background-color-info-500" },
  { name: "سازمانی", dot: "u-background-color-info-500" },
];
const TOAST_MS = 2200;
const MENU_BUTTON = "w-full text-start flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
type BulkAction = "archive" | "spam" | "delete" | "read" | "unread";
const BOX_BY_FOLDER: Record<string, string | null> = {
  "صندوق ورودی": "inbox",
  "ستاره‌دار": "starred",
  "به‌تعویق‌افتاده": "snoozed",
  "ارسال‌شده": "sent",
  "پیش‌نویس‌ها": "drafts",
  "مهم": "starred",
  "زمان‌بندی‌شده": "scheduled",
  "همه پیام‌ها": "all",
  "هرزنامه": "spam",
  "سطل زباله": "trash",
};
const stripHtml = (value: string) => value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const formatTime = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  const today = new Date();
  return date.toDateString() === today.toDateString()
    ? date.toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" })
    : date.toLocaleDateString("fa-IR", { month: "short", day: "numeric" });
};
const avatarFor = (id: string) => String((Array.from(id).reduce((sum, char) => sum + char.charCodeAt(0), 0) % 28) + 1).padStart(2, "0");

const Email = () => {
  const navigate = useNavigate();
  const userId = getSession()?.user.id || "";
  const [letters, setLetters] = useState<Letter[]>([]);
  const [users, setUsers] = useState<UserOption[]>([]);
  const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set());
  const [params, setParams] = useSearchParams();
  const folder = params.get("folder") || "صندوق ورودی";
  const setFolder = (value: string) => setParams({ folder: value });
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const selectAllRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    apiGet<UserOption[]>("/letters/options").then((rows) => setUsers(Array.isArray(rows) ? rows : [])).catch(() => setUsers([]));
  }, []);

  const loadLetters = useCallback(async () => {
    const box = folder.startsWith("برچسب: ") ? "label" : BOX_BY_FOLDER[folder];
    if (!box) {
      setLetters([]);
      setLoading(false);
      setError("");
      return;
    }
    try {
      setLoading(true);
      setError("");
      const response = await apiGet<LetterList>("/letters", {
        box, page: 1, limit: 100,
        label: folder.startsWith("برچسب: ") ? folder.slice("برچسب: ".length) : undefined,
        q: query.trim() || undefined,
      });
      setLetters(Array.isArray(response?.items) ? response.items : []);
      setSelected(new Set());
    } catch (reason) {
      setLetters([]);
      setError(reason instanceof Error ? reason.message : "دریافت پیام‌ها ناموفق بود.");
    } finally {
      setLoading(false);
    }
  }, [folder, query]);

  useEffect(() => {
    const timer = window.setTimeout(() => void loadLetters(), 250);
    return () => window.clearTimeout(timer);
  }, [loadLetters]);

  const names = useMemo(() => new Map(users.map((user) => [user.id, [user.firstName, user.familyName].filter(Boolean).join(" ") || "کاربر"])), [users]);
  const emails = useMemo<Email[]>(() => letters.map((letter) => {
    const sender = letter.senderId === userId ? "من" : names.get(letter.senderId) || "کاربر سازمان";
    const recipients = letter.recipientIds?.length || 0;
    return {
      id: letter.id,
      avatar: avatarFor(letter.senderId),
      sender,
      count: recipients > 1 ? recipients.toLocaleString("fa-IR") : undefined,
      subject: letter.subject,
      preview: stripHtml(letter.body).slice(0, 180),
      label: letter.status === "draft" ? { text: "پیش‌نویس", tone: "badge-neutral" } : letter.scheduledAt ? { text: "زمان‌بندی‌شده", tone: "badge-warning" } : undefined,
      time: formatTime(letter.updatedAt),
      starred: letter.starredBy?.includes(userId),
      unread: letter.senderId !== userId && !letter.readBy?.includes(userId),
    };
  }), [letters, names, userId]);

  const visible = emails;
  const selectedVisible = visible.filter((email) => selected.has(email.id));
  const allSelected = visible.length > 0 && selectedVisible.length === visible.length;
  const unreadCount = emails.filter((email) => email.unread).length;

  useEffect(() => {
    if (selectAllRef.current) selectAllRef.current.indeterminate = selectedVisible.length > 0 && !allSelected;
  }, [selectedVisible.length, allSelected]);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), TOAST_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  const toggleSelected = (id: string) => setSelected((current) => {
    const next = new Set(current);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });
  const toggleAll = () => setSelected(allSelected ? new Set() : new Set(visible.map((email) => email.id)));
  const scopeOf = (count: number) => `${count.toLocaleString("fa-IR")} پیام`;

  const runBulk = async (action: BulkAction, ids: string[], scope: string) => {
    try {
      if (action === "archive") await Promise.all(ids.map((id) => apiPost(`/letters/${id}/archive`, { archived: true })));
      if (action === "delete") await Promise.all(ids.map((id) => apiDelete(folder === "سطل زباله" ? `/letters/${id}/permanent` : `/letters/${id}`)));
      if (action === "read") await Promise.all(ids.map((id) => apiPost(`/letters/${id}/read`, {})));
      if (action === "unread") await Promise.all(ids.map((id) => apiPost(`/letters/${id}/unread`, {})));
      if (action === "spam") await Promise.all(ids.map((id) => apiPost(`/letters/${id}/spam`, { spam: true })));
      const messages: Record<BulkAction, string> = {
        archive: `${scope} بایگانی شد`, delete: folder === "سطل زباله" ? `${scope} برای همیشه حذف شد` : `${scope} به سطل زباله منتقل شد`, read: `${scope} به‌عنوان خوانده‌شده علامت خورد`,
        unread: `${scope} خوانده‌نشده شد`, spam: `${scope} به هرزنامه منتقل شد`,
      };
      setToast(messages[action]);
      await loadLetters();
      window.dispatchEvent(new Event("unified-inbox-updated"));
    } catch (reason) {
      setToast(reason instanceof Error ? reason.message : "انجام عملیات ناموفق بود");
    }
  };

  const runSelectedCustom = async (action: "snooze" | "unsnooze" | "unspam" | "restore" | "label", label?: string) => {
    const ids = [...selected];
    if (!ids.length) { setToast("ابتدا پیام‌ها را انتخاب کنید"); return; }
    try {
      const until = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
      await Promise.all(ids.map(id =>
        action === "snooze" ? apiPost(`/letters/${id}/snooze`, { until }) :
        action === "unsnooze" ? apiPost(`/letters/${id}/snooze`, { until: null }) :
        action === "unspam" ? apiPost(`/letters/${id}/spam`, { spam: false }) :
        action === "restore" ? apiPost(`/letters/${id}/restore`, {}) :
        apiPost(`/letters/${id}/label`, { label, enabled: true })
      ));
      setToast("تغییرات پیام‌ها ذخیره شد");
      await loadLetters();
      window.dispatchEvent(new Event("unified-inbox-updated"));
    } catch (reason) {
      setToast(reason instanceof Error ? reason.message : "عملیات ناموفق بود");
    }
  };
  const onSelected = (action: BulkAction) => {
    if (!selectedVisible.length) { setToast("ابتدا پیام‌ها را انتخاب کنید"); return; }
    const ids = selectedVisible.map((email) => email.id);
    if (action === "delete") {
      setDeleteRequest({
        title: folder === "سطل زباله" ? "حذف دائمی پیام‌ها؟" : "پیام‌ها حذف شوند؟",
        message: folder === "سطل زباله"
          ? "پیام‌های انتخاب‌شده برای همیشه از حساب شما حذف می‌شوند و قابل بازیابی نیستند."
          : "پیام‌های انتخاب‌شده به سطل زباله منتقل می‌شوند.",
        onConfirm: () => void runBulk("delete", ids, scopeOf(ids.length)),
      });
      return;
    }
    void runBulk(action, ids, scopeOf(ids.length));
  };
  const onAll = (action: "read" | "delete") => {
    const ids = visible.map((email) => email.id);
    if (!ids.length) return;
    if (action === "delete") {
      setDeleteRequest({
        title: folder === "سطل زباله" ? "حذف دائمی همه پیام‌ها؟" : "پیام‌ها حذف شوند؟",
        message: folder === "سطل زباله"
          ? "تمام پیام‌های این فهرست برای همیشه از حساب شما حذف می‌شوند و قابل بازیابی نیستند."
          : "همه پیام‌های این فهرست به سطل زباله منتقل می‌شوند.",
        onConfirm: () => void runBulk("delete", ids, "همه پیام‌ها"),
      });
      return;
    }
    void runBulk("read", ids, "همه پیام‌ها");
  };
  const toggleStar = async (id: string) => {
    const current = emails.find((item) => item.id === id);
    if (!current) return;
    try {
      await apiPost(`/letters/${id}/star`, { starred: !current.starred });
      await loadLetters();
    } catch (reason) {
      setToast(reason instanceof Error ? reason.message : "تغییر ستاره ناموفق بود");
    }
  };
  const openEmail = (event: MouseEvent, id: string) => {
    if ((event.target as HTMLElement).closest("input, button, a")) return;
    navigate(`${all_routes.emailView}?id=${encodeURIComponent(id)}`);
  };
  const folderTab = (item: { name: string; icon: string }, badge?: string) => {
    const active = folder === item.name;
    const className = `email-folder-tab${active ? " is-active" : ""} flex items-center${badge ? " justify-between" : ""} gap-2 px-3 py-2 rounded-lg text-[12.5px]`;
    const select = (event: MouseEvent) => { event.preventDefault(); setFolder(item.name); };
    return badge ? (
      <Link key={item.name} to={`?folder=${encodeURIComponent(item.name)}`} className={className} aria-current={active || undefined} onClick={select}>
        <span className="inline-flex items-center gap-2"><i className={`${item.icon} text-[14px]`} /> {item.name}</span>
        <span className="badge-soft badge-danger !text-[10px] !py-0 !px-1.5">{badge}</span>
      </Link>
    ) : (
      <Link key={item.name} to={`?folder=${encodeURIComponent(item.name)}`} className={className} aria-current={active || undefined} onClick={select}><i className={`${item.icon} text-[14px]`} /> {item.name}</Link>
    );
  };
  const showList = !loading && visible.length > 0;

  return (
    <>
      <Breadcrumb title="پیام‌ها" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title Area ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 id="emailFolderTitle" className="font-display font-bold text-[21px]">
              {folder}
            </h1>
            <p id="emailFolderSubtitle" className="text-[12.5px] mt-1 u-color-text-tertiary">
              {folder === "صندوق ورودی"
                ? `${unreadCount.toLocaleString("fa-IR")} پیام خوانده‌نشده در صندوق ورودی`
                : showList
                  ? `${visible.length.toLocaleString("fa-IR")} پیام`
                  : `پیامی در ${folder} وجود ندارد`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to={all_routes.emailCompose} className="btn btn-primary !text-[12.5px]">
              <i className="icon-edit-3 text-[13px]" />
              نوشتن پیام
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 w-full items-start">
          {/* ============ Folder Sidebar ============ */}
          <div className="xl:col-span-3">
            <div className="surface-card p-4">
              <div className="mb-4">
                <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">پیام‌ها</p>
                <div className="space-y-1">
                  {MAIL_FOLDERS.map((item) => folderTab(item, item.name === "صندوق ورودی" && unreadCount ? unreadCount.toLocaleString("fa-IR") : undefined))}
                </div>
              </div>
              <div className="mb-4 pt-3 border-t u-border-color-border-subtle">
                <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">سایر موارد</p>
                <div className="space-y-1">{OTHER_FOLDERS.map((item) => folderTab(item))}</div>
              </div>
              <div className="pt-3 border-t u-border-color-border-subtle">
                <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">برچسب‌ها</p>
                <div className="space-y-1">
                  {LABELS.map((label) => (
                    <Link
                      key={label.name}
                      to={`?folder=${encodeURIComponent(`برچسب: ${label.name}`)}`}
                      onClick={(event) => { event.preventDefault(); setFolder(`برچسب: ${label.name}`); }}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-[12.5px] ${folder === `برچسب: ${label.name}` ? "font-semibold u-background-surface-sunken_color-color-primary-600" : "u-color-text-secondary"}`}
                    >
                      <span className={`size-2 rounded-full ${label.dot}`} /> {label.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* ============ Email List ============ */}
          <div className="xl:col-span-9">
            <div className="surface-card !p-0 overflow-hidden">
              {/* Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 border-b u-border-color-border-subtle">
                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center">
                    <input
                      ref={selectAllRef}
                      type="checkbox"
                      id="select-all"
                      className="size-4 rounded u-accent-color-color-primary-600"
                      aria-label="انتخاب همه"
                      checked={allSelected}
                      onChange={toggleAll}
                    />
                  </label>
                  <button
                    type="button"
                    className="header-icon-btn !size-8"
                    aria-label="بایگانی"
                    onClick={() => onSelected("archive")}
                  >
                    <i className="icon-archive text-[14px]" />
                  </button>
                  <button
                    type="button"
                    className="header-icon-btn !size-8"
                    aria-label="حذف"
                    onClick={() => onSelected("delete")}
                  >
                    <i className="icon-trash-2 text-[14px]" />
                  </button>
                  <div className="hs-dropdown [--placement:bottom-start] relative">
                    <button
                      type="button"
                      className="hs-dropdown-toggle header-icon-btn !size-8"
                      aria-haspopup="menu"
                      aria-expanded="false"
                      aria-label="گزینه‌های بیشتر"
                    >
                      <i className="icon-more-vertical text-[14px]" />
                    </button>
                    <div
                      id="emailBulkMenu"
                      className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-44 surface-card !p-1.5 z-50"
                      role="menu"
                      aria-orientation="vertical"
                    >
                      <button type="button" className={MENU_BUTTON} onClick={() => onSelected("unread")}>
                        <i className="icon-mail text-[13px]" />
                        علامت‌گذاری به‌عنوان خوانده‌نشده
                      </button>
                      <button type="button" className={MENU_BUTTON} onClick={() => onAll("read")}>
                        <i className="icon-mail-open text-[13px]" />
                        علامت‌گذاری همه به‌عنوان خوانده‌شده
                      </button>
                      <button type="button" className={MENU_BUTTON} onClick={() => onSelected("spam")}>
                        <i className="icon-flag text-[13px]" />
                        هرزنامه
                      </button>
                      <button type="button" className={MENU_BUTTON} onClick={() => void runSelectedCustom("snooze")}>
                        <i className="icon-clock text-[13px]" /> تعویق به مدت ۲۴ ساعت
                      </button>
                      {folder === "به‌تعویق‌افتاده" && <button type="button" className={MENU_BUTTON} onClick={() => void runSelectedCustom("unsnooze")}>
                        <i className="icon-clock text-[13px]" /> لغو تعویق
                      </button>}
                      {folder === "هرزنامه" && <button type="button" className={MENU_BUTTON} onClick={() => void runSelectedCustom("unspam")}>
                        <i className="icon-inbox text-[13px]" /> خروج از هرزنامه
                      </button>}
                      {folder === "سطل زباله" && <button type="button" className={MENU_BUTTON} onClick={() => void runSelectedCustom("restore")}>
                        <i className="icon-rotate-ccw text-[13px]" /> بازیابی پیام
                      </button>}
                      {LABELS.map(label => <button key={label.name} type="button" className={MENU_BUTTON} onClick={() => void runSelectedCustom("label", label.name)}>
                        <i className="icon-tag text-[13px]" /> برچسب {label.name}
                      </button>)}
                      <button
                        type="button"
                        className={`${MENU_BUTTON} u-color-color-danger-600`}
                        onClick={() => onAll("delete")}
                      >
                        <i className="icon-trash-2 text-[13px]" />
                        حذف همه
                      </button>
                    </div>
                  </div>
                </div>
                <div className="relative max-w-xs">
                  <i className="icon-search absolute top-1/2 -translate-y-1/2 end-3 text-[13px] u-color-text-tertiary" />
                  <input
                    type="text"
                    className="w-full ps-3 pe-8 py-2 text-[12.5px] rounded-lg outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    placeholder="جستجو"
                    aria-label="جستجوی پیام‌ها"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                </div>
              </div>
              {/* Email list */}
              <div id="emailListPanel" className={`${showList ? "" : "hidden "}overflow-x-auto scroll-thin`}>
                <table id="emailListTable" className="data-table w-full min-w-[720px]">
                  <tbody>
                    {visible.map((email) => {
                      const weight = email.unread ? "font-semibold" : "font-normal";
                      return (
                        <tr key={email.id} className="cursor-pointer" onClick={(event) => openEmail(event, email.id)}>
                          <td className="w-10">
                            <input
                              type="checkbox"
                              className="email-checkbox size-4 rounded u-accent-color-color-primary-600"
                              aria-label={`انتخاب پیام از ${email.sender}`}
                              checked={selected.has(email.id)}
                              onChange={() => toggleSelected(email.id)}
                            />
                          </td>
                          <td className="w-8">
                            <button
                              type="button"
                              className={`size-6 inline-flex items-center justify-center fav-icon cursor-pointer ${
                                email.starred ? "u-color-color-warning-500" : "u-color-text-tertiary"
                              }`}
                              aria-label="ستاره‌دار"
                              aria-pressed={!!email.starred}
                              onClick={() => toggleStar(email.id)}
                            >
                              <i className="icon-star text-[14px]" />
                            </button>
                          </td>
                          <td className="w-8">
                            <span className="grid place-items-center size-7 rounded-full overflow-hidden shrink-0">
                              <ImageWithBasePath
                                src={`assets/img/avatar/avatar-${email.avatar}.jpg`}
                                className="w-full h-full object-cover"
                                alt="user"
                              />
                            </span>
                          </td>
                          <td className="w-28">
                            <span className={`${weight} truncate`}>
                              {email.sender}
                              {email.count && (
                                <>
                                  {" "}
                                  <span className="font-normal u-color-text-tertiary">{`(${email.count})`}</span>
                                </>
                              )}
                            </span>
                          </td>
                          <td className="max-w-40">
                            {email.label ? (
                              <span className="truncate flex items-center gap-1">
                                <span className={`${weight} shrink-0`}>{email.subject}</span>
                                <span className={`badge-soft ${email.label.tone} !text-[10px] !py-0 !px-1.5 shrink-0`}>
                                  {email.label.text}
                                </span>
                                <span className="truncate u-color-text-tertiary">{email.preview}</span>
                              </span>
                            ) : (
                              <span className="truncate block">
                                <span className={weight}>{email.subject}</span>{" "}
                                <span className="ms-1 u-color-text-tertiary">{email.preview}</span>
                              </span>
                            )}
                          </td>
                          <td className="w-20 text-end whitespace-nowrap text-[11px] u-color-text-tertiary">
                            {email.time}
                          </td>
                          <td className="w-28 text-center">
                            <button
                              type="button"
                              className="btn btn-outline btn-sm !text-[11px] whitespace-nowrap"
                              title="مشاهده پیام"
                              aria-label={`مشاهده پیام ${email.subject}`}
                              onClick={(event) => { event.stopPropagation(); navigate(`${all_routes.emailView}?id=${encodeURIComponent(email.id)}`); }}
                            >
                              <i aria-hidden="true" className="icon-eye text-[14px]" />
                              <span>مشاهده پیام</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {/* Empty state (folders with no demo data) */}
              <div
                id="emailFolderEmptyState"
                className={`${showList ? "hidden " : ""}flex flex-col items-center justify-center text-center py-16 px-4`}
              >
                <span className="grid place-items-center size-14 rounded-full mb-3 u-background-surface-sunken text-[var(--text-tertiary)]">
                  <i className="icon-inbox text-[22px]" />
                </span>
                <p className="font-display font-bold text-[14px]">اینجا پیامی وجود ندارد</p>
                <p id="emailFolderEmptyStateText" className="text-[12.5px] mt-1 u-color-text-tertiary">
                  {loading ? "در حال دریافت پیام‌ها…" : error || "این پوشه خالی است."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <EmailModal toast={toast} deleteRequest={deleteRequest} onDeleteClose={() => setDeleteRequest(null)} />
    </>
  );
};

export default Email;
