"use client";

import { useCallback, useEffect, useState } from "react";
import { Eye, FileText, RefreshCw, Search } from "lucide-react";
import Button from "@/components/ui/Button";
import CustomDropdown from "@/components/ui/CustomDropdown";
import { toast } from "@/components/ui/Toast";

type QuoteStatus = "draft" | "submitted" | "financial_approved" | "manager_approved" | "awaiting_customer" | "customer_approved";
type SettlementMethod = "cash" | "check" | "credit";

type AdminQuote = {
  id: number;
  ownerId: string;
  ownerName: string;
  customerName: string;
  quoteDate: string;
  total: number | string;
  settlementMethod: SettlementMethod;
  status: QuoteStatus;
  createdAt: string;
};

const records = <T,>(value: unknown): T[] =>
  Array.isArray(value) ? (value as T[]) : ((value as any)?.data || []);

const settlementLabel: Record<SettlementMethod, string> = {
  cash: "نقدی",
  check: "چک",
  credit: "اعتباری",
};

const statusLabel: Record<QuoteStatus, string> = {
  draft: "پیش‌نویس",
  submitted: "در انتظار تأیید مالی",
  financial_approved: "تأیید مالی شده",
  manager_approved: "تأیید نهایی مدیر فروش",
  awaiting_customer: "در انتظار تأیید مشتری",
  customer_approved: "تأیید مشتری شده",
};

const statusClass = (status: QuoteStatus) => {
  if (status === "financial_approved") {
    return "border-emerald-300/40 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300";
  }

  if (status === "submitted") {
    return "border-blue-300/40 bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300";
  }

  return "border-amber-300/40 bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400";
};

const secondaryButtonClass =
  "!border-gray-300 !bg-white !text-gray-700 hover:!border-blue-300 hover:!bg-blue-50 hover:!text-blue-700 dark:!border-[#3a3a3a] dark:!bg-[#242424] dark:!text-gray-100 dark:hover:!border-[#4b5563] dark:hover:!bg-[#26364d] dark:hover:!text-blue-300";

