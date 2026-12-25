// components/dashboard/LastTickets.tsx
"use client";

import { useState, useEffect } from "react";
import { Calendar, MessageSquare } from "lucide-react";
import Link from "next/link";
import { supportApi } from "@/lib/api-client";
import { Loader2 } from "lucide-react";

function cn(...inputs: Array<string | undefined | null | false>) {
  return inputs.filter(Boolean).join(" ");
}

interface Ticket {
  id: number;
  title: string;
  customerName: string;
  status: string;
  priority: string;
  openedAt: string;
  channel: string;
}

function getStatusColor(status: string) {
  switch (status) {
    case "باز":
      return "border-[#10b981]/30 bg-[#10b981]/10 text-[#10b981]";
    case "در حال بررسی":
      return "border-[#f59e0b]/30 bg-[#f59e0b]/10 text-[#f59e0b]";
    case "بسته":
      return "border-[#3b82f6]/30 bg-[#3b82f6]/10 text-[#3b82f6]";
    default:
      return "border-gray-500/30 bg-gray-500/10 text-gray-600 dark:text-gray-400";
  }
}

function getPriorityColor(priority: string) {
  switch (priority) {
    case "زیاد":
      return "text-red-500";
    case "متوسط":
      return "text-[#f59e0b]";
    case "کم":
      return "text-[#10b981]";
    default:
      return "text-gray-500";
  }
}

const fmtDate = (iso?: string) => {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export default function LastTickets({ className }: { className?: string }) {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔥 Fetch آخرین ۲۰ تیکت
  useEffect(() => {
    async function fetchTickets() {
      try {
        setLoading(true);
        const result = await supportApi.getAll({
          sortKey: "opened_at",
          sortDir: "desc",
        });

        if (result.success && result.data) {
          const last20 = (result.data as any[]).slice(0, 20).map((t: any) => ({
            id: t.id,
            title: t.title || "بدون عنوان",
            customerName: t.customer_name || t.customerName || "ناشناس",
            status: t.status || "باز",
            priority: t.priority || "کم",
            openedAt: t.opened_at || t.openedAt || "",
            channel: t.channel || "چت",
          }));
          setTickets(last20);
        }
      } catch {
        /* ignore */
      } finally {
        setLoading(false);
      }
    }
    fetchTickets();
  }, []);

  const displayedTickets = tickets.slice(0, 5);

  return (
    <div
      className={cn(
        "flex h-114 flex-col rounded-xl border border-gray-200 bg-white p-5 dark:border-[#1e1e1e]/50 dark:bg-[#161616]",
        className,
      )}
    >
      <div className="mb-6 flex-shrink-0 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">
          آخرین تیکت‌ها
        </h2>
        <MessageSquare size={20} className="text-[#3b82f6]" />
      </div>

      {loading ? (
        <div className="flex flex-1 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-[#3b82f6]" />
        </div>
      ) : displayedTickets.length === 0 ? (
        <div className="flex flex-1 items-center justify-center text-sm text-gray-500">
          تیکتی یافت نشد
        </div>
      ) : (
        <div className="relative flex-1 overflow-hidden">
          <div className="h-full space-y-3 overflow-y-auto pr-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700">
            {displayedTickets.map((ticket) => (
              <div
                key={ticket.id}
                className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-3 py-6 transition-all hover:shadow-md hover:shadow-blue-500/5 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a]"
              >
                <div
                  className={`h-6 w-6 flex-shrink-0 rounded-full border-2 ${getPriorityColor(ticket.priority)} bg-white dark:bg-[#161616]`}
                />

                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {ticket.title}
                    </span>
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 text-xs font-semibold flex-shrink-0",
                        getStatusColor(ticket.status),
                      )}
                    >
                      {ticket.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-500">
                    <span>{ticket.customerName}</span>
                    <span>•</span>
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{fmtDate(ticket.openedAt)}</span>
                    <span>•</span>
                    <span>{ticket.channel}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white via-white/80 to-transparent dark:from-[#161616] dark:via-[#161616]/80" />
        </div>
      )}

      <Link
        href="/support/tickets"
        className="relative z-10 mt-6 w-full flex-shrink-0 rounded-xl border border-gray-200 bg-white py-2.5 text-center text-sm font-medium text-gray-900 transition-all hover:bg-gray-100 hover:shadow-md dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:hover:bg-[#1e1e1e]/50"
      >
        مشاهده همه تیکت‌ها
      </Link>
    </div>
  );
}
