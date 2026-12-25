// app/(app)/support/tickets/page.tsx
"use client";

import Button from "@/components/ui/Button";
import { useState, useMemo, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Plus,
  Send,
  UserCircle2,
  ListFilter,
  Clock,
  AlertTriangle,
  Timer,
  Zap,
  CheckCircle2,
  XCircle,
  Loader2,
  ExternalLink,
  Shield,
  User,
  Building2,
  Paperclip,
  X,
  AlertCircle,
} from "lucide-react";
import CustomDropdown, { DropdownOption } from "@/components/ui/CustomDropdown";
import { supportApi, SUPPORT_DEPARTMENTS } from "@/lib/api-client";
import { toast } from "@/components/ui/Toast";

interface Attachment {
  name: string;
  url: string;
}

interface TicketReply {
  id: number;
  ticket_id: number;
  sender_type: "admin" | "user";
  sender_name: string;
  body: string;
  attachments?: Attachment[];
  attachment_urls?: Attachment[];
  created_at: string;
}

const toFa = (n: number) => n.toLocaleString("fa-IR");

// استخراج پیوست‌ها از پاسخ (بکند ممکن است attachment_urls یا attachments بدهد)
const replyAttachments = (r: TicketReply): Attachment[] =>
  r.attachment_urls ?? r.attachments ?? [];

interface Ticket {
  id: number;
  title: string;
  customerName: string;
  customerEmail: string;
  customerId?: number;
  tag: string;
  department: string;
  status: string;
  priority: string;
  channel: string;
  openedAt: string;
  shortDate: string;
  snippet: string;
  body: string;
  assignedTo: string;
  attachments?: Attachment[];
}

const priorityOptions: DropdownOption[] = [
  { value: "همه", label: "اولویت: همه", icon: ListFilter },
  { value: "فوری", label: "فوری", icon: Zap },
  { value: "زیاد", label: "زیاد", icon: AlertCircle },
  { value: "متوسط", label: "متوسط", icon: AlertTriangle },
  { value: "کم", label: "کم", icon: CheckCircle2 },
];

const departmentOptions: DropdownOption[] = [
  { value: "همه", label: "دپارتمان: همه", icon: ListFilter },
  ...SUPPORT_DEPARTMENTS.map((d) => ({ value: d, label: d, icon: Building2 })),
];

const statusOptions: DropdownOption[] = [
  { value: "همه", label: "وضعیت: همه", icon: ListFilter },
  { value: "باز", label: "باز", icon: CheckCircle2 },
  { value: "بسته", label: "بسته", icon: XCircle },
  { value: "در حال بررسی", label: "در حال بررسی", icon: Clock },
];

const sortOptions: DropdownOption[] = [
  { value: "جدیدترین", label: "جدیدترین", icon: Clock },
  { value: "قدیمی‌ترین", label: "قدیمی‌ترین", icon: Timer },
  { value: "اولویت بالا", label: "اولویت بالا", icon: AlertCircle },
];

