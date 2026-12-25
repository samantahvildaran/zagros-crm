"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Eye,
  PackagePlus,
  RefreshCw,
  Search,
  XCircle,
} from "lucide-react";
import Button from "@/components/ui/Button";
import CustomDropdown from "@/components/ui/CustomDropdown";
import { toast } from "@/components/ui/Toast";

type ReservationStatus =
  | "draft"
  | "pending_accounting"
  | "approved"
  | "rejected"
  | "converted";

type ReservationRow = {
  id: number;
  ownerName?: string;
  customerName: string;
  total: number;
  status: ReservationStatus;
  accountingNote?: string | null;
  createdAt: string;
};

const statusLabel: Record<ReservationStatus, string> = {
  draft: "ثبت موقت",
  pending_accounting: "در انتظار حسابداری",
  approved: "تایید حسابداری",
  rejected: "رد حسابداری",
  converted: "تبدیل‌شده",
};

const secondaryButtonClass =
  "!border-gray-300 !bg-white !text-gray-700 hover:!border-blue-300 hover:!bg-blue-50 hover:!text-blue-700 dark:!border-[#3a3a3a] dark:!bg-[#242424] dark:!text-gray-100";

export default function ReservationsPage() {
  const [rows, setRows] = useState<ReservationRow[]>([]);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<number | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(query.trim());
      setPage(1);
    }, 300);

    return () => window.clearTimeout(timer);
  }, [query]);

  const load = useCallback(async () => {
    setLoading(true);

    try {
      const params = new URLSearchParams({
        page: String(page),
      });

      if (debouncedQuery) params.set("q", debouncedQuery);
      if (status) params.set("status", status);

      const response = await fetch(
        `/api/admin-reservations?${params.toString()}`,
        { cache: "no-store" },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "دریافت رزروها ناموفق بود");
      }

      setRows(Array.isArray(data?.data) ? data.data : []);
      setTotal(Number(data?.total || 0));
    } catch (error: any) {
      setRows([]);
      toast.error(
        "خطا در دریافت رزروها",
        error?.message || "اطلاعات دریافت نشد",
      );
    } finally {
      setLoading(false);
    }
  }, [page, debouncedQuery, status]);

  useEffect(() => {
    void load();
  }, [load]);

  const pages = Math.max(1, Math.ceil(total / 20));

  const statusOptions = useMemo(
    () => [
      { value: "", label: "همه وضعیت‌ها" },
      { value: "pending_accounting", label: "در انتظار حسابداری" },
      { value: "approved", label: "تاییدشده" },
      { value: "rejected", label: "ردشده" },
      { value: "converted", label: "تبدیل‌شده" },
      { value: "draft", label: "ثبت موقت" },
    ],
    [],
  );

  const action = async (
    row: ReservationRow,
    type: "approve" | "reject",
  ) => {
    setBusyId(row.id);

    try {
      const response = await fetch(
        `/api/admin-reservations?id=${row.id}&action=${type}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body:
            type === "reject"
              ? JSON.stringify({ note: "رد توسط حسابداری" })
              : JSON.stringify({}),
        },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "عملیات انجام نشد");
      }

      toast.success(
        type === "approve"
          ? "رزرو تایید شد و موجودی انبار کسر شد"
          : "رزرو توسط حسابداری رد شد",
      );
      await load();
    } catch (error: any) {
      toast.error("عملیات ناموفق بود", error?.message || "خطا");
    } finally {
      setBusyId(null);
    }
  };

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
                <PackagePlus size={20} />
              </span>

              <div>
                <h1 className="text-xl font-bold">رزروهای کالا</h1>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  تایید حسابداری باعث کسر قطعی موجودی انبار می‌شود.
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
            <div className="relative self-end">
              <Search
                size={17}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="مشتری یا کارشناس..."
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
              options={statusOptions}
              placeholder="همه وضعیت‌ها"
            />
          </div>

          <div className="divide-y divide-gray-200 dark:divide-[#2b2b2b]">
            {loading ? (
              <div className="p-12 text-center text-sm text-gray-500">
                در حال دریافت رزروها...
              </div>
            ) : rows.length ? (
              rows.map((row) => (
                <article
                  key={row.id}
                  className="grid gap-4 p-5 lg:grid-cols-[minmax(180px,1fr)_minmax(180px,1fr)_170px_150px_auto] lg:items-center"
                >
                  <div className="min-w-0">
                    <div className="truncate font-medium">
                      {row.ownerName || "—"}
                    </div>
                  </div>

                  <div className="min-w-0">
                    <div className="truncate font-medium">
                      {row.customerName}
                    </div>
                  </div>

                  <div className="font-semibold">
                    {Number(row.total || 0).toLocaleString("fa-IR")} ریال
                  </div>

                  <span className="text-sm">
                    {statusLabel[row.status]}
                  </span>

                  <div className="flex flex-wrap gap-2 lg:justify-end">
                    <Button
                      href={`/reservations/${row.id}`}
                      size="icon"
                      variant="secondary"
                      className={secondaryButtonClass}
                      icon={Eye}
                      aria-label="مشاهده جزئیات رزرو"
                      title="مشاهده جزئیات"
                    />

                    {row.status === "pending_accounting" ? (
                      <>
                        <Button
                          size="sm"
                          icon={CheckCircle2}
                          loading={busyId === row.id}
                          disabled={busyId !== null}
                          onClick={() => void action(row, "approve")}
                        >
                          تایید
                        </Button>

                        <Button
                          size="sm"
                          variant="danger"
                          icon={XCircle}
                          disabled={busyId !== null}
                          onClick={() => void action(row, "reject")}
                        >
                          رد
                        </Button>
                      </>
                    ) : null}

                    {row.status === "converted" ? (
                      <span className="text-xs text-gray-500">
                        تبدیل‌شده به پیش‌فاکتور
                      </span>
                    ) : null}
                  </div>
                </article>
              ))
            ) : (
              <div className="p-12 text-center text-sm text-gray-500">
                رزروی یافت نشد.
              </div>
            )}
          </div>

          <footer className="flex flex-col gap-3 border-t border-gray-200 p-4 dark:border-[#2b2b2b] sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs text-gray-500">
              {total.toLocaleString("fa-IR")} رزرو · حداکثر ۲۰ مورد در هر صفحه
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
                {page.toLocaleString("fa-IR")} از {pages.toLocaleString("fa-IR")}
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
