// app/(app)/support/open/page.tsx
"use client";

import Button from "@/components/ui/Button";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Plus,
  Eye,
  XCircle,
  UserCircle2,
  Tag as TagIcon,
  MessageCircle,
  ArrowRight,
  Loader2,
  ExternalLink,
} from "lucide-react";
import { supportApi } from "@/lib/api-client";
import { toast } from "@/components/ui/Toast";
import Modal from "@/components/ui/Modal";

const toFa = (n: number) => n.toLocaleString("fa-IR");

const fmtDate = (iso?: string) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const priorityBadge = (p: string) => {
  switch (p) {
    case "کم":
      return "bg-[#10b981]/10 text-[#10b981]";
    case "متوسط":
      return "bg-[#3b82f6]/10 text-[#3b82f6]";
    case "زیاد":
      return "bg-[#f59e0b]/10 text-[#f59e0b]";
    default:
      return "bg-red-500/10 text-red-600 dark:text-red-400";
  }
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

interface Ticket {
  id: number;
  customerId: number;
  customerName: string;
  customerEmail: string;
  title: string;
  tag: string;
  priority: string;
  channel: string;
  shortDate: string;
  snippet: string;
  status: string;
  openedAt: string;
}

export default function OpenTicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [closeTarget, setCloseTarget] = useState<Ticket | null>(null);
  const [closingId, setClosingId] = useState<number | null>(null);

  useEffect(() => {
    async function fetchOpenTickets() {
      try {
        setLoading(true);
        const result = await supportApi.getAll({ status: "باز" });
        if (result.success && result.data) {
          setTickets(
            (result.data as any[]).map((t: any) => ({
              id: t.id,
              customerId: t.customer_id || t.customerId || 0,
              customerName: t.customer_name || t.customerName || "ناشناس",
              customerEmail: t.customer_email || t.customerEmail || "",
              title: t.title || "بدون عنوان",
              tag: t.tag || "عمومی",
              priority: t.priority || "کم",
              channel: t.channel || "تیکت",
              shortDate: t.short_date || t.shortDate || "",
              snippet: t.snippet || "",
              status: t.status || "باز",
              openedAt: t.opened_at || t.openedAt || "",
            })),
          );
        }
      } catch {
        /* ignore */
      } finally {
        setLoading(false);
      }
    }
    fetchOpenTickets();
  }, []);

  const handleCloseTicket = async () => {
    if (!closeTarget) return;
    setClosingId(closeTarget.id);
    try {
      await supportApi.update(closeTarget.id, { status: "بسته" });
      toast.success("تیکت بسته شد");
      setTickets((prev) => prev.filter((t) => t.id !== closeTarget.id));
      setCloseTarget(null);
    } catch (err: any) {
      toast.error("خطا", err.message || "مشکلی پیش آمد");
    } finally {
      setClosingId(null);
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
    <>
      <main dir="rtl" className="p-4 sm:p-6 text-[13px] sm:text-[14px]">
        <section className="rounded-xl border border-gray-200 bg-white text-gray-800 shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616] dark:text-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-3 dark:border-[#1e1e1e]/50">
            <div className="flex items-center gap-3">
              <Link
                href="/support/tickets"
                className="rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#3b82f6] dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-[#3b82f6]"
              >
                <ArrowRight size={18} />
              </Link>
              <h1 className="text-[15px] font-semibold sm:text-[16px]">
                تیکت‌های باز
              </h1>
            </div>
            <Link
              href="/support/new"
              className="inline-flex items-center gap-2 rounded-xl bg-[#3b82f6] px-4 py-2 text-[12px] font-semibold text-white transition-all hover:bg-[#2563eb] hover:shadow-lg hover:shadow-blue-500/20 sm:text-[13px]"
            >
              <Plus size={16} />
              <span>ایجاد تیکت</span>
            </Link>
          </div>

          <div className="border-b border-gray-100 px-5 py-3 text-[12px] sm:text-[13px] dark:border-[#1e1e1e]/50">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#10b981]/10 px-3 py-1 text-[#10b981]">
              <span className="rounded-full bg-white/80 px-1.5 py-0.5 text-[11px] text-gray-800 dark:bg-[#161616] dark:text-white">
                {toFa(tickets.length)}
              </span>
              <span>تیکت باز</span>
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-right">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-[12px] font-medium text-gray-600 sm:text-[13px] dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30 dark:text-gray-400">
                  <th className="px-4 py-3">مشتری</th>
                  <th className="px-4 py-3">تاریخ ایجاد</th>
                  <th className="px-4 py-3">برچسب / اولویت</th>
                  <th className="px-4 py-3">موضوع تیکت</th>
                  <th className="px-4 py-3 text-center">عملیات</th>
                </tr>
              </thead>
              <tbody className="text-[13px] sm:text-[14px]">
                {tickets.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-12 text-center text-gray-500"
                    >
                      هیچ تیکت بازی یافت نشد
                    </td>
                  </tr>
                ) : (
                  tickets.map((t) => (
                    <tr
                      key={t.id}
                      className="border-b border-gray-100 transition-colors hover:bg-gray-50 dark:border-[#1e1e1e]/50 dark:hover:bg-[#1e1e1e]/30"
                    >
                      <td className="px-4 py-3 align-top">
                        <div className="flex items-center justify-start gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3b82f6]/10 text-[11px] font-semibold text-[#3b82f6]">
                            {initials(t.customerName)}
                          </div>
                          <div className="flex flex-col gap-0.5">
                            {t.customerId > 0 ? (
                              <Link
                                href={`/customers/${t.customerId}`}
                                target="_blank"
                                className="text-[13px] font-medium text-[#3b82f6] hover:underline inline-flex items-center gap-1"
                              >
                                {t.customerName} <ExternalLink size={11} />
                              </Link>
                            ) : (
                              <span className="text-[13px] font-medium text-gray-900 dark:text-white">
                                {t.customerName}
                              </span>
                            )}
                            <span className="flex items-center gap-1 text-[11px] text-gray-500">
                              <UserCircle2 size={12} />
                              <span>{t.customerEmail}</span>
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 align-top">
                        <span className="text-[13px] font-medium text-gray-800 dark:text-white">
                          {fmtDate(t.openedAt)}
                        </span>
                      </td>
                      <td className="px-4 py-3 align-top">
                        <div className="flex flex-col items-start gap-1">
                          <span className="inline-flex items-center gap-1 rounded-full border border-gray-200 bg-gray-50 px-2 py-0.5 text-[11px] text-gray-700 dark:border-[#1e1e1e] dark:bg-[#0a0a0a] dark:text-gray-300">
                            <TagIcon size={12} />
                            <span>{t.tag}</span>
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${priorityBadge(t.priority)}`}
                          >
                            <span>اولویت:</span>
                            <span>{t.priority}</span>
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 align-top">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate text-[13px] font-semibold text-gray-900 dark:text-white">
                              {t.title}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#10b981]/10 px-2 py-0.5 text-[11px] font-medium text-[#10b981]">
                              باز
                            </span>
                          </div>
                          <span className="flex items-center gap-1 text-[11px] text-gray-500">
                            <MessageCircle size={12} />
                            <span>{t.channel}</span>
                          </span>
                          <p className="line-clamp-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                            {t.snippet}
                          </p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            href={`/support/tickets?ticket=${t.id}`}
                            className="flex h-8 w-8 items-center justify-center rounded-xl border border-gray-200 text-gray-500 transition-all hover:border-[#3b82f6] hover:bg-[#3b82f6]/10 hover:text-[#3b82f6] dark:border-[#1e1e1e]/50 dark:hover:border-[#3b82f6]/50 dark:hover:bg-[#3b82f6]/10"
                          >
                            <Eye size={14} />
                          </Link>
                          <Button type="button" onClick={() => setCloseTarget(t)} variant="danger" size="icon" hideIcon className="flex h-8 w-8 items-center justify-center border dark:border-[#1e1e1e]/50 dark:hover:border-red-500/50 dark:hover:bg-red-500/10">
                            <XCircle size={14} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* 🔥 Close Ticket Modal */}
      {closeTarget && (
        <Modal
          isOpen={true}
          onClose={() => !closingId && setCloseTarget(null)}
          title="بستن تیکت"
          type="warning"
          confirmText={closingId ? "در حال بستن..." : "بستن تیکت"}
          cancelText="انصراف"
          onConfirm={handleCloseTicket}
          onCancel={() => setCloseTarget(null)}
          disabled={closingId !== null}
          isLoading={closingId !== null}
        >
          <p className="text-sm text-gray-700 dark:text-gray-300">
            آیا از بستن تیکت <strong>{closeTarget.title}</strong> اطمینان دارید؟
          </p>
          <p className="mt-1 text-xs text-gray-500">
            مشتری: {closeTarget.customerName}
          </p>
        </Modal>
      )}
    </>
  );
}
