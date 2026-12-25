import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useNavigate } from "react-router-dom";
import { all_routes } from "../../routes/all_routes";
import AsyncEntitySelect from "../../components/select/AsyncEntitySelect";
import type { PreparedAiAction } from "../../core/api/aiActionPreparation";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import { apiGet, apiPost, apiRequest } from "../../core/api/apiClient";
import { AppError } from "../../core/errors/appError";
import { useAiStatus } from "../../hooks/useAiStatus";
import { DEMO_CUSTOMER_ADVICE } from "../../core/api/aiDemoData";
import MarkdownMessage from "../../components/ai/MarkdownMessage";
import Modal from "../../components/modal/Modal";
import ConfirmDeleteModal, { type DeleteRequest } from "../../components/modal/ConfirmDeleteModal";
import Toast from "../../components/toast/Toast";
import { useToast } from "../../hooks/useToast";

type AiMessage = {
  id: string;
  from: "user" | "ai";
  text: string;
  createdAt?: string;
  promptTokens?: number | string | null;
  completionTokens?: number | string | null;
  cost?: number | string | null;
  costToman?: number | string | null;
  pendingActionType?: "CREATE_TASK" | "CREATE_LEAD" | "CREATE_FOLLOW_UP" | "CREATE_NOTE" | null;
};
type AiThread = { id: string; title: string; model?: string | null; workspace: string; messages: AiMessage[]; loaded?: boolean; archived?: boolean };

type BackendChat = {
  id: string;
  title: string;
  model?: string | null;
  updatedAt?: string;
  messages?: Array<{
    id: string;
    role: "user" | "assistant" | "system";
    content: string;
    createdAt?: string;
    promptTokens?: number | string | null;
    completionTokens?: number | string | null;
    cost?: number | string | null;
    costToman?: number | string | null;
    pendingActionType?: "CREATE_TASK" | "CREATE_LEAD" | "CREATE_FOLLOW_UP" | "CREATE_NOTE" | null;
  }>;
  archivedAt?: string | null;
  workspace?: string | null;
};

type SendResponse = {
  message: {
    id: string;
    role: "assistant";
    content: string;
    createdAt?: string;
    promptTokens?: number | string | null;
    completionTokens?: number | string | null;
    cost?: number | string | null;
    costToman?: number | string | null;
    pendingActionType?: "CREATE_TASK" | "CREATE_LEAD" | "CREATE_FOLLOW_UP" | "CREATE_NOTE" | null;
  };
  // One execution request may prepare independently verifiable actions for
  // several customers. These are persisted assistant messages, not UI-only cards.
  additionalMessages?: NonNullable<BackendChat["messages"]>;
  usage?: { promptTokens?: number; completionTokens?: number; cost?: number; costToman?: number };
};

type ChatPanel = "chat" | "search" | "models";
const WORKSPACES_KEY = "saya-ai-workspaces";
const REMOVED_WORKSPACES_KEY = "saya-ai-removed-workspaces";
const WORKSPACE_PREFERENCES_KEY = "saya-ai-workspace-preferences-v2";
// Store only a conversation reference. Messages/actions remain authoritative on the server.
const ACTIVE_CHAT_SESSION_KEY = "saya-ai-active-chat-id";

const DEMO_THREAD: AiThread = { id: "demo", title: "نمونه گفتگوی فروش", workspace: "فروش و بازاریابی", loaded: true, messages: [{ id: "demo-answer", from: "ai", text: DEMO_CUSTOMER_ADVICE }] };

const QUICK_ACTIONS = [
  { icon: "icon-message-circle", label: "شروع گفتگو", active: true },
  { icon: "icon-search", label: "جستجوی گفتگوها" },
];

const WORKSPACES = ["فروش و بازاریابی", "تیم طراحی", "عملیات", "امور قراردادها", "پشتیبانی"];
const AI_FILE_ACCEPT = "image/png,image/jpeg,image/webp,.md,.txt,.csv,.json,.pdf,.doc,.docx,.xls,.xlsx";
const AI_FILE_MAX_BYTES = 5 * 1024 * 1024;

type WorkspacePreferences = { custom: string[]; hidden: string[] };

const readWorkspacePreferences = (): WorkspacePreferences => {
  try {
    const current = JSON.parse(localStorage.getItem(WORKSPACE_PREFERENCES_KEY) || "null") as Partial<WorkspacePreferences> | null;
    const legacyCustom = JSON.parse(localStorage.getItem(WORKSPACES_KEY) || "[]");
    const legacyHidden = JSON.parse(localStorage.getItem(REMOVED_WORKSPACES_KEY) || "[]");
    const custom = Array.isArray(current?.custom) ? current.custom : legacyCustom;
    const hidden = Array.isArray(current?.hidden) ? current.hidden : legacyHidden;
    return {
      custom: Array.isArray(custom) ? Array.from(new Set(custom.filter((item): item is string => typeof item === "string" && Boolean(item.trim())))) : [],
      hidden: Array.isArray(hidden) ? Array.from(new Set(hidden.filter((item): item is string => typeof item === "string" && Boolean(item.trim())))) : [],
    };
  } catch {
    return { custom: [], hidden: [] };
  }
};

const saveWorkspacePreferences = (preferences: WorkspacePreferences) => {
  const next = {
    custom: Array.from(new Set(preferences.custom.filter((item) => Boolean(item) && !WORKSPACES.includes(item)))),
    hidden: Array.from(new Set(preferences.hidden.filter((item) => Boolean(item) && WORKSPACES.includes(item)))),
  };
  localStorage.setItem(WORKSPACE_PREFERENCES_KEY, JSON.stringify(next));
  localStorage.setItem(WORKSPACES_KEY, JSON.stringify(next.custom));
  localStorage.setItem(REMOVED_WORKSPACES_KEY, JSON.stringify(next.hidden));
};

const visibleWorkspaceNames = (preferences: WorkspacePreferences) =>
  Array.from(new Set([...WORKSPACES.filter((item) => !preferences.hidden.includes(item)), ...preferences.custom.filter((item) => !preferences.hidden.includes(item))]));

const SUGGESTIONS = [
  { icon: "icon-brain-circuit", prompt: "از داده‌های مشتریان، نکات مهم فروش را استخراج کن" },
  { icon: "icon-bot", prompt: "برای پیگیری مشتریان فعال چند پیشنهاد عملی بده" },
  { icon: "icon-scan-text", prompt: "وضعیت پیش‌فاکتورها و فرصت‌های فروش را خلاصه کن" },
];