function AttachmentList({ items }: { items: Attachment[] }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {items.map((a, i) => (
        <a
          key={i}
          href={a.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-2.5 py-1 text-[12px] text-gray-600 transition-colors hover:bg-gray-50 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-gray-300 dark:hover:bg-[#1e1e1e]/40"
        >
          <Paperclip size={12} />
          <span className="max-w-[160px] truncate">{a.name}</span>
        </a>
      ))}
    </div>
  );
}

const fmtDate = (iso?: string) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export default function SupportTicketsInboxPage() {
  const searchParams = useSearchParams();
  const ticketParam = searchParams.get("ticket");

  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("همه");
  const [priorityFilter, setPriorityFilter] = useState<string>("همه");
  const [departmentFilter, setDepartmentFilter] = useState<string>("همه");
  const [sortMode, setSortMode] = useState<string>("جدیدترین");
  const [reply, setReply] = useState("");
  const [replyFiles, setReplyFiles] = useState<File[]>([]);
  const [replying, setReplying] = useState(false);
  const [replies, setReplies] = useState<TicketReply[]>([]);
  const [repliesLoading, setRepliesLoading] = useState(false);

  // 🔥 Fetch tickets from API
  useEffect(() => {
    async function fetchTickets() {
      try {
        setLoading(true);
        const result = await supportApi.getAll({ sortDir: "desc" });
        if (result.success && result.data) {
          const mapped: Ticket[] = (result.data as any[]).map((t: any) => ({
            id: t.id,
            title: t.title || "بدون عنوان",
            customerName: t.customer_name || t.customerName || "ناشناس",
            customerEmail: t.customer_email || t.customerEmail || "",
            customerId: t.customer_id || t.customerId || null,
            tag: t.tag || "عمومی",
            department: t.department || "عمومی",
            status: t.status || "باز",
            priority: t.priority || "کم",
            channel: t.channel || "تیکت",
            openedAt: t.opened_at || t.openedAt || "",
            shortDate:
              t.short_date || t.shortDate || fmtDate(t.opened_at || t.openedAt),
            snippet: t.snippet || "",
            body: t.body || "",
            assignedTo: t.assigned_to || t.assignedTo || "",
            attachments: t.attachments || [],
          }));
          setTickets(mapped);

          // 🔥 اگه ticket تو query param باشه، انتخابش کن
          if (ticketParam) {
            const found = mapped.find((t) => t.id === Number(ticketParam));
            if (found) setSelectedId(found.id);
            else if (mapped.length > 0) setSelectedId(mapped[0].id);
          } else if (mapped.length > 0) {
            setSelectedId(mapped[0].id);
          }
        }
      } catch {
        /* ignore */
      } finally {
        setLoading(false);
      }
    }
    fetchTickets();
  }, [ticketParam]);

  const selected = tickets.find((t) => t.id === selectedId) || tickets[0];

  const filtered = useMemo(() => {
    let result = tickets.filter((t) => {
      const byStatus =
        statusFilter === "همه" ? true : t.status === statusFilter;
      const byPriority =
        priorityFilter === "همه" ? true : t.priority === priorityFilter;
      const byDepartment =
        departmentFilter === "همه" ? true : t.department === departmentFilter;
      return byStatus && byPriority && byDepartment;
    });

    if (sortMode === "جدیدترین")
      result.sort(
        (a, b) =>
          new Date(b.openedAt).getTime() - new Date(a.openedAt).getTime(),
      );
    else if (sortMode === "قدیمی‌ترین")
      result.sort(
        (a, b) =>
          new Date(a.openedAt).getTime() - new Date(b.openedAt).getTime(),
      );
    else if (sortMode === "اولویت بالا") {
      const pMap: Record<string, number> = { فوری: 4, زیاد: 3, متوسط: 2, کم: 1 };
      result.sort((a, b) => (pMap[b.priority] ?? 0) - (pMap[a.priority] ?? 0));
    }

    return result;
  }, [tickets, statusFilter, priorityFilter, departmentFilter, sortMode]);

  // بارگذاری پاسخ‌های تیکت
  const loadReplies = useCallback(async (ticketId: number) => {
    try {
      setRepliesLoading(true);
      const res = await supportApi.getReplies(ticketId);
      if (res.success) setReplies(res.data);
    } catch {
      setReplies([]);
    } finally {
      setRepliesLoading(false);
    }
  }, []);

  useEffect(() => {
    if (selectedId) loadReplies(selectedId);
  }, [selectedId, loadReplies]);

  // 🔥 بستن تیکت
  const handleCloseTicket = async () => {
    if (!selectedId) return;
    try {
      await supportApi.update(selectedId, { status: "بسته" });
      toast.success("تیکت بسته شد");
      // آپدیت لیست
      setTickets((prev) =>
        prev.map((t) => (t.id === selectedId ? { ...t, status: "بسته" } : t)),
      );
    } catch (err: any) {
      toast.error("خطا", err.message);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setReplyFiles((prev) => [...prev, ...Array.from(e.target.files!)]);
    }
    e.target.value = "";
  };

  const removeReplyFile = (index: number) => {
    setReplyFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const sendReply = async () => {
    if (!selectedId) return;
    if (!reply.trim()) {
      toast.error(
        "متن پاسخ الزامی است",
        "لطفاً متن پاسخ را وارد کنید؛ فقط ارسال فایل کافی نیست.",
      );
      return;
    }
    try {
      setReplying(true);
      const res = await supportApi.sendReply(
        selectedId,
        reply.trim(),
        "پشتیبانی",
        replyFiles,
      );
      if (res.success) {
        setReplies((prev) => [...prev, res.data]);
        setReply("");
        setReplyFiles([]);
        toast.success("پاسخ ارسال شد");
        // وضعیت تیکت را در لیست به‌روز کن
        setTickets((prev) =>
          prev.map((t) =>
            t.id === selectedId ? { ...t, status: "در حال بررسی" } : t
          )
        );
      }
    } catch (err: any) {
      toast.error("خطا در ارسال پاسخ", err.message);
    } finally {
      setReplying(false);
    }
  };

  if (loading) {
    return (
      <main className="p-4 sm:p-6">
        <div className="flex h-96 items-center justify-center">
          <Loader2 className="h-12 w-12 animate-spin text-[#3b82f6]" />
        </div>
      </main>
    );
  }

  return (
    <main dir="rtl" className="p-4 text-[14px] sm:p-6">
      <section className="overflow-visible rounded-2xl border border-gray-200 bg-white text-gray-800 shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616] dark:text-gray-100">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-4 dark:border-[#1e1e1e]/50">
          <h1 className="text-lg font-bold text-gray-900 dark:text-white">
            اینباکس پشتیبانی
          </h1>
          <Link
            href="/support/new"
            className="inline-flex items-center gap-2 rounded-xl bg-[#3b82f6] px-4 py-2 text-sm font-bold text-white shadow-lg shadow-[#3b82f6]/25 transition-all hover:bg-[#2563eb] hover:shadow-[#3b82f6]/40 active:scale-[0.98]"
          >
            <Plus size={18} />
            <span>ایجاد تیکت</span>
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-3 text-[14px] dark:border-[#1e1e1e]/50">
          <div className="flex flex-wrap items-center gap-3">
            <div className="w-44">
              <CustomDropdown
                options={departmentOptions}
                value={departmentFilter}
                onChange={setDepartmentFilter}
                placeholder="دپارتمان"
              />
            </div>
            <div className="w-40">
              <CustomDropdown
                options={priorityOptions}
                value={priorityFilter}
                onChange={setPriorityFilter}
                placeholder="اولویت"
              />
            </div>
            <div className="w-40">
              <CustomDropdown
                options={statusOptions}
                value={statusFilter}
                onChange={setStatusFilter}
                placeholder="وضعیت"
              />
            </div>
          </div>
          <div className="w-44">
            <CustomDropdown
              options={sortOptions}
              value={sortMode}
              onChange={setSortMode}
              placeholder="مرتب‌سازی"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 px-5 py-4 lg:grid-cols-[minmax(0,1fr)_minmax(280px,2fr)]">
          {/* Ticket List */}
          <aside className="flex h-[600px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
            <header className="border-b border-gray-200 bg-gray-50 px-4 py-3 text-[13px] font-medium text-gray-600 dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30 dark:text-gray-300">
              لیست تیکت‌ها ({toFa(filtered.length)})
            </header>
            <div className="min-h-0 flex-1 overflow-y-auto">
              {filtered.map((t) => {
                const active = t.id === selected?.id;
                return (
                  <Button key={t.id} type="button" onClick={() => setSelectedId(t.id)} className={`flex w-full flex-col items-stretch border-b border-gray-100 px-4 py-3 text-right text-[13px] transition-all last:border-b-0 dark:border-[#1e1e1e]/50 ${ active ? "bg-[#3b82f6]/5 border-l-4 border-l-[#3b82f6] dark:bg-[#3b82f6]/10" : "border-l-4 border-l-transparent hover:bg-gray-50 dark:hover:bg-[#1e1e1e]/30" }`} variant="secondary" hideIcon>
                    <div className="flex items-center justify-between gap-2 text-[11px] text-gray-500">
                      <span>{t.shortDate}</span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-gray-400">
                        <Building2 size={12} />
                        {t.department || "عمومی"}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <span
                        className={`truncate text-[14px] font-semibold ${active ? "text-[#3b82f6]" : "text-gray-800 dark:text-gray-100"}`}
                      >
                        {t.title}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] ${
                          t.status === "باز"
                            ? "bg-[#10b981]/10 text-[#10b981]"
                            : t.status === "در حال بررسی"
                              ? "bg-[#f59e0b]/10 text-[#f59e0b]"
                              : "bg-gray-100 text-gray-600 dark:bg-[#1e1e1e] dark:text-gray-400"
                        }`}
                      >
                        {t.status}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-[12px] leading-5 text-gray-500 dark:text-gray-400">
                      {t.snippet}
                    </p>
                  </Button>
                );
              })}
              {filtered.length === 0 && (
                <div className="px-4 py-6 text-center text-[13px] text-gray-500 dark:text-gray-400">
                  تیکتی یافت نشد.
                </div>
              )}
            </div>
          </aside>

          {/* Ticket Detail */}
          <div className="flex h-[600px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
            {selected ? (
              <>
                <div className="flex items-start justify-between border-b border-gray-200 bg-gray-50/50 px-5 py-4 text-[14px] dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-medium text-blue-600 dark:border-blue-900/30 dark:bg-blue-900/20 dark:text-blue-400">
                        <Building2 size={11} />
                        {selected.department || "عمومی"}
                      </span>
                      <span className="rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-[11px] font-medium text-rose-600 dark:border-rose-900/30 dark:bg-rose-900/20 dark:text-rose-400">
                        {selected.tag}
                      </span>
                      <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                        {selected.title}
                      </h2>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                      <span className="inline-flex items-center gap-1.5">
                        <UserCircle2 size={16} />
                        {selected.customerId ? (
                          <Link
                            href={`/customers/${selected.customerId}`}
                            target="_blank"
                            className="font-medium text-[#3b82f6] hover:underline inline-flex items-center gap-1"
                          >
                            {selected.customerName} <ExternalLink size={12} />
                          </Link>
                        ) : (
                          <span className="font-medium text-gray-900 dark:text-gray-200">
                            {selected.customerName}
                          </span>
                        )}
                      </span>
                      <span className="text-gray-300 dark:text-gray-600">
                        •
                      </span>
                      <span className="text-[12px]">
                        {selected.customerEmail}
                      </span>
                      <span className="text-gray-300 dark:text-gray-600">
                        •
                      </span>
                      <span className="text-[12px]">
                        {fmtDate(selected.openedAt)}
                      </span>
                    </div>
                  </div>
                  <div
                    className={`rounded-xl px-3 py-1 text-[12px] font-medium ${
                      selected.status === "باز"
                        ? "bg-[#10b981]/10 text-[#10b981]"
                        : selected.status === "در حال بررسی"
                          ? "bg-[#f59e0b]/10 text-[#f59e0b]"
                          : "bg-gray-100 text-gray-600 dark:bg-[#1e1e1e] dark:text-gray-400"
                    }`}
                  >
                    {selected.status}
                  </div>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto px-6 py-4 text-[15px] leading-relaxed text-gray-700 dark:text-gray-200">
                  {/* متن اصلی تیکت */}
                  <div className="mb-4 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
                    <p className="mb-2 text-[12px] font-medium text-gray-500 dark:text-gray-400">پیام اولیه</p>
                    <p className="whitespace-pre-wrap break-words text-[14px]">{selected.body}</p>
                    <AttachmentList items={selected.attachments ?? []} />
                  </div>

                  {/* پاسخ‌ها */}
                  {repliesLoading ? (
                    <div className="flex justify-center py-4">
                      <Loader2 className="h-5 w-5 animate-spin text-gray-400" />
                    </div>
                  ) : (
                    replies.map((r) => (
                      <div
                        key={r.id}
                        className={`mb-3 rounded-xl p-4 text-[14px] leading-relaxed ${
                          r.sender_type === "admin"
                            ? "border border-[#3b82f6]/20 bg-[#3b82f6]/5 dark:bg-[#3b82f6]/10"
                            : "border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/20"
                        }`}
                      >
                        <div className="mb-1 flex items-center justify-between text-[12px] text-gray-500 dark:text-gray-400">
                          <span className={`inline-flex items-center gap-1.5 font-medium ${r.sender_type === "admin" ? "text-[#3b82f6]" : "text-gray-700 dark:text-gray-300"}`}>
                            {r.sender_type === "admin" ? <Shield size={13} /> : <User size={13} />}
                            {r.sender_name}
                          </span>
                          <span>{fmtDate(r.created_at)}</span>
                        </div>
                        <p className="whitespace-pre-wrap break-words text-gray-800 dark:text-gray-100">{r.body}</p>
                        <AttachmentList items={replyAttachments(r)} />
                      </div>
                    ))
                  )}
                </div>

                <div className="border-t border-gray-200 bg-gray-50 px-5 py-4 dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/20">
                  <label className="block text-right text-sm font-medium text-gray-700 dark:text-gray-300">
                    پاسخ سریع به این تیکت
                    <textarea
                      value={reply}
                      onChange={(e) => setReply(e.target.value)}
                      className="mt-2 min-h-[100px] w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm leading-relaxed outline-none transition-all focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
                      placeholder="متن پاسخ را اینجا بنویس..."
                    />
                  </label>

                  {/* فایل‌های انتخاب‌شده برای پاسخ */}
                  {replyFiles.length > 0 && (
                    <ul className="mt-3 space-y-2">
                      {replyFiles.map((file, idx) => (
                        <li
                          key={idx}
                          className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a]"
                        >
                          <span className="truncate text-gray-700 dark:text-gray-200">{file.name}</span>
                          <Button type="button" onClick={() => removeReplyFile(idx)} aria-label="حذف فایل" variant="danger" size="icon" hideIcon className="p-1">
                            <X size={16} />
                          </Button>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-4 flex items-center justify-between gap-2">
                    {/* 🔥 دکمه بستن تیکت */}
                    {selected.status !== "بسته" && (
                      <Button type="button" onClick={handleCloseTicket} variant="success" hideIcon className="inline-flex items-center gap-2 border px-4 py-2">
                        <CheckCircle2 size={16} />
                        <span>بستن تیکت</span>
                      </Button>
                    )}
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-gray-300 dark:hover:bg-[#1e1e1e]/40">
                      <Paperclip size={16} />
                      <span>پیوست فایل</span>
                      <input
                        type="file"
                        multiple
                        onChange={handleFileChange}
                        className="hidden"
                        accept="image/*,.pdf,.doc,.docx"
                      />
                    </label>
                    <div className="flex-1" />
                    <Button type="button" onClick={sendReply} disabled={replying || !reply.trim()} variant="primary" size="lg" hideIcon className="inline-flex items-center gap-2 px-6 py-2">
                      {replying ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                      <span>ارسال پاسخ</span>
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex h-full items-center justify-center text-gray-500 dark:text-gray-400">
                تیکتی انتخاب نشده است
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
