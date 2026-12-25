"use client";

import Button from "@/components/ui/Button";
import CustomDropdown, {
  type DropdownOption,
} from "@/components/ui/CustomDropdown";
import { toast } from "@/components/ui/Toast";
import {
  adminCustomersApi,
  type AdminCustomer,
  type AdminCustomerMeta,
  type AdminCustomerOptions,
} from "@/lib/admin-customers-api";
import { formatNumber } from "@/lib/utils";
import { gregorianToJalali } from "@/lib/jalali";
import {
  Download,
  Loader2,
  RefreshCw,
  Search,
  UserCog,
  UserPlus,
  UserRound,
  UsersRound,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

const PAGE_SIZE = 15;

const emptyMeta: AdminCustomerMeta = {
  page: 1,
  limit: PAGE_SIZE,
  total: 0,
  totalPages: 0,
};

const emptyOptions: AdminCustomerOptions = {
  salesEmployees: [],
  definitions: {
    customerTypes: [],
    activityTypes: [],
    purchasePowers: [],
    referralSources: [],
    loyaltyTiers: [],
  },
};

const statusOptions: DropdownOption[] = [
  { value: "", label: "وضعیت: همه" },
  { value: "active", label: "فعال" },
  { value: "inactive", label: "غیرفعال" },
];

function formatDate(value?: string | null) {
  if (!value) return "—";

  const datePart = value.split("T")[0] || value;
  const jalali = gregorianToJalali(datePart);

  if (!jalali) {
    return new Date(value).toLocaleDateString("fa-IR");
  }

  return jalali.replace(/-/g, "/");
}

function money(value: number) {
  return `${Number(value || 0).toLocaleString("fa-IR")} ریال`;
}

export default function CustomersTable() {
  const [rows, setRows] = useState<AdminCustomer[]>([]);
  const [meta, setMeta] = useState<AdminCustomerMeta>(emptyMeta);
  const [options, setOptions] = useState<AdminCustomerOptions>(emptyOptions);

  const [loading, setLoading] = useState(true);
  const [optionsLoading, setOptionsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const [q, setQ] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [assignedUserId, setAssignedUserId] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    let cancelled = false;

    adminCustomersApi
      .options()
      .then((result) => {
        if (!cancelled) setOptions(result);
      })
      .catch((reason: unknown) => {
        if (!cancelled) {
          toast.error(
            "دریافت کارمندان فروش ناموفق بود",
            reason instanceof Error ? reason.message : undefined,
          );
        }
      })
      .finally(() => {
        if (!cancelled) setOptionsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const employeeOptions = useMemo<DropdownOption[]>(
    () => [
      { value: "", label: "کارمند فروش: همه" },
      ...options.salesEmployees.map((employee) => ({
        value: employee.id,
        label: employee.fullName,
      })),
    ],
    [options.salesEmployees],
  );

  const fetchCustomers = useCallback(
    async (soft = false) => {
      try {
        soft ? setRefreshing(true) : setLoading(true);
        setError("");

        const result = await adminCustomersApi.list({
          page,
          limit: PAGE_SIZE,
          q: searchQuery,
          assignedUserId,
          status: status as "" | "active" | "inactive",
          sortKey: "createdAt",
          sortDir: "desc",
        });

        setRows(Array.isArray(result.data) ? result.data : []);
        setMeta(result.meta || emptyMeta);
      } catch (reason) {
        const message =
          reason instanceof Error
            ? reason.message
            : "خطا در دریافت اطلاعات مشتریان";

        setRows([]);
        setMeta(emptyMeta);
        setError(message);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [page, searchQuery, assignedUserId, status],
  );

  useEffect(() => {
    void fetchCustomers();
  }, [fetchCustomers]);

  useEffect(() => {
    setPage(1);
  }, [searchQuery, assignedUserId, status]);

  const handleSearch = () => {
    setPage(1);
    setSearchQuery(q.trim());
  };

  const handleClear = () => {
    setQ("");
    setSearchQuery("");
    setPage(1);
  };

  const exportCSV = () => {
    const header = [
      "کد مشتری",
      "نام مشتری",
      "موبایل",
      "ایمیل",
      "استان",
      "شهر",
      "کارمند فروش",
      "وضعیت",
      "تعداد پیش فاکتور",
      "جمع پیش فاکتورها",
      "تاریخ ثبت",
    ];

    const body = rows.map((row) => [
      row.code,
      row.fullName,
      row.mobile || row.phone,
      row.email || "",
      row.province || "",
      row.city || "",
      row.assignedEmployee?.fullName || "بدون تخصیص",
      row.isActive ? "فعال" : "غیرفعال",
      row.quoteCount,
      row.quoteTotal,
      formatDate(row.createdAt),
    ]);

    const csv = [header, ...body]
      .map((line) =>
        line
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "crm-customers.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  if (loading && rows.length === 0) {
    return (
      <div className="flex h-64 w-full items-center justify-center rounded-xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-[#3b82f6]" />
          <span className="text-sm text-gray-500">
            در حال دریافت مشتریان...
          </span>
        </div>
      </div>
    );
  }

  if (error && rows.length === 0) {
    return (
      <div className="flex h-64 w-full items-center justify-center rounded-xl border border-red-200 bg-red-50 dark:border-red-900/50 dark:bg-red-900/10">
        <div className="flex flex-col items-center gap-3">
          <span className="text-sm text-red-600 dark:text-red-400">
            {error}
          </span>
          <Button onClick={() => void fetchCustomers()} variant="danger">
            تلاش مجدد
          </Button>
        </div>
      </div>
    );
  }

  return (
    <section className="flex flex-col rounded-xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
      <div className="flex flex-col gap-4 border-b border-gray-200 px-5 py-5 dark:border-[#1e1e1e]/50">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">
              لیست مشتریان
            </h1>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              همه مشتریان واقعی کارخانه و کارمند فروش مسئول هر مشتری
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              href="/customers/assignment"
              variant="secondary"
              icon={UserCog}
            >
              تخصیص مشتری
            </Button>
            <Button
              href="/customers/bulk-assignment"
              variant="secondary"
              icon={UsersRound}
            >
              تخصیص تجمعی
            </Button>
            <Button href="/customers/new" icon={UserPlus}>
              ثبت مشتری جدید
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="w-56">
            <CustomDropdown
              options={employeeOptions}
              value={assignedUserId}
              onChange={setAssignedUserId}
              placeholder="کارمند فروش"
              disabled={optionsLoading}
            />
          </div>

          <div className="w-44">
            <CustomDropdown
              options={statusOptions}
              value={status}
              onChange={setStatus}
              placeholder="وضعیت"
              searchable={false}
            />
          </div>

          <div className="flex min-w-[300px] flex-1 items-center gap-2">
            <div className="relative h-[42px] min-w-[220px] flex-1">
              <input
                value={q}
                onChange={(event) => setQ(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") handleSearch();
                }}
                placeholder="جستجو با نام، موبایل یا ایمیل..."
                className="h-full w-full rounded-xl border border-gray-200 bg-white px-3 pr-10 text-[13px] text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
              />
              <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            </div>

            <Button onClick={handleSearch} icon={Search} className="h-[42px]">
              جستجو
            </Button>

            {(q || searchQuery) && (
              <Button
                onClick={handleClear}
                variant="secondary"
                className="h-[42px]"
              >
                پاک کردن
              </Button>
            )}
          </div>

          <Button
            onClick={exportCSV}
            disabled={rows.length === 0}
            variant="success"
            icon={Download}
            className="h-[42px]"
          >
            خروجی CSV
          </Button>

          <Button
            onClick={() => void fetchCustomers(true)}
            variant="secondary"
            icon={RefreshCw}
            loading={refreshing}
            className="h-[42px]"
          >
            بروزرسانی
          </Button>
        </div>

        <div className="text-xs text-gray-500 dark:text-gray-400">
          در هر صفحه {formatNumber(PAGE_SIZE)} رکورد نمایش داده می‌شود.
        </div>
      </div>

      <div className="relative w-full overflow-x-auto">
        {loading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/50 backdrop-blur-sm dark:bg-[#161616]/50">
            <Loader2 className="h-6 w-6 animate-spin text-[#3b82f6]" />
          </div>
        )}

        <table className="w-full min-w-[1120px] border-collapse">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50 text-[13px] dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
              <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                مشتری
              </th>
              <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                تماس
              </th>
              <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                موقعیت
              </th>
              <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                نوع مشتری
              </th>
              <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                کارمند فروش
              </th>
              <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                وضعیت
              </th>
              <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                پیش‌فاکتور
              </th>
              <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                تاریخ ثبت
              </th>
            </tr>
          </thead>

          <tbody className="text-[13px]">
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="px-6 py-12 text-center text-gray-500"
                >
                  هیچ مشتری یافت نشد
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-gray-100 transition-colors hover:bg-gray-50 dark:border-[#1e1e1e]/50 dark:hover:bg-[#1e1e1e]/30"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#3b82f6]/10 text-[#3b82f6]">
                        <UserRound size={17} />
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-gray-900 dark:text-white">
                          {row.fullName || "—"}
                        </div>
                        <div
                          dir="ltr"
                          className="mt-1 w-fit text-[10px] text-gray-400"
                        >
                          {row.code || "—"}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3">
                    <div
                      dir="ltr"
                      className="w-fit text-xs text-gray-700 dark:text-gray-300"
                    >
                      {row.mobile || row.phone || "—"}
                    </div>
                    <div
                      dir="ltr"
                      className="mt-1 w-fit max-w-[190px] truncate text-[10px] text-gray-400"
                    >
                      {row.email || "—"}
                    </div>
                  </td>

                  <td className="px-4 py-3 text-xs text-gray-600 dark:text-gray-400">
                    {[row.province, row.city].filter(Boolean).join(" / ") ||
                      "—"}
                  </td>

                  <td className="px-4 py-3">
                    <span className="inline-flex rounded-full border border-[#3b82f6]/30 bg-[#3b82f6]/10 px-2 py-0.5 text-[11px] font-medium text-[#3b82f6]">
                      {row.customerType?.name || "تعریف نشده"}
                    </span>
                  </td>

                  <td className="px-4 py-3">
                    {row.assignedEmployee ? (
                      <div>
                        <div className="text-xs font-bold text-gray-800 dark:text-gray-200">
                          {row.assignedEmployee.fullName}
                        </div>
                        <div className="mt-1 text-[10px] text-gray-400">
                          {row.assignedEmployee.jobTitle ||
                            row.assignedEmployee.mobile}
                        </div>
                      </div>
                    ) : (
                      <span className="inline-flex rounded-full border border-amber-300/40 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-600 dark:bg-amber-900/20 dark:text-amber-400">
                        بدون تخصیص
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                        row.isActive
                          ? "border-emerald-300/40 bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400"
                          : "border-red-300/40 bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400"
                      }`}
                    >
                      {row.isActive ? "فعال" : "غیرفعال"}
                    </span>
                  </td>

                  <td className="px-4 py-3">
                    <div className="text-xs font-bold text-gray-800 dark:text-gray-200">
                      {Number(row.quoteCount || 0).toLocaleString("fa-IR")} مورد
                    </div>
                    <div className="mt-1 text-[10px] text-gray-400">
                      {row.quoteTotal > 0 ? money(row.quoteTotal) : "—"}
                    </div>
                  </td>

                  <td className="px-4 py-3 text-xs text-gray-600 dark:text-gray-400">
                    {formatDate(row.createdAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <footer className="flex flex-col gap-3 border-t border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#1e1e1e]/50">
        <div className="text-xs text-gray-500 dark:text-gray-400">
          مجموع {Number(meta.total || 0).toLocaleString("fa-IR")} مشتری
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage((current) => Math.max(1, current - 1))}
          >
            قبلی
          </Button>
          <span className="min-w-20 text-center text-xs text-gray-500 dark:text-gray-400">
            صفحه {page.toLocaleString("fa-IR")} از{" "}
            {Math.max(1, meta.totalPages || 1).toLocaleString("fa-IR")}
          </span>
          <Button
            variant="secondary"
            size="sm"
            disabled={page >= Math.max(1, meta.totalPages || 1)}
            onClick={() =>
              setPage((current) =>
                Math.min(Math.max(1, meta.totalPages || 1), current + 1),
              )
            }
          >
            بعدی
          </Button>
        </div>
      </footer>
    </section>
  );
}