const mapMessages = (messages: BackendChat["messages"] = []): AiMessage[] =>
  messages
    .filter((message) => message.role === "user" || message.role === "assistant")
    .map((message) => ({
      id: message.id,
      from: message.role === "user" ? "user" : "ai",
      text: message.content,
      createdAt: message.createdAt,
      promptTokens: message.promptTokens,
      completionTokens: message.completionTokens,
      cost: message.cost,
      costToman: message.costToman,
      pendingActionType: message.pendingActionType,
    }));

const numericValue = (value: unknown) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const numberFa = (value: number) => value.toLocaleString("fa-IR", { maximumFractionDigits: 2 });

const tehranDateTime = (value?: string | null) => {
  const parsed = value ? new Date(value) : new Date();
  const date = Number.isNaN(parsed.getTime()) ? new Date() : parsed;
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    timeZone: "Asia/Tehran",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).format(date).replace(/[،,]\s*/, " · ");
};

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char] || char));

const downloadText = (filename: string, content: string, type: string) => {
  const url = URL.createObjectURL(new Blob(["\uFEFF", content], { type }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const markdownToExcel = (content: string) => {
  const lines = String(content || '').replace(/\r\n?/g, '\n').split('\n');
  const rows = lines.map((line) => line.trim()).filter(Boolean).map((line) => {
    if (line.startsWith('|') && line.endsWith('|')) {
      return line.slice(1, -1).split('|').map((cell) => cell.trim());
    }
    return [line];
  }).filter((row) => !row.every((cell) => /^:?-{3,}:?$/.test(cell)));
  const htmlRows = rows.map((row, index) => `<tr>${row.map((cell) => `<${index === 0 ? 'th' : 'td'}>${escapeHtml(cell)}</${index === 0 ? 'th' : 'td'}>`).join('')}</tr>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"></head><body dir="rtl"><table border="1">${htmlRows}</table></body></html>`;
};

const printPdf = (title: string, content: string) => {
  const printable = `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title><style>body{font-family:Tahoma,Arial,sans-serif;line-height:2;color:#172033;padding:32px;white-space:pre-wrap;word-break:break-word}h1{font-size:18px;border-bottom:1px solid #dfe4ea;padding-bottom:12px;margin-bottom:24px}</style></head><body><h1>${escapeHtml(title)}</h1><div>${escapeHtml(content)}</div></body></html>`;
  const url = URL.createObjectURL(new Blob([printable], { type: "text/html;charset=utf-8" }));
  const popup = window.open(url, "_blank", "width=900,height=700");
  if (!popup) {
    URL.revokeObjectURL(url);
    return false;
  }
  window.setTimeout(() => {
    try {
      popup.focus();
      popup.print();
    } finally {
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  }, 500);
  return true;
};

const CopyAction = ({ onClick }: { onClick: () => void }) => (
  <span className="group relative inline-flex">
    <button type="button" className="header-icon-btn !size-7" onClick={onClick} aria-label="کپی پاسخ">
      <i className="icon-copy text-[12px]" aria-hidden="true" />
    </button>
    <span role="tooltip" className="pointer-events-none absolute bottom-full end-0 z-40 mb-1 whitespace-nowrap rounded-md bg-white px-2 py-1 text-[10px] font-medium text-[var(--text-primary)] opacity-0 shadow-lg ring-1 ring-[var(--border-subtle)] transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100 dark:bg-[#1f2421]">
      کپی پاسخ
    </span>
  </span>
);

const MessageMeta = ({
  message,
  assistant,
  onCopy,
  onExport,
  usdToTomanRate,
}: {
  message: AiMessage;
  assistant: boolean;
  onCopy: (message: AiMessage) => void;
  onExport: (format: "md" | "pdf" | "txt" | "xlsx", message: AiMessage) => void;
  usdToTomanRate: number | null;
}) => {
  const promptTokens = numericValue(message.promptTokens);
  const completionTokens = numericValue(message.completionTokens);
  const totalTokens = promptTokens + completionTokens;
  const costToman = numericValue(message.costToman);
  const costUsd = numericValue(message.cost);
  const costRial = costToman > 0
    ? costToman * 10
    : usdToTomanRate && costUsd > 0
      ? Math.ceil(costUsd * usdToTomanRate * 10)
      : 0;
  return (
    <div className="mt-1 flex min-w-0 max-w-full flex-wrap items-center justify-end gap-x-2 gap-y-0.5 text-[10px] leading-4 text-[var(--text-tertiary)]" dir="rtl">
      <span className="inline-flex min-w-0 max-w-full flex-[1_1_100%] items-center gap-1 break-words min-[640px]:flex-[1_1_auto]"><i className="icon-clock shrink-0 text-[10px]" aria-hidden="true" />{tehranDateTime(message.createdAt)}</span>
      {assistant && totalTokens > 0 ? <span className="whitespace-nowrap" title={`ورودی ${numberFa(promptTokens)} · خروجی ${numberFa(completionTokens)}`}>توکن {numberFa(totalTokens)}</span> : null}
      {assistant && (costRial > 0 || costUsd > 0) ? <span className="whitespace-nowrap">هزینه {costRial > 0 ? `${numberFa(costRial)} ریال` : "در حال محاسبه هزینه…"}</span> : null}
      {assistant ? (
        <span className="flex shrink-0 items-center gap-0.5">
          <CopyAction onClick={() => onCopy(message)} />
          <span className="group relative inline-flex">
            <button type="button" className="header-icon-btn !size-7" aria-label="گزینه‌های خروجی"><i className="icon-more-vertical text-[12px]" aria-hidden="true" /></button>
            <div className="invisible pointer-events-none absolute bottom-full end-0 z-30 mb-0 w-44 rounded-lg bg-white p-1.5 text-right opacity-0 shadow-lg ring-1 ring-[var(--border-subtle)] transition-opacity duration-150 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100 dark:bg-[#1f2421]" role="menu" dir="rtl">
                <button type="button" className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-[10.5px] whitespace-nowrap text-[var(--text-secondary)] transition-colors hover:bg-[#f1f4f2] hover:text-[var(--text-primary)] dark:hover:bg-[#29312d]" onClick={() => onExport("md", message)} role="menuitem"><i className="icon-file-text shrink-0 text-[12px]" aria-hidden="true" />خروجی Markdown</button>
                <button type="button" className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-[10.5px] whitespace-nowrap text-[var(--text-secondary)] transition-colors hover:bg-[#f1f4f2] hover:text-[var(--text-primary)] dark:hover:bg-[#29312d]" onClick={() => onExport("pdf", message)} role="menuitem"><i className="icon-file-type shrink-0 text-[12px]" aria-hidden="true" />خروجی PDF</button>
                <button type="button" className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-[10.5px] whitespace-nowrap text-[var(--text-secondary)] transition-colors hover:bg-[#f1f4f2] hover:text-[var(--text-primary)] dark:hover:bg-[#29312d]" onClick={() => onExport("txt", message)} role="menuitem"><i className="icon-notebook-text shrink-0 text-[12px]" aria-hidden="true" />خروجی TXT</button>
                <button type="button" className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-[10.5px] whitespace-nowrap text-[var(--text-secondary)] transition-colors hover:bg-[#f1f4f2] hover:text-[var(--text-primary)] dark:hover:bg-[#29312d]" onClick={() => onExport("xlsx", message)} role="menuitem"><i className="icon-file-spreadsheet shrink-0 text-[12px]" aria-hidden="true" />خروجی Excel</button>
              </div>
          </span>
        </span>
      ) : null}
    </div>
  );
};

const idempotencyKey = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `web-${Date.now()}-${Math.random().toString(36).slice(2)}`;

const apiRequestSafe = (path: string, method: string, payload?: unknown) => apiRequest(path, { method, body: payload === undefined ? undefined : JSON.stringify(payload) });

type ChatActionPrepareResponse = PreparedAiAction | { requiresCustomer: true; message: string };
// Older V9 replies may contain a corrupted assistant sentence. Repair only
// the legacy display text; no model call or wallet charge is needed.
const normalizeLegacyAiReply = (text: string) =>
  text.replace(/سرنخ فرمuli شود؛[^\n]*/gu,
    'برای ایجاد سرنخ، دکمه «آماده‌سازی فرم سرنخ» زیر پیام را بزنید. تا پیش از تأیید و ذخیره فرم، هیچ سرنخی ثبت نشده است.');

const chatActionLabels = {
  CREATE_TASK: 'آماده‌سازی فرم وظیفه',
  CREATE_LEAD: 'آماده‌سازی فرم سرنخ',
  CREATE_FOLLOW_UP: 'آماده‌سازی فرم پیگیری فروش',
  CREATE_NOTE: 'آماده‌سازی فرم یادداشت',
} as const;

const AiChat = () => {
  const navigate = useNavigate();
  const { enabled, loading: statusLoading } = useAiStatus();
  const [threads, setThreads] = useState<AiThread[]>([]);
  const [activeId, setActiveId] = useState<string | null>(() => {
    try { return sessionStorage.getItem(ACTIVE_CHAT_SESSION_KEY); } catch { return null; }
  });
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [retryState, setRetryState] = useState<{
    text: string;
    threadId: string;
    messageId: string;
    requestKey: string;
    errorMessage: string;
    canRetry: boolean;
  } | null>(null);
  const [preparingChatAction, setPreparingChatAction] = useState<string | null>(null);
  const [pendingCustomerChoice, setPendingCustomerChoice] = useState<{ threadId: string; messageId: string; message: string } | null>(null);
  const [selectedActionCustomerId, setSelectedActionCustomerId] = useState<string | null>(null);
  const [prepareActionError, setPrepareActionError] = useState('');
  const [retryBusy, setRetryBusy] = useState(false);
  const [retryBlocked, setRetryBlocked] = useState(false);
  const [usdToTomanRate, setUsdToTomanRate] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [panel, setPanel] = useState<ChatPanel>("chat");
  const [searchTerm, setSearchTerm] = useState("");
  const [workspace, setWorkspace] = useState(() => {
    try {
      return visibleWorkspaceNames(readWorkspacePreferences())[0] || WORKSPACES[0];
    } catch {
      return WORKSPACES[0];
    }
  });
  const [workspaceDialogOpen, setWorkspaceDialogOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [renameTarget, setRenameTarget] = useState<{ kind: "chat" | "workspace"; id?: string; current: string } | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [renameBusy, setRenameBusy] = useState(false);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);
  const toast = useToast();
  const [fileError, setFileError] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [workspaceName, setWorkspaceName] = useState("");
  const [workspaces, setWorkspaces] = useState<string[]>(() => {
    try {
      return visibleWorkspaceNames(readWorkspacePreferences());
    } catch {
      return WORKSPACES;
    }
  });
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const scrollOnRender = useRef(false);

  const demoMode = !statusLoading && !enabled;
  const visibleThreads = (demoMode ? [{ ...DEMO_THREAD, workspace }] : threads).filter((thread) => !thread.archived && !archiveOpen && thread.workspace === workspace).filter((thread) => {
    const matchesSearch = !searchTerm.trim() || thread.title.toLocaleLowerCase("fa").includes(searchTerm.trim().toLocaleLowerCase("fa"));
    return matchesSearch;
  });
  const activeThread = demoMode ? DEMO_THREAD : threads.find((thread) => thread.id === activeId);
  const displayLoading = statusLoading || (enabled && loading);
  const archivedThreads = threads.filter((thread) => thread.archived && thread.workspace === workspace);

  useEffect(() => {
    if (statusLoading || !enabled) return;
    let active = true;
    apiGet<{ rate?: number }>("/ai/usd-rate")
      .then((result) => { if (active) setUsdToTomanRate(Number(result?.rate || 0) || null); })
      .catch(() => { if (active) setUsdToTomanRate(null); });
    return () => { active = false; };
  }, [enabled, statusLoading]);

  const renameWorkspace = (name: string) => {
    setRenameTarget({ kind: "workspace", current: name }); setRenameValue(name);
  };
  const removeWorkspace = (name: string) => {
    if (workspaces.length <= 1) return;
    setDeleteRequest({ title: "حذف فضای کاری", message: "این فضا و تمام گفتگوها و فایل‌های آن حذف می‌شود.", onConfirm: async () => {
      try {
        await apiRequestSafe(`/ai/workspaces/${encodeURIComponent(name)}`, "DELETE");
        setThreads((items) => items.filter((item) => item.workspace !== name));
        const nextWorkspaces = workspaces.filter((item) => item !== name);
        setWorkspaces(nextWorkspaces);
        if (workspace === name) setWorkspace(nextWorkspaces[0] || "");
         const preferences = readWorkspacePreferences();
         saveWorkspacePreferences({
           custom: nextWorkspaces.filter((item) => !WORKSPACES.includes(item)),
           hidden: [...preferences.hidden, ...(WORKSPACES.includes(name) ? [name] : [])],
         });
        toast.show("فضای کاری و گفتگوهایش حذف شد");
      } catch (reason) {
        setError(reason instanceof Error ? reason.message : "حذف فضای کاری ناموفق بود.");
        throw reason;
      }
    }});
  };
  const chatAction = async (action: "rename" | "archive" | "delete", thread: AiThread) => {
    if (action === "rename") {
      setRenameTarget({ kind: "chat", id: thread.id, current: thread.title }); setRenameValue(thread.title); return;
    } else if (action === "archive") {
      await apiRequestSafe(`/ai/chat/${thread.id}/archive`, "POST");
      setThreads((items) => items.map((item) => item.id === thread.id ? { ...item, archived: true } : item));
      if (activeId === thread.id) showWelcome();
      toast.show("گفتگو آرشیو شد");
    } else {
      setDeleteRequest({ title: "حذف گفتگو", message: "این گفتگو برای همیشه حذف می‌شود.", onConfirm: async () => {
        try { await apiRequestSafe(`/ai/chat/${thread.id}`, "DELETE"); setThreads((items) => items.filter((item) => item.id !== thread.id)); if (activeId === thread.id) showWelcome(); toast.show("گفتگو حذف شد"); }
        catch (reason) { setError(reason instanceof Error ? reason.message : "حذف گفتگو ناموفق بود."); }
      }});
    }
  };

  const submitRename = async () => {
    const value = renameValue.replace(/\s+/g, " ").trim();
    if (!renameTarget || !value || renameBusy) return;
    setRenameBusy(true);
    try {
      if (renameTarget.kind === "chat" && renameTarget.id) { await apiRequestSafe(`/ai/chat/${renameTarget.id}`, "PATCH", { title: value }); setThreads((items) => items.map((item) => item.id === renameTarget.id ? { ...item, title: value } : item)); }
      else {
        await apiRequestSafe(`/ai/workspaces/${encodeURIComponent(renameTarget.current)}`, "PATCH", { name: value });
        setThreads((items) => items.map((item) => item.workspace === renameTarget.current ? { ...item, workspace: value } : item));
        setWorkspaces((items) => items.map((item) => item === renameTarget.current ? value : item));
        setWorkspace((item) => item === renameTarget.current ? value : item);
         const preferences = readWorkspacePreferences();
         const renamed = workspaces.map((item) => item === renameTarget.current ? value : item);
         saveWorkspacePreferences({
           custom: renamed.filter((item) => !WORKSPACES.includes(item)),
           hidden: [...preferences.hidden.filter((item) => item !== value), ...(WORKSPACES.includes(renameTarget.current) ? [renameTarget.current] : [])],
         });
      }
      setRenameTarget(null); toast.show("تغییر نام با موفقیت انجام شد");
    } catch (reason) { setError(reason instanceof Error ? reason.message : "تغییر نام ناموفق بود."); }
    finally { setRenameBusy(false); }
  };
  const unarchive = async (thread: AiThread) => {
    try { await apiRequestSafe(`/ai/chat/${thread.id}/unarchive`, "POST"); setThreads((items) => items.map((item) => item.id === thread.id ? { ...item, archived: false } : item)); toast.show("گفتگو به فهرست فعال برگشت"); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "بازگردانی گفتگو ناموفق بود."); }
  };

  useEffect(() => {
    try {
      if (activeId) sessionStorage.setItem(ACTIVE_CHAT_SESSION_KEY, activeId);
      else sessionStorage.removeItem(ACTIVE_CHAT_SESSION_KEY);
    } catch { /* A blocked storage API must not prevent chat usage. */ }
  }, [activeId]);

  useEffect(() => {
    if (statusLoading) return;
    if (!enabled) return;
    let cancelled = false;
    apiGet<BackendChat[]>("/ai/chat", { includeArchived: true })
      .then(async (rows) => {
        if (cancelled) return;
        const list: AiThread[] = (Array.isArray(rows) ? rows : []).map((chat) => ({
          id: chat.id, title: chat.title, model: chat.model, workspace: chat.workspace || "فروش و بازاریابی",
          archived: Boolean(chat.archivedAt), messages: [], loaded: false,
        }));
        // After a browser refresh, restore the actual persisted assistant
        // message including pendingActionType; this restores the action button.
        const restored = activeId && list.find(chat => chat.id === activeId);
        if (restored) {
          try {
            const chat = await apiGet<BackendChat>(`/ai/chat/${encodeURIComponent(restored.id)}`);
            if (cancelled) return;
            restored.messages = mapMessages(chat.messages);
            restored.loaded = true;
            restored.title = chat.title || restored.title;
            scrollOnRender.current = true;
          } catch (reason) {
            if (!cancelled) setError(reason instanceof Error ? reason.message : 'بازیابی گفت‌وگو ناموفق بود.');
          }
        }
        if (!cancelled) {
          setThreads(list);
          if (activeId && !restored) setActiveId(null);
        }
      })
      .catch((reason: unknown) => {
        if (!cancelled) setError(reason instanceof Error ? reason.message : "دریافت گفتگوها ناموفق بود.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [enabled, statusLoading]);

  useEffect(() => {
    if (!scrollOnRender.current || !threadRef.current) return;
    scrollOnRender.current = false;
    threadRef.current.scrollTop = threadRef.current.scrollHeight;
  }, [threads]);

  const openThread = async (threadId: string) => {
    if (statusLoading) return;
    setActiveId(threadId);
    setPanel("chat");
    setError("");
    const current = threads.find((thread) => thread.id === threadId);
    if (current?.loaded || !enabled) return;

    try {
      const chat = await apiGet<BackendChat>(`/ai/chat/${threadId}`);
      setThreads((list) =>
        list.map((thread) =>
          thread.id === threadId
            ? { ...thread, title: chat.title || thread.title, model: chat.model || thread.model, messages: mapMessages(chat.messages), loaded: true }
            : thread,
        ),
      );
      scrollOnRender.current = true;
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "دریافت گفتگو ناموفق بود.");
    }
  };

  const showWelcome = () => {
    setActiveId(null);
    setPanel("chat");
    setInput("");
    setError("");
    inputRef.current?.focus();
  };

  const applySuggestion = (prompt: string) => {
    setPanel("chat");
    setInput(prompt);
    inputRef.current?.focus();
  };

  const startChatAction = async (threadId: string, messageId: string, customerId?: string) => {
    if (preparingChatAction) return;
    setPreparingChatAction(messageId);
    setPrepareActionError('');
    try {
      const prepared = await apiPost<ChatActionPrepareResponse>(
        `/ai/chat/${threadId}/messages/${messageId}/prepare-action`,
        customerId ? { customerId } : {},
      );
      // The prepare endpoint returns either a customer-selection request or a
      // fully prepared action. Narrow the union before reading action fields.
      if (!('action' in prepared)) {
        if ('requiresCustomer' in prepared && prepared.requiresCustomer) {
          setPendingCustomerChoice({ threadId, messageId, message: prepared.message });
          setSelectedActionCustomerId(null);
          return;
        }
        throw new Error('پاسخ آماده‌سازی فرم معتبر نیست. دوباره تلاش کنید.');
      }
      setPendingCustomerChoice(null);
      const state = { aiSuggestedAction: prepared.action, aiReviewFields: prepared.reviewFields, aiChatMessageId: messageId };
      const actionRef = `aiChatId=${encodeURIComponent(threadId)}&aiMessageId=${encodeURIComponent(messageId)}` +
        (customerId ? `&aiCustomerId=${encodeURIComponent(customerId)}` : '');
      if (prepared.action.type === 'VIEW_FOLLOW_UP') {
        const followUpId = prepared.action.payload.followUpId;
        if (typeof followUpId !== 'string') throw new Error('پیگیری موجود قابل شناسایی نیست.');
        // Existing open follow-up: open the FULL editable sales form, not the result-registration modal.
        navigate(`${all_routes.salesFollowUpAdd}?${actionRef}`, { state: { ...state, aiEditFollowUpId: followUpId } });
      } else if (prepared.action.type === 'CREATE_TASK') {
        navigate(`${all_routes.kanbanBoard}?create=1`, { state });
      } else if (prepared.action.type === 'CREATE_LEAD') {
        navigate(`${all_routes.leads}?create=1`, { state });
      } else if (prepared.action.type === 'CREATE_FOLLOW_UP') {
        navigate(`${all_routes.salesFollowUpAdd}?${actionRef}`, { state });
      } else if (prepared.action.type === 'CREATE_NOTE') {
        navigate(`${all_routes.notes}?create=1`, { state });
      }
    } catch (reason) {
      const errorMessage = reason instanceof Error ? reason.message : 'آماده‌سازی فرم ناموفق بود.';
      setPrepareActionError(errorMessage);
      if (!pendingCustomerChoice) setError(errorMessage);
    } finally {
      setPreparingChatAction(null);
    }
  };

  const copyMessage = async (message: AiMessage) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(message.text);
      } else {
        const helper = document.createElement("textarea");
        helper.value = message.text;
        helper.setAttribute("readonly", "true");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        const copied = document.execCommand("copy");
        helper.remove();
        if (!copied) throw new Error("copy-failed");
      }
      toast.show("پاسخ کپی شد");
    } catch {
      setError("کپی پاسخ در این مرورگر در دسترس نیست.");
    }
  };

  const exportMessage = (format: "md" | "pdf" | "txt" | "xlsx", message: AiMessage) => {
    const safeTitle = (activeThread?.title || "پاسخ هوش مصنوعی").replace(/[\\/:*?"<>|]+/g, " ").trim().slice(0, 60) || "پاسخ هوش مصنوعی";
    if (format === "pdf") {
      if (!printPdf(safeTitle, message.text)) setError("پنجره خروجی PDF توسط مرورگر مسدود شد.");
      return;
    }
    if (format === "xlsx") {
      downloadText(`${safeTitle}.xls`, markdownToExcel(message.text), "application/vnd.ms-excel;charset=utf-8");
      toast.show("خروجی Excel آماده شد");
      return;
    }
    downloadText(`${safeTitle}.${format}`, message.text, format === "md" ? "text/markdown;charset=utf-8" : "text/plain;charset=utf-8");
    toast.show(`خروجی ${format.toUpperCase()} آماده شد`);
  };

  const attachFile = (file?: File) => {
    setFileError("");
    if (!file) return;
    if (file.size > AI_FILE_MAX_BYTES) { setFileError("حجم فایل باید حداکثر ۵ مگابایت باشد."); return; }
    const allowed = /^(image\/(png|jpe?g|webp)|text\/plain|text\/csv|application\/json|application\/pdf|application\/msword|application\/vnd\.openxmlformats-officedocument\.(wordprocessingml\.document|spreadsheetml\.sheet)|application\/vnd\.ms-excel)$/i;
    const extension = file.name.toLowerCase().split(".").pop() || "";
    if (!allowed.test(file.type) && !["md", "txt", "csv", "json", "pdf", "doc", "docx", "xls", "xlsx"].includes(extension)) { setFileError("این فرمت فایل مجاز نیست."); return; }
    setSelectedFile(file);
    if (["md", "txt", "csv", "json"].includes(extension) || file.type.startsWith("text/")) {
      const reader = new FileReader();
      reader.onload = () => setInput((value) => `${value}${value ? "\n\n" : ""}محتوای فایل ${file.name}:\n\`\`\`\n${String(reader.result || "").slice(0, 12000)}\n\`\`\``);
      reader.readAsText(file);
    } else {
      setInput((value) => `${value}${value ? "\n\n" : ""}فایل پیوست‌شده: ${file.name} (حجم ${(file.size / 1024 / 1024).toFixed(2)} مگابایت)`);
    }
  };

  const send = async (retryText?: string, retryRequestKey?: string) => {
    const text = (retryText ?? input).trim();
    // The same key must be reused on retry: the original request may have
    // succeeded even if a reverse proxy lost its HTTP response.
    const requestKey = retryRequestKey || idempotencyKey();
    if (!text || sending || !enabled || statusLoading) return;

    setSending(true);
    setError("");
    setInput("");
    setRetryState(null);
    let threadId: string | null = activeId;
    let pendingMessageId = "";

    try {
      if (!threadId) {
        const created = await apiPost<BackendChat>("/ai/chat", { title: text.slice(0, 50), workspace });
        threadId = created.id;
        const userMessage: AiMessage = { id: `pending-user-${Date.now()}`, from: "user", text, createdAt: new Date().toISOString() };
        pendingMessageId = userMessage.id;
        setThreads((list) => [
          { id: created.id, title: created.title || text.slice(0, 50), model: created.model, workspace, messages: [userMessage], loaded: true },
          ...list,
        ]);
        setActiveId(created.id);
      } else {
        const userMessage: AiMessage = { id: `pending-user-${Date.now()}`, from: "user", text, createdAt: new Date().toISOString() };
        pendingMessageId = userMessage.id;
        setThreads((list) =>
          list.map((thread) =>
            thread.id === threadId ? { ...thread, messages: [...thread.messages, userMessage], loaded: true } : thread,
          ),
        );
      }

      if (selectedFile && threadId) {
        const form = new FormData();
        form.append("file", selectedFile);
        await apiRequest(`/ai/chat/${threadId}/attachments`, { method: "POST", body: form });
        setSelectedFile(null);
      }

      scrollOnRender.current = true;
      const response = await apiPost<SendResponse>(`/ai/chat/${threadId}/message`, {
        content: text,
        idempotencyKey: requestKey,
      });

      setThreads((list) =>
        list.map((thread) =>
          thread.id === threadId
            ? {
                ...thread,
                title: thread.title === "چت جدید" ? text.slice(0, 50) : thread.title,
                messages: [
                  ...thread.messages,
                  ...mapMessages([response.message, ...(response.additionalMessages || [])]),
                ],
              }
            : thread,
        ),
      );
      scrollOnRender.current = true;
    } catch (reason) {
      const message = reason instanceof Error ? reason.message : "ارسال پیام ناموفق بود.";
      const insufficientAiCredit =
        (reason instanceof AppError && reason.code === "AI_WALLET_INSUFFICIENT") ||
        /موجودی کیف پول هوش مصنوعی.*کافی نیست/.test(message);
      const userMessage = insufficientAiCredit
        ? "موجودی کیف پول هوش مصنوعی برای این درخواست کافی نیست."
        : message;
      if (threadId && pendingMessageId) {
        // Display the actual server error beside the failed message; do not
        // offer a retry for insufficient credit, which cannot succeed yet.
        setError("");
        setRetryState({
          text,
          threadId,
          messageId: pendingMessageId,
          requestKey,
          errorMessage: userMessage,
          canRetry: !insufficientAiCredit,
        });
      } else {
        // Chat creation itself failed: keep the unsent text in the composer.
        setError(userMessage);
        setInput(text);
      }
      if (!insufficientAiCredit && /rate.?limit|تعداد درخواست|429/i.test(message)) {
        setRetryBlocked(true);
        window.setTimeout(() => setRetryBlocked(false), 30_000);
      }
    } finally {
      setSending(false);
    }
  };

  const retryFailedMessage = async () => {
    if (!retryState || !retryState.canRetry || retryBusy || retryBlocked) return;
    const failed = retryState;
    setRetryBusy(true);
    setError("");
    setThreads((items) => items.map((thread) => thread.id === failed.threadId
      ? { ...thread, messages: thread.messages.filter((message) => message.id !== failed.messageId) }
      : thread));
    try {
      await send(failed.text, failed.requestKey);
    } finally {
      setRetryBusy(false);
    }
  };

  const createWorkspace = () => {
    const normalized = workspaceName.replace(/\s+/g, " ").trim();
    if (!normalized) return;
    setWorkspaces((current) => {
      const next = current.includes(normalized) ? current : [...current, normalized];
       const preferences = readWorkspacePreferences();
       saveWorkspacePreferences({
         custom: next.filter((item) => !WORKSPACES.includes(item)),
         hidden: preferences.hidden.filter((item) => item !== normalized),
       });
      return next;
    });
    setWorkspace(normalized);
    setPanel("chat");
    setWorkspaceName("");
    setWorkspaceDialogOpen(false);
  };

  const onInputKey = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== "Enter" || event.shiftKey) return;
    event.preventDefault();
    void send();
  };

  return (
    <>
      <Breadcrumb title="گفتگوی هوش مصنوعی" />
      <main className="p-4 lg:p-6 max-w-full mx-auto w-full flex flex-col flex-1 min-h-0 h-[calc(100svh-86px)] overflow-hidden">
        <Modal open={workspaceDialogOpen} onClose={() => { setWorkspaceDialogOpen(false); setWorkspaceName(""); }} labelledBy="new-workspace-title" dialogClassName="!max-w-sm p-5" >
            <div dir="rtl">
              <h2 id="new-workspace-title" className="text-[14px] font-bold">فضای کاری جدید</h2>
              <p className="mt-1 text-[11px] leading-5 u-color-text-secondary">نام فضای کاری را وارد کنید.</p>
              <form className="mt-4" onSubmit={(event) => { event.preventDefault(); createWorkspace(); }}>
                <label htmlFor="new-workspace-name" className="mb-1.5 block text-[11px] font-semibold">نام فضا</label>
                <input id="new-workspace-name" autoFocus value={workspaceName} onChange={(event) => setWorkspaceName(event.target.value)} maxLength={60} className="field-control w-full" placeholder="مثلاً پیگیری مشتریان ویژه" />
                <div className="mt-4 flex justify-end gap-2">
                  <button type="button" className="btn btn-outline !text-[11px]" onClick={() => { setWorkspaceDialogOpen(false); setWorkspaceName(""); }}>انصراف</button>
                  <button type="submit" className="btn btn-primary !text-[11px]" disabled={!workspaceName.trim()}>ایجاد فضا</button>
                </div>
              </form>
            </div>
        </Modal>
        <Modal open={!!renameTarget} onClose={() => !renameBusy && setRenameTarget(null)} labelledBy="rename-dialog-title" dialogClassName="!max-w-sm p-5">
          <div dir="rtl">
            <h2 id="rename-dialog-title" className="text-[14px] font-bold">تغییر نام {renameTarget?.kind === "chat" ? "گفتگو" : "فضای کاری"}</h2>
            <input autoFocus value={renameValue} onChange={(event) => setRenameValue(event.target.value)} maxLength={255} className="field-control mt-4 w-full" />
            <div className="mt-4 flex justify-end gap-2"><button type="button" className="btn btn-outline !text-[11px]" onClick={() => setRenameTarget(null)} disabled={renameBusy}>انصراف</button><button type="button" className="btn btn-primary !text-[11px]" onClick={() => void submitRename()} disabled={!renameValue.trim() || renameBusy}>{renameBusy ? "در حال ذخیره…" : "ذخیره"}</button></div>
          </div>
        </Modal>
        <ConfirmDeleteModal request={deleteRequest} onClose={() => setDeleteRequest(null)} />
        <Toast message={toast.message} />
        {!statusLoading && !enabled ? <p className="surface-card p-3 mb-4 text-[12px] u-color-text-secondary">هوش مصنوعی غیرفعال است. گفتگوی زیر دادهٔ نمایشی است؛ فعال‌سازی از تنظیمات پنل ادمین انجام می‌شود.</p> : null}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch flex-1 min-h-0">
          <div className="xl:col-span-3 h-full min-h-0">
            <div className="surface-card !p-3 flex flex-col h-full min-h-0">
              <button type="button" className="w-full btn btn-outline !text-[12.5px] !justify-center mb-3 shrink-0" id="aiChatNewChatBtn" onClick={showWelcome}>
                <i className="icon-plus text-[13px]" />
                گفتگوی جدید · {workspace}
              </button>
              <div className="flex-1 min-h-0 pe-1" data-simplebar="">
                <nav className="space-y-0.5" aria-label="دسترسی‌های سریع">
                  {QUICK_ACTIONS.map((action, index) => {
                    const actionPanel: ChatPanel = index === 0 ? "chat" : "search";
                    return <button key={action.label} type="button" onClick={() => { setPanel(actionPanel); if (actionPanel === "chat") showWelcome(); }} className={`flex w-full items-center gap-2.5 px-3 py-2 rounded-lg text-[12.5px] text-right ${panel === actionPanel ? "font-semibold u-background-surface-sunken" : "u-color-text-secondary"}`}>
                      <i className={`${action.icon} text-[14px]`} />{action.label}
                    </button>;
                  })}
                </nav>
                {panel === "search" ? (
                  <div className="mt-3 rounded-xl border p-2.5 u-border-color-border-subtle u-background-surface-sunken">
                    <label htmlFor="ai-chat-search" className="mb-1.5 block text-[10.5px] font-semibold">جستجوی گفتگوها</label>
                    <input id="ai-chat-search" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="عنوان گفتگو…" className="field-control w-full !py-2 text-[11px]" autoFocus />
                  </div>
                ) : null}
                <p className="px-3 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">فضاهای کاری</p>
                <nav className="space-y-0.5" aria-label="فضاهای کاری">
                  <button type="button" onClick={() => setWorkspaceDialogOpen(true)} className="flex w-full items-center gap-2.5 px-3 py-2 rounded-lg text-right text-[12.5px] u-color-color-primary-600"><i className="icon-square-plus text-[14px]" />فضای کاری جدید</button>
                  {workspaces.map((item) => <div key={item} className={`group flex items-center gap-1 rounded-lg ${workspace === item ? "u-background-surface-sunken" : ""}`}>
                    <button type="button" onClick={() => { setWorkspace(item); setPanel("chat"); }} className={`flex min-w-0 flex-1 items-center gap-2.5 px-3 py-2 text-right text-[12.5px] ${workspace === item ? "u-color-color-primary-600 font-semibold" : "u-color-text-secondary"}`}><i className="icon-folder text-[14px]" /><span className="truncate">{item}</span></button>
                    <button type="button" className="header-icon-btn !size-7 opacity-0 group-hover:opacity-100 focus-within:opacity-100" title="گفتگوی جدید در این فضا" aria-label={`گفتگوی جدید در ${item}`} onClick={() => { setWorkspace(item); showWelcome(); }}><i className="icon-plus text-[12px]" /></button>
                    <button type="button" className="header-icon-btn !size-7 opacity-0 group-hover:opacity-100 focus-within:opacity-100" title="تغییر نام فضا" aria-label={`تغییر نام ${item}`} onClick={() => renameWorkspace(item)}><i className="icon-edit-2 text-[12px]" /></button>
                    <button type="button" className="header-icon-btn !size-7 opacity-0 group-hover:opacity-100 focus-within:opacity-100" title="حذف فضا" aria-label={`حذف ${item}`} onClick={() => removeWorkspace(item)}><i className="icon-trash-2 text-[12px]" /></button>
                  </div>)}
                </nav>
                <p className="px-3 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">گفتگوهای اخیر</p>
                <button type="button" onClick={() => setArchiveOpen((value) => !value)} className={`mb-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-right text-[12px] ${archiveOpen ? "u-background-surface-sunken u-color-color-primary-600" : "u-color-text-secondary"}`}><i className="icon-archive text-[13px]" />{archiveOpen ? "گفتگوهای فعال" : `آرشیو گفتگوها (${archivedThreads.length})`}</button>
                <nav className="space-y-0.5" id="aiChatRecentList" aria-label="گفتگوهای اخیر">
                  {displayLoading ? <span className="block px-3 py-2 text-[11px] u-color-text-tertiary">در حال دریافت…</span> : null}
                  {!displayLoading && visibleThreads.length === 0 ? <span className="block px-3 py-2 text-[11px] u-color-text-tertiary">گفتگویی ثبت نشده است.</span> : null}
                  {(archiveOpen ? archivedThreads : visibleThreads).map((thread) => (
                    <div key={thread.id} className="group flex items-center gap-1 rounded-lg" style={thread.id === activeId ? { background: "var(--surface-sunken)" } : undefined}>
                      <button type="button" className="ai-chat-thread-link flex min-w-0 flex-1 items-center gap-2.5 px-3 py-2 text-[12.5px] truncate text-right u-color-text-secondary" aria-current={thread.id === activeId || undefined} onClick={() => void openThread(thread.id)}>
                        <i className="icon-message-square text-[13px] shrink-0" /><span className="truncate">{thread.title}</span>
                      </button>
                      {!demoMode ? <div className="flex shrink-0 pe-1 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
                        <button type="button" className="header-icon-btn !size-7" aria-label={`تغییر نام ${thread.title}`} title="تغییر نام" onClick={() => void chatAction("rename", thread)}><i className="icon-edit-2 text-[12px]" /></button>
                        {thread.archived ? <button type="button" className="header-icon-btn !size-7" aria-label={`بازگردانی ${thread.title}`} title="بازگردانی" onClick={() => void unarchive(thread)}><i className="icon-rotate-ccw text-[12px]" /></button> : <button type="button" className="header-icon-btn !size-7" aria-label={`بایگانی ${thread.title}`} title="بایگانی" onClick={() => void chatAction("archive", thread)}><i className="icon-archive text-[12px]" /></button>}
                        <button type="button" className="header-icon-btn !size-7" aria-label={`حذف ${thread.title}`} title="حذف" onClick={() => void chatAction("delete", thread)}><i className="icon-trash-2 text-[12px]" /></button>
                      </div> : null}
                    </div>
                  ))}
                </nav>
              </div>
            </div>
          </div>

          <div className="xl:col-span-9 h-full min-h-0">
            <div className="surface-card flex flex-col h-full min-h-0 overflow-hidden">
              <div id="aiChatWelcome" className={`${activeThread ? "hidden " : ""}flex-1 flex flex-col items-center justify-center px-4 py-10 text-center overflow-y-auto`}>
                <span className="grid place-items-center size-11 rounded-full mb-4 u-background-color-neutral-900"><i className="icon-sparkles text-[18px] u-color-fff" /></span>
                <h1 className="font-display font-bold text-[24px]">چطور می‌تونم کمکتون کنم <span aria-hidden="true">👋</span>؟</h1>
                {error ? <p className="mt-3 text-[11.5px] u-color-color-danger-600">{error}</p> : null}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-7 max-w-3xl w-full">
                  {SUGGESTIONS.map((suggestion) => (
                    <button key={suggestion.prompt} type="button" className="ai-suggestion-card surface-card is-interactive p-4 text-center" onClick={() => applySuggestion(suggestion.prompt)}>
                      <span className="grid place-items-center size-9 rounded-full mx-auto u-background-surface-sunken"><i className={`${suggestion.icon} text-[15px] u-color-text-secondary`} /></span>
                      <span className="block text-[12px] mt-2.5 u-color-text-tertiary">{suggestion.prompt}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div id="aiChatThread" className={`${activeThread ? "" : "hidden "}flex-1 flex flex-col overflow-hidden`}>
                <div className="flex items-center gap-2.5 px-4 py-3 border-b shrink-0 u-border-color-border-subtle">
                  <span className="grid place-items-center size-8 rounded-full shrink-0 u-background-color-neutral-900"><i className="icon-sparkles text-[13px] u-color-fff" /></span>
                  <div className="min-w-0 flex-1"><h2 id="aiChatThreadTitle" className="text-[13.5px] font-semibold truncate mb-0">{activeThread?.title ?? "گفتگو"}</h2><p className="mt-0.5 text-[10px] u-color-text-tertiary">{workspace}</p></div>
                </div>
                <div className="ai-chat-scroll-region flex-1 min-h-0 h-0 overflow-y-auto overscroll-contain px-4 py-5 space-y-5" data-simplebar="" ref={threadRef}>
                  {error ? <p className="text-center text-[11.5px] u-color-color-danger-600">{error}</p> : null}
                  {activeThread?.messages.map((message) =>
                    message.from === "user" ? (
                      <div key={message.id} className="flex items-start justify-end gap-2.5">
                        <div className="min-w-0 max-w-[75%]">
                          <div className="p-3 rounded-xl text-[12.5px] text-white u-background-color-primary-600">{message.text}</div>
                          <MessageMeta message={message} assistant={false} onCopy={copyMessage} onExport={exportMessage} usdToTomanRate={usdToTomanRate} />
                        </div>
                      </div>
                    ) : (
                      <div key={message.id} className="flex min-w-0 items-start gap-2.5">
                        <span className="grid place-items-center size-7 rounded-full shrink-0 u-background-color-neutral-900"><i className="icon-sparkles text-[12px] u-color-fff" /></span>
                        <div className="min-w-0 max-w-[75%]">
                          <div className="overflow-hidden p-3 rounded-xl text-[12.5px] u-background-surface-sunken"><MarkdownMessage content={normalizeLegacyAiReply(message.text)} /></div>
                          {message.pendingActionType && activeThread && !activeThread.id.startsWith('demo') ? (
                            <button
                              type="button"
                              className="btn btn-primary btn-sm mt-2 !text-[11.5px]"
                              onClick={() => void startChatAction(activeThread.id, message.id)}
                              disabled={Boolean(preparingChatAction) || sending}
                            >
                              <i className="icon-list-checks text-[12px]" aria-hidden="true" />
                              {preparingChatAction === message.id ? 'در حال آماده‌سازی…' : chatActionLabels[message.pendingActionType]}
                            </button>
                          ) : null}
                          <MessageMeta message={message} assistant onCopy={copyMessage} onExport={exportMessage} usdToTomanRate={usdToTomanRate} />
                        </div>
                      </div>
                    ),
                  )}
                  {retryState ? (
                    <div className="flex items-center justify-between gap-3 rounded-lg bg-[var(--surface-sunken)] px-3 py-2 text-[10.5px] text-[var(--text-secondary)]" role="alert">
                      <span className="min-w-0">{retryState.errorMessage}</span>
                      {retryState.canRetry ? (
                        <button type="button" className="btn btn-outline btn-sm shrink-0 !px-2 !py-1 !text-[10px]" onClick={() => void retryFailedMessage()} disabled={retryBusy || retryBlocked}>
                          {retryBusy ? "در حال تلاش…" : retryBlocked ? "کمی بعد تلاش کنید" : "تلاش دوباره"}
                        </button>
                      ) : null}
                    </div>
                  ) : null}
                  {sending ? <div className="flex items-start gap-2.5"><span className="grid place-items-center size-7 rounded-full shrink-0 u-background-color-neutral-900"><i className="icon-sparkles text-[12px] u-color-fff" /></span><div className="max-w-[75%] p-3 rounded-xl text-[12.5px] u-background-surface-sunken">در حال دریافت پاسخ…</div></div> : null}
                </div>
              </div>

              <div className="p-4 border-t shrink-0 u-border-color-border-subtle">
                <div className="max-w-3xl mx-auto">
                  <textarea id="aiChatInput" ref={inputRef} rows={3} placeholder="پیام خود را بنویسید" aria-label="پیام" className="w-full p-3 rounded-xl text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle" value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={onInputKey} disabled={sending || !enabled || statusLoading} />
                  <div className="flex items-center justify-between mt-2.5">
                    <div className="flex items-center gap-1.5">
                      <input ref={fileRef} type="file" accept={AI_FILE_ACCEPT} className="hidden" onChange={(event) => { attachFile(event.target.files?.[0]); event.currentTarget.value = ""; }} />
                      <button type="button" className="header-icon-btn !size-8" aria-label="پیوست فایل" title="پیوست فایل (حداکثر ۵ مگابایت)" onClick={() => fileRef.current?.click()} disabled={sending || !enabled || statusLoading}><i className="icon-paperclip text-[14px]" /></button>
                    </div>
                    <button type="button" className="btn btn-primary !text-[12.5px]" id="aiChatSendBtn" onClick={() => void send()} disabled={sending || !input.trim() || !enabled || statusLoading}><i className="icon-send text-[13px]" />{sending ? "در حال ارسال" : "ارسال"}</button>
                  </div>
                  {fileError ? <p role="alert" className="mt-2 text-[11px] u-color-color-danger-600">{fileError}</p> : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Modal
        open={Boolean(pendingCustomerChoice)}
        onClose={() => { if (!preparingChatAction) { setPendingCustomerChoice(null); setPrepareActionError(''); } }}
        labelledBy="ai-chat-customer-select-title"
        dialogClassName="!max-w-[440px] p-5"
      >
        <h2 id="ai-chat-customer-select-title" className="font-display text-[17px] font-semibold">انتخاب مشتری برای ثبت</h2>
        <p className="my-3 text-[12px] u-color-text-secondary">{pendingCustomerChoice?.message}</p>
        <AsyncEntitySelect
          entity="customer"
          value={selectedActionCustomerId}
          onChange={(value) => setSelectedActionCustomerId(value)}
          placeholder="جست‌وجو و انتخاب مشتری ثبت‌شده"
          isDisabled={Boolean(preparingChatAction)}
        />
        {prepareActionError && <p className="mt-2 text-[11px] u-color-color-danger-600" role="alert">{prepareActionError}</p>}
        <div className="mt-5 flex gap-2">
          <button type="button" className="btn btn-primary flex-1" disabled={!selectedActionCustomerId || Boolean(preparingChatAction)}
            onClick={() => pendingCustomerChoice && selectedActionCustomerId && void startChatAction(pendingCustomerChoice.threadId, pendingCustomerChoice.messageId, selectedActionCustomerId)}>
            {preparingChatAction ? 'در حال بررسی…' : 'ادامه و بازکردن فرم'}
          </button>
          <button type="button" className="btn btn-outline flex-1" disabled={Boolean(preparingChatAction)}
            onClick={() => { setPendingCustomerChoice(null); setPrepareActionError(''); }}>انصراف</button>
        </div>
      </Modal>
    </>
  );
};

export default AiChat;