export default function AdminQuotesPage() {
  const [rows, setRows] = useState<AdminQuote[]>([]);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);

    try {
      const params = new URLSearchParams({
        page: String(page),
      });

      if (debouncedQuery) params.set("q", debouncedQuery);
      if (status) params.set("status", status);

      const response = await fetch(
        `/api/admin-quotes?${params.toString()}`,
        { cache: "no-store" },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "دریافت پیش‌فاکتورها ناموفق بود");
      }

      setRows(records<AdminQuote>(data));
      setTotal(Number(data?.total || 0));
    } finally {
      setLoading(false);
    }
  }, [page, debouncedQuery, status]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(query.trim());
      setPage(1);
    }, 350);

    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    void load().catch((error: any) =>
      toast.error(
        "خطا در دریافت پیش‌فاکتورها",
        error?.message || "اطلاعات دریافت نشد",
      ),
    );
  }, [load]);

  const pages = Math.max(1, Math.ceil(total / 20));

  return (
    <main
      className="min-h-full bg-gray-50 p-4 text-gray-900 dark:bg-[#0a0a0a] dark:text-gray-100 sm:p-6"
      dir="rtl"
    >
      <div className="mx-auto max-w-7xl">
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#2b2b2b] dark:bg-[#151515]">
          <header className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-[#2b2b2b] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-blue-500/10 p-2 text-blue-500">
                <FileText size={20} />
              </span>

              <div>
                <h1 className="text-xl font-bold">پیش‌فاکتورها</h1>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  مشاهده پیش‌فاکتورهای ثبت‌شده توسط کارشناسان فروش
                </p>
              </div>
            </div>

            <Button
              type="button"
              size="sm"
              variant="secondary"
              className={secondaryButtonClass}
              icon={RefreshCw}
              loading={loading}
              onClick={() => void load()}
            >
              بروزرسانی
            </Button>
          </header>

          <div className="grid gap-4 border-b border-gray-200 p-5 dark:border-[#2b2b2b] md:grid-cols-[minmax(0,1fr)_240px]">
            <div className="relative">
              <Search
                size={17}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="جستجو: مشتری یا کارشناس فروش..."
                className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-3 pr-10 text-sm outline-none focus:border-blue-500 dark:border-[#3a3a3a] dark:bg-[#0b0b0b]"
              />
            </div>

            <CustomDropdown
              label="وضعیت"
              value={status}
              onChange={(value) => {
                setStatus(value);
                setPage(1);
              }}
              options={[
                { value: "", label: "همه وضعیت‌ها" },
                { value: "draft", label: "پیش‌نویس" },
                { value: "submitted", label: "در انتظار تأیید مالی" },
                { value: "financial_approved", label: "تأیید مالی شده" },
              ]}
              placeholder="همه وضعیت‌ها"
            />
          </div>

          {/* Desktop: grid layout avoids wide table / horizontal scrollbar */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-[minmax(160px,1.2fr)_minmax(180px,1.4fr)_160px_120px_130px_140px_110px] items-center gap-3 bg-gray-100 px-5 py-3 text-xs font-bold text-gray-700 dark:bg-[#090909] dark:text-gray-300">
              <div>کارشناس فروش</div>
              <div>مشتری</div>
              <div>مبلغ کل</div>
              <div>تسویه</div>
              <div>وضعیت</div>
              <div>تاریخ</div>
              <div className="text-center" aria-label="مشاهده"></div>
            </div>

            {loading ? (
              <div className="p-12 text-center text-sm text-gray-500">
                در حال دریافت پیش‌فاکتورها...
              </div>
            ) : rows.length ? (
              rows.map((quote) => (
                <div
                  key={quote.id}
                  className="grid grid-cols-[minmax(160px,1.2fr)_minmax(180px,1.4fr)_160px_120px_130px_140px_110px] items-center gap-3 border-t border-gray-200 px-5 py-4 text-sm dark:border-[#2b2b2b]"
                >
                  <div className="min-w-0">
                    <div className="truncate font-medium">{quote.ownerName}</div>
                  </div>

                  <div className="min-w-0">
                    <div className="truncate font-medium">
                      {quote.customerName || "—"}
                    </div>
                  </div>

                  <div className="font-semibold tabular-nums">
                    {Number(quote.total || 0).toLocaleString("fa-IR")} ریال
                  </div>

                  <div>
                    {settlementLabel[quote.settlementMethod] ||
                      quote.settlementMethod}
                  </div>

                  <div>
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-1 text-xs ${statusClass(quote.status)}`}
                    >
                      {statusLabel[quote.status]}
                    </span>
                  </div>

                  <div className="text-xs text-gray-600 dark:text-gray-300">
                    {quote.quoteDate
                      ? new Date(
                        `${quote.quoteDate}T00:00:00`,
                      ).toLocaleDateString("fa-IR-u-ca-persian")
                      : "—"}
                  </div>

                  <Button
                    href={`/quotes/${quote.id}`}
                    size="icon"
                    variant="secondary"
                    className={secondaryButtonClass}
                    icon={Eye}
                    aria-label="مشاهده جزئیات پیش‌فاکتور"
                    title="مشاهده جزئیات"
                  />
                </div>
              ))
            ) : (
              <div className="p-12 text-center text-sm text-gray-500">
                پیش‌فاکتوری یافت نشد.
              </div>
            )}
          </div>

          {/* Mobile/tablet */}
          <div className="space-y-3 p-4 lg:hidden">
            {loading ? (
              <div className="p-8 text-center text-sm text-gray-500">
                در حال دریافت پیش‌فاکتورها...
              </div>
            ) : rows.length ? (
              rows.map((quote) => (
                <article
                  key={quote.id}
                  className="rounded-xl border border-gray-200 p-4 dark:border-[#2b2b2b]"
                >
                  <div className="flex items-center justify-end gap-3">
                    <span
                      className={`rounded-full border px-2.5 py-1 text-xs ${statusClass(quote.status)}`}
                    >
                      {statusLabel[quote.status]}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-lg bg-gray-50 p-3 dark:bg-[#101010]">
                      <div className="text-xs text-gray-500">کارشناس</div>
                      <div className="mt-1 font-medium">{quote.ownerName}</div>
                    </div>

                    <div className="rounded-lg bg-gray-50 p-3 dark:bg-[#101010]">
                      <div className="text-xs text-gray-500">مشتری</div>
                      <div className="mt-1 font-medium">
                        {quote.customerName || "—"}
                      </div>
                    </div>

                    <div className="rounded-lg bg-gray-50 p-3 dark:bg-[#101010]">
                      <div className="text-xs text-gray-500">مبلغ کل</div>
                      <div className="mt-1 font-semibold">
                        {Number(quote.total || 0).toLocaleString("fa-IR")} ریال
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-gray-500">
                    <span>
                      تسویه:{" "}
                      {settlementLabel[quote.settlementMethod] ||
                        quote.settlementMethod}
                    </span>
                    <span>
                      تاریخ:{" "}
                      {quote.quoteDate
                        ? new Date(
                          `${quote.quoteDate}T00:00:00`,
                          ).toLocaleDateString("fa-IR-u-ca-persian")
                        : "—"}
                    </span>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <Button
                      href={`/quotes/${quote.id}`}
                      size="icon"
                      variant="secondary"
                      className={secondaryButtonClass}
                      icon={Eye}
                      aria-label="مشاهده جزئیات پیش‌فاکتور"
                      title="مشاهده جزئیات"
                    />
                  </div>
                </article>
              ))
            ) : (
              <div className="p-8 text-center text-sm text-gray-500">
                پیش‌فاکتوری یافت نشد.
              </div>
            )}
          </div>

          <footer className="flex flex-col gap-3 border-t border-gray-200 p-4 dark:border-[#2b2b2b] sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs text-gray-500">
              {total.toLocaleString("fa-IR")} پیش‌فاکتور · حداکثر ۲۰ مورد در هر صفحه
            </span>

            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="secondary"
                className={secondaryButtonClass}
                disabled={page <= 1 || loading}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
              >
                قبلی
              </Button>

              <span className="min-w-20 text-center text-xs text-gray-500">
                {page.toLocaleString("fa-IR")} از{" "}
                {pages.toLocaleString("fa-IR")}
              </span>

              <Button
                size="sm"
                variant="secondary"
                className={secondaryButtonClass}
                disabled={page >= pages || loading}
                onClick={() => setPage((current) => current + 1)}
              >
                بعدی
              </Button>
            </div>
          </footer>
        </section>
      </div>
    </main>
  );
}
