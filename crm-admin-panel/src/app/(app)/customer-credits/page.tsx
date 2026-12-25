"use client";

import Button from "@/components/ui/Button";
import InputField from "@/components/ui/InputField";
import Modal from "@/components/ui/Modal";
import { toast } from "@/components/ui/Toast";
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Loader2,
  RefreshCw,
  Search,
  ShieldCheck,
  WalletCards,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

type CreditCustomer = {
  id: string;
  ownerId: string;
  fullName: string;
  mobile: string;
  email: string;
  province: string;
  city: string;
  memberCode: string | null;
  isActive: boolean;
  creditLimit: number;
  creditReserved: number;
  creditUsed: number;
  creditAvailable: number;
  creditCommitted: number;
  owner: {
    id: string;
    name: string;
    companyName: string;
    mobile: string;
    email: string;
  } | null;
  createdAt: string;
  updatedAt: string;
};

type CreditListResponse = {
  success: boolean;
  data: CreditCustomer[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  message?: string;
};

const PAGE_SIZE = 25;

function money(value: unknown) {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatMoney(value: unknown) {
  return `${money(value).toLocaleString("fa-IR", {
    maximumFractionDigits: 0,
  })} ریال`;
}

function normalizeCreditInput(value: string) {
  return value
    .replace(/[^\d۰-۹٠-٩]/g, "")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

function formatCreditInput(value: string) {
  const normalized = normalizeCreditInput(value);

  if (!normalized) return "";

  return normalized.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export default function CustomerCreditsPage() {
  const [customers, setCustomers] = useState<CreditCustomer[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState<CreditListResponse["meta"]>({
    page: 1,
    limit: PAGE_SIZE,
    total: 0,
    totalPages: 1,
  });

  const [selected, setSelected] = useState<CreditCustomer | null>(null);
  const [creditLimitInput, setCreditLimitInput] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(
    async (silent = false) => {
      silent ? setRefreshing(true) : setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams({
          page: String(page),
          limit: String(PAGE_SIZE),
        });

        if (query) params.set("q", query);

        const res = await fetch(
          `/api/admin-crm-customers?${params.toString()}`,
          {
            cache: "no-store",
          },
        );

        const data = (await res.json()) as CreditListResponse;

        if (!res.ok || data.success !== true) {
          throw new Error(data.message || "دریافت اعتبار مشتریان ناموفق بود");
        }

        setCustomers(Array.isArray(data.data) ? data.data : []);
        setMeta(
          data.meta || {
            page,
            limit: PAGE_SIZE,
            total: 0,
            totalPages: 1,
          },
        );
      } catch (requestError) {
        setCustomers([]);
        setError(
          requestError instanceof Error
            ? requestError.message
            : "دریافت اعتبار مشتریان ناموفق بود",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [page, query],
  );

  useEffect(() => {
    void load();
  }, [load]);

  const openCreditModal = (customer: CreditCustomer) => {
    setSelected(customer);
    setCreditLimitInput(formatCreditInput(String(money(customer.creditLimit))));
  };

  const closeCreditModal = () => {
    if (saving) return;
    setSelected(null);
    setCreditLimitInput("");
  };

  const minimumAllowed = useMemo(
    () =>
      selected
        ? money(selected.creditReserved) + money(selected.creditUsed)
        : 0,
    [selected],
  );

  const parsedLimit = Number(normalizeCreditInput(creditLimitInput) || 0);
  const invalidLimit =
    !Number.isFinite(parsedLimit) ||
    parsedLimit < 0 ||
    parsedLimit < minimumAllowed;

  const saveCreditLimit = async () => {
    if (!selected) return;

    if (invalidLimit) {
      toast.warning(
        "سقف اعتبار نامعتبر است",
        `حداقل سقف مجاز برای این مشتری ${formatMoney(minimumAllowed)} است.`,
      );
      return;
    }

    setSaving(true);

    try {
      const res = await fetch(
        `/api/admin-crm-customers/${encodeURIComponent(
          selected.id,
        )}/credit-limit`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            creditLimit: parsedLimit,
          }),
        },
      );

      const data = await res.json();

      if (!res.ok || data?.success !== true) {
        throw new Error(data?.message || "به‌روزرسانی سقف اعتبار ناموفق بود");
      }

      toast.success(
        "سقف اعتبار ذخیره شد",
        `اعتبار ${selected.fullName} با موفقیت به‌روزرسانی شد.`,
      );

      setSelected(null);
      setCreditLimitInput("");
      await load(true);
    } catch (requestError) {
      toast.error(
        "خطا",
        requestError instanceof Error
          ? requestError.message
          : "به‌روزرسانی سقف اعتبار ناموفق بود",
      );
    } finally {
      setSaving(false);
    }
  };

  const submitSearch = () => {
    setPage(1);
    setQuery(search.trim());
  };

  const clearSearch = () => {
    setSearch("");
    setQuery("");
    setPage(1);
  };

  return (
    <>
      <main className="min-h-screen p-4 sm:p-6">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="flex items-center gap-2 text-2xl font-bold text-gray-900 dark:text-white">
                <WalletCards size={24} className="text-[#3b82f6]" />
                اعتبار مشتریان
              </h1>
              <p className="mt-1 text-sm leading-6 text-gray-500 dark:text-gray-400">
                تعیین سقف خرید اعتباری مشتریان تمام کسب‌وکارهای متصل به CRM
              </p>
            </div>

            <Button
              type="button"
              onClick={() => void load(true)}
              disabled={refreshing}
              variant="secondary"
              hideIcon
              className="flex items-center gap-2 px-4 py-2.5"
            >
              {refreshing ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <RefreshCw size={16} />
              )}
              بروزرسانی
            </Button>
          </div>

          <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
              <div className="text-xs text-gray-500 dark:text-gray-400">
                تعداد مشتریان
              </div>
              <div className="mt-1 text-2xl font-extrabold text-gray-900 dark:text-white">
                {meta.total.toLocaleString("fa-IR")}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
              <div className="text-xs text-gray-500 dark:text-gray-400">
                مدل اعتبار
              </div>
              <div className="mt-1 flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white">
                <ShieldCheck size={17} className="text-[#10b981]" />
                سقف مدیریتی + کنترل Backend
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
              <div className="text-xs text-gray-500 dark:text-gray-400">
                اعتبار قابل استفاده
              </div>
              <div className="mt-1 text-sm font-bold text-gray-900 dark:text-white">
                سقف - رزرو شده - مصرف شده
              </div>
            </div>
          </div>

          <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
            <div className="flex flex-col gap-3 border-b border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#1e1e1e]/50">
              <div className="flex w-full flex-col gap-2 sm:max-w-2xl sm:flex-row">
                <div className="relative flex-1">
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") submitSearch();
                    }}
                    placeholder="جستجو نام مشتری، موبایل، ایمیل یا مالک CRM..."
                    className="h-11 w-full rounded-xl border border-gray-200 bg-white px-4 pr-10 text-sm text-gray-900 outline-none transition focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
                  />
                  <Search
                    size={16}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                </div>

                <Button
                  type="button"
                  onClick={submitSearch}
                  variant="primary"
                  hideIcon
                  className="flex h-11 items-center justify-center gap-2 px-4"
                >
                  <Search size={16} />
                  جستجو
                </Button>

                {(search || query) && (
                  <Button
                    type="button"
                    onClick={clearSearch}
                    variant="secondary"
                    hideIcon
                    className="h-11 px-4"
                  >
                    پاک کردن
                  </Button>
                )}
              </div>

              <div className="text-xs text-gray-500 dark:text-gray-400">
                صفحه {meta.page.toLocaleString("fa-IR")} از{" "}
                {Math.max(1, meta.totalPages).toLocaleString("fa-IR")}
              </div>
            </div>

            {error ? (
              <div className="flex items-center gap-2 border-b border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-900/40 dark:bg-red-950/20 dark:text-red-400">
                <AlertCircle size={17} />
                {error}
              </div>
            ) : null}

            <div className="relative overflow-x-auto">
              {loading ? (
                <div className="flex min-h-[320px] items-center justify-center">
                  <Loader2 className="h-8 w-8 animate-spin text-[#3b82f6]" />
                </div>
              ) : customers.length === 0 ? (
                <div className="flex min-h-[320px] flex-col items-center justify-center gap-2 px-6 text-center">
                  <CreditCard size={36} className="text-gray-300" />
                  <div className="text-sm font-bold text-gray-700 dark:text-gray-300">
                    مشتری‌ای یافت نشد
                  </div>
                  <div className="text-xs text-gray-500">
                    عبارت جستجو را تغییر دهید یا بعداً دوباره بررسی کنید.
                  </div>
                </div>
              ) : (
                <table className="w-full min-w-[1180px] table-fixed border-collapse">
                  <colgroup>
                    <col className="w-[220px]" />
                    <col className="w-[210px]" />
                    <col className="w-[150px]" />
                    <col className="w-[150px]" />
                    <col className="w-[150px]" />
                    <col className="w-[160px]" />
                    <col className="w-[100px]" />
                    <col className="w-[120px]" />
                  </colgroup>
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50 text-xs dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
                      <th className="px-4 py-3 text-right font-semibold text-gray-600 dark:text-gray-400">
                        مشتری
                      </th>
                      <th className="px-4 py-3 text-right font-semibold text-gray-600 dark:text-gray-400">
                        مالک CRM
                      </th>
                      <th className="px-4 py-3 text-right font-semibold text-gray-600 dark:text-gray-400">
                        سقف اعتبار
                      </th>
                      <th className="px-4 py-3 text-right font-semibold text-gray-600 dark:text-gray-400">
                        رزرو شده
                      </th>
                      <th className="px-4 py-3 text-right font-semibold text-gray-600 dark:text-gray-400">
                        مصرف شده
                      </th>
                      <th className="px-4 py-3 text-right font-semibold text-gray-600 dark:text-gray-400">
                        قابل استفاده
                      </th>
                      <th className="px-4 py-3 text-right font-semibold text-gray-600 dark:text-gray-400">
                        وضعیت
                      </th>
                      <th className="px-4 py-3 text-right font-semibold text-gray-600 dark:text-gray-400">
                        عملیات
                      </th>
                    </tr>
                  </thead>

                  <tbody className="text-xs">
                    {customers.map((customer) => (
                      <tr
                        key={customer.id}
                        className="border-b border-gray-100 transition hover:bg-gray-50 dark:border-[#1e1e1e]/40 dark:hover:bg-[#1e1e1e]/20"
                      >
                        <td className="px-4 py-3">
                          <div
                            className="truncate font-bold text-gray-900 dark:text-white"
                            title={customer.fullName}
                          >
                            {customer.fullName}
                          </div>
                          <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-gray-500">
                            {customer.mobile ? (
                              <span dir="ltr">{customer.mobile}</span>
                            ) : null}
                            {customer.city ? (
                              <span>{customer.city}</span>
                            ) : null}
                          </div>
                        </td>

                        <td className="px-4 py-3">
                          <div
                            className="truncate font-semibold text-gray-800 dark:text-gray-200"
                            title={
                              customer.owner?.companyName ||
                              customer.owner?.name ||
                              "—"
                            }
                          >
                            {customer.owner?.companyName ||
                              customer.owner?.name ||
                              "—"}
                          </div>
                          {customer.owner?.mobile ? (
                            <div
                              className="mt-1 text-[11px] text-gray-500"
                              dir="ltr"
                            >
                              {customer.owner.mobile}
                            </div>
                          ) : null}
                        </td>

                        <td className="whitespace-nowrap px-4 py-3 font-bold tabular-nums text-gray-900 dark:text-white">
                          {formatMoney(customer.creditLimit)}
                        </td>

                        <td className="whitespace-nowrap px-4 py-3 tabular-nums">
                          <span className="font-bold text-[#f59e0b]">
                            {formatMoney(customer.creditReserved)}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-4 py-3 tabular-nums">
                          <span className="font-bold text-[#ef4444]">
                            {formatMoney(customer.creditUsed)}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-4 py-3 tabular-nums">
                          <span className="font-extrabold text-[#10b981]">
                            {formatMoney(customer.creditAvailable)}
                          </span>
                        </td>

                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex rounded-full border px-2 py-1 text-[10px] font-bold ${
                              customer.isActive
                                ? "border-[#10b981]/30 bg-[#10b981]/10 text-[#10b981]"
                                : "border-gray-300 bg-gray-100 text-gray-500 dark:border-gray-700 dark:bg-gray-800"
                            }`}
                          >
                            {customer.isActive ? "فعال" : "غیرفعال"}
                          </span>
                        </td>

                        <td className="px-4 py-3">
                          <Button
                            type="button"
                            onClick={() => openCreditModal(customer)}
                            variant="secondary"
                            size="sm"
                            hideIcon
                            className="flex items-center gap-1.5 px-3 py-2"
                          >
                            <WalletCards size={14} />
                            تغییر سقف
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <div className="flex flex-col gap-3 border-t border-gray-200 bg-gray-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/20">
              <span className="text-xs text-gray-500 dark:text-gray-400">
                مجموع {meta.total.toLocaleString("fa-IR")} مشتری
              </span>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  hideIcon
                  disabled={page <= 1 || loading}
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                >
                  <ChevronRight size={16} />
                </Button>

                <span className="min-w-20 text-center text-xs font-bold text-gray-700 dark:text-gray-300">
                  {page.toLocaleString("fa-IR")} /{" "}
                  {Math.max(1, meta.totalPages).toLocaleString("fa-IR")}
                </span>

                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  hideIcon
                  disabled={page >= meta.totalPages || loading}
                  onClick={() =>
                    setPage((current) => Math.min(meta.totalPages, current + 1))
                  }
                >
                  <ChevronLeft size={16} />
                </Button>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Modal
        isOpen={Boolean(selected)}
        onClose={closeCreditModal}
        title="تعیین سقف اعتبار مشتری"
        type="info"
        cancelText="انصراف"
        confirmText={saving ? "در حال ذخیره..." : "ذخیره سقف اعتبار"}
        onConfirm={() => void saveCreditLimit()}
        disabled={saving || invalidLimit}
      >
        {selected ? (
          <div className="space-y-5" dir="rtl">
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a]">
              <div className="font-bold text-gray-900 dark:text-white">
                {selected.fullName}
              </div>
              <div className="mt-1 text-xs text-gray-500">
                مالک CRM:{" "}
                {selected.owner?.companyName || selected.owner?.name || "—"}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 dark:border-amber-900/40 dark:bg-amber-950/20">
                <div className="text-[10px] text-amber-700 dark:text-amber-300">
                  رزرو شده
                </div>
                <div className="mt-1 text-xs font-extrabold text-amber-700 dark:text-amber-300">
                  {formatMoney(selected.creditReserved)}
                </div>
              </div>

              <div className="rounded-xl border border-red-200 bg-red-50 p-3 dark:border-red-900/40 dark:bg-red-950/20">
                <div className="text-[10px] text-red-700 dark:text-red-300">
                  مصرف شده
                </div>
                <div className="mt-1 text-xs font-extrabold text-red-700 dark:text-red-300">
                  {formatMoney(selected.creditUsed)}
                </div>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 dark:border-emerald-900/40 dark:bg-emerald-950/20">
                <div className="text-[10px] text-emerald-700 dark:text-emerald-300">
                  قابل استفاده فعلی
                </div>
                <div className="mt-1 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                  {formatMoney(selected.creditAvailable)}
                </div>
              </div>
            </div>

            <div>
              <InputField
                label="سقف اعتبار خرید (ریال)"
                value={creditLimitInput}
                onChange={(event) =>
                  setCreditLimitInput(formatCreditInput(event.target.value))
                }
                placeholder="مثلاً 100000000"
                dir="ltr"
                disabled={saving}
              />

              <div className="mt-2 text-xs leading-6 text-gray-500 dark:text-gray-400">
                حداقل سقف مجاز برای این مشتری:{" "}
                <strong className="text-gray-800 dark:text-gray-200">
                  {formatMoney(minimumAllowed)}
                </strong>
              </div>

              {creditLimitInput ? (
                <div className="mt-2 rounded-lg bg-[#3b82f6]/5 px-3 py-2 text-xs font-bold text-[#3b82f6]">
                  مقدار جدید: {formatMoney(parsedLimit)}
                </div>
              ) : null}

              {parsedLimit < minimumAllowed ? (
                <div className="mt-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs leading-5 text-red-600 dark:border-red-900/40 dark:bg-red-950/20 dark:text-red-400">
                  سقف جدید نمی‌تواند از مجموع اعتبار رزروشده و مصرف‌شده کمتر
                  باشد.
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
