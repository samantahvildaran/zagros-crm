"use client";

import Button from "@/components/ui/Button";
import Checkbox from "@/components/ui/Checkbox";
import CustomDropdown, {
  type DropdownOption,
} from "@/components/ui/CustomDropdown";
import Modal from "@/components/ui/Modal";
import { toast } from "@/components/ui/Toast";
import {
  adminCustomersApi,
  type AdminCustomer,
  type AdminCustomerMeta,
  type AdminCustomerOptions,
} from "@/lib/admin-customers-api";
import { Loader2, RefreshCw, Search, UsersRound } from "lucide-react";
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

const assignmentOptions: DropdownOption[] = [
  { value: "", label: "وضعیت تخصیص: همه" },
  { value: "assigned", label: "تخصیص داده شده" },
  { value: "unassigned", label: "بدون تخصیص" },
];

export default function BulkAssignmentPage() {
  const [rows, setRows] = useState<AdminCustomer[]>([]);
  const [meta, setMeta] = useState<AdminCustomerMeta>(emptyMeta);
  const [options, setOptions] = useState<AdminCustomerOptions>(emptyOptions);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const [targetUserId, setTargetUserId] = useState("");
  const [q, setQ] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [assignedUserId, setAssignedUserId] = useState("");
  const [assignment, setAssignment] = useState<"" | "assigned" | "unassigned">(
    "",
  );
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [optionsLoading, setOptionsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    adminCustomersApi
      .options()
      .then(setOptions)
      .catch((reason: unknown) => {
        toast.error(
          "خطا در دریافت کارمندان فروش",
          reason instanceof Error ? reason.message : undefined,
        );
      })
      .finally(() => setOptionsLoading(false));
  }, []);

  const employeeFilterOptions = useMemo<DropdownOption[]>(
    () => [
      { value: "", label: "کارمند فروش: همه" },
      ...options.salesEmployees.map((employee) => ({
        value: employee.id,
        label: employee.fullName,
      })),
    ],
    [options.salesEmployees],
  );

  const targetOptions = useMemo<DropdownOption[]>(
    () => [
      { value: "", label: "بدون تخصیص" },
      ...options.salesEmployees.map((employee) => ({
        value: employee.id,
        label: employee.fullName,
      })),
    ],
    [options.salesEmployees],
  );

  const load = useCallback(
    async (soft = false) => {
      try {
        soft ? setRefreshing(true) : setLoading(true);

        const result = await adminCustomersApi.list({
          page,
          limit: PAGE_SIZE,
          q: searchQuery,
          assignedUserId,
          assignment,
          sortKey: "createdAt",
          sortDir: "desc",
        });

        setRows(Array.isArray(result.data) ? result.data : []);
        setMeta(result.meta || emptyMeta);
        setSelected(new Set());
      } catch (reason) {
        setRows([]);
        setSelected(new Set());
        toast.error(
          "خطا در دریافت مشتریان",
          reason instanceof Error ? reason.message : undefined,
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [page, searchQuery, assignedUserId, assignment],
  );

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    setPage(1);
    setSelected(new Set());
  }, [searchQuery, assignedUserId, assignment]);

  const allSelected =
    rows.length > 0 && rows.every((row) => selected.has(row.id));

  const toggleAll = (checked: boolean) => {
    setSelected(checked ? new Set(rows.map((row) => row.id)) : new Set());
  };

  const toggleOne = (id: string, checked: boolean) => {
    setSelected((current) => {
      const next = new Set(current);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const applyBulkAssignment = async () => {
    const customerIds = Array.from(selected);

    if (customerIds.length === 0) {
      toast.warning("حداقل یک مشتری را انتخاب کنید");
      return;
    }

    try {
      setSaving(true);

      const result = await adminCustomersApi.bulkAssign(
        customerIds,
        targetUserId || null,
      );

      toast.success("تخصیص تجمعی انجام شد", result.message || undefined);
      setConfirmOpen(false);
      await load(true);
    } catch (reason) {
      toast.error(
        "تخصیص تجمعی انجام نشد",
        reason instanceof Error ? reason.message : undefined,
      );
    } finally {
      setSaving(false);
    }
  };

  const targetName =
    targetOptions.find((item) => item.value === targetUserId)?.label ||
    "بدون تخصیص";

  return (
    <main className="min-h-screen p-4 sm:p-6">
      <div className="mx-auto max-w-[1400px] space-y-4">
        <div className="overflow-visible rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          <div className="flex flex-col gap-4 border-b border-gray-200 px-6 py-5 sm:flex-row sm:items-center sm:justify-between dark:border-[#1e1e1e]/50">
            <div>
              <div className="flex items-center gap-2">
                <UsersRound size={20} className="text-[#3b82f6]" />
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  تخصیص تجمعی مشتریان
                </h1>
              </div>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                مشتریان را انتخاب و در یک عملیات به کارمند فروش مقصد منتقل کنید.
              </p>
            </div>

            <Button href="/customers/assignment" variant="secondary">
              تخصیص تکی
            </Button>
          </div>

          <div className="border-b border-gray-200 px-6 py-4 dark:border-[#1e1e1e]/50">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_320px_auto] md:items-end">
              <div>
                <div className="text-sm font-bold text-gray-900 dark:text-white">
                  {selected.size.toLocaleString("fa-IR")} مشتری انتخاب شده
                </div>
                <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  انتخاب‌ها مربوط به همین صفحه از نتایج است.
                </div>
              </div>

              <CustomDropdown
                label="کارمند فروش مقصد"
                options={targetOptions}
                value={targetUserId}
                onChange={setTargetUserId}
                disabled={optionsLoading || saving}
              />

              <Button
                disabled={selected.size === 0}
                loading={saving}
                onClick={() => setConfirmOpen(true)}
              >
                اعمال تخصیص
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-b border-gray-200 px-6 py-4 dark:border-[#1e1e1e]/50">
            <div className="w-56">
              <CustomDropdown
                options={employeeFilterOptions}
                value={assignedUserId}
                onChange={setAssignedUserId}
                disabled={optionsLoading}
              />
            </div>

            <div className="w-52">
              <CustomDropdown
                options={assignmentOptions}
                value={assignment}
                onChange={(value) =>
                  setAssignment(value as "" | "assigned" | "unassigned")
                }
                searchable={false}
              />
            </div>

            <div className="flex min-w-[300px] flex-1 items-center gap-2">
              <div className="relative h-[42px] flex-1">
                <input
                  value={q}
                  onChange={(event) => setQ(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      setSearchQuery(q.trim());
                    }
                  }}
                  placeholder="جستجوی مشتری..."
                  className="h-full w-full rounded-xl border border-gray-200 bg-white px-3 pr-10 text-[13px] text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
                />
                <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              </div>

              <Button icon={Search} onClick={() => setSearchQuery(q.trim())}>
                جستجو
              </Button>

              <Button
                variant="secondary"
                icon={RefreshCw}
                loading={refreshing}
                onClick={() => void load(true)}
              >
                بروزرسانی
              </Button>
            </div>
          </div>

          <div className="relative overflow-x-auto">
            {loading ? (
              <div className="flex min-h-72 items-center justify-center">
                <Loader2 className="h-7 w-7 animate-spin text-[#3b82f6]" />
              </div>
            ) : (
              <>
                <div className="border-b border-gray-200 px-4 py-2 dark:border-[#1e1e1e]/50">
                  <Checkbox
                    checked={allSelected}
                    onChange={toggleAll}
                    label="انتخاب همه مشتریان این صفحه"
                    size="sm"
                  />
                </div>

                <table className="w-full min-w-[850px] border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50 text-[13px] dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
                      <th className="w-20 px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                        انتخاب
                      </th>
                      <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                        مشتری
                      </th>
                      <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                        موبایل
                      </th>
                      <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                        کارمند فروش فعلی
                      </th>
                      <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                        وضعیت
                      </th>
                    </tr>
                  </thead>

                  <tbody className="text-[13px]">
                    {rows.length === 0 ? (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-6 py-12 text-center text-gray-500"
                        >
                          هیچ مشتری یافت نشد
                        </td>
                      </tr>
                    ) : (
                      rows.map((customer) => (
                        <tr
                          key={customer.id}
                          className={`border-b border-gray-100 transition-colors dark:border-[#1e1e1e]/50 ${
                            selected.has(customer.id)
                              ? "bg-blue-50/60 dark:bg-blue-900/10"
                              : "hover:bg-gray-50 dark:hover:bg-[#1e1e1e]/30"
                          }`}
                        >
                          <td className="px-2 py-1">
                            <Checkbox
                              checked={selected.has(customer.id)}
                              onChange={(checked) =>
                                toggleOne(customer.id, checked)
                              }
                              size="sm"
                            />
                          </td>

                          <td className="px-4 py-3">
                            <div className="text-xs font-bold text-gray-900 dark:text-white">
                              {customer.fullName}
                            </div>
                            <div className="mt-1 text-[10px] text-gray-400">
                              {customer.code}
                            </div>
                          </td>

                          <td
                            dir="ltr"
                            className="px-4 py-3 text-right text-xs text-gray-600 dark:text-gray-400"
                          >
                            {customer.mobile || customer.phone}
                          </td>

                          <td className="px-4 py-3">
                            {customer.assignedEmployee ? (
                              <div>
                                <div className="text-xs font-bold text-gray-800 dark:text-gray-200">
                                  {customer.assignedEmployee.fullName}
                                </div>
                                <div className="mt-1 text-[10px] text-gray-400">
                                  {customer.assignedEmployee.jobTitle ||
                                    customer.assignedEmployee.mobile}
                                </div>
                              </div>
                            ) : (
                              <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
                                بدون تخصیص
                              </span>
                            )}
                          </td>

                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                                customer.isActive
                                  ? "border-emerald-300/40 bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400"
                                  : "border-red-300/40 bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400"
                              }`}
                            >
                              {customer.isActive ? "فعال" : "غیرفعال"}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-gray-200 px-6 py-4 text-xs text-gray-500 dark:border-[#1e1e1e]/50 dark:text-gray-400">
            <span>
              مجموع {Number(meta.total || 0).toLocaleString("fa-IR")} مشتری
            </span>

            <div className="flex gap-2">
              <Button
                size="sm"
                variant="secondary"
                disabled={page <= 1}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
              >
                قبلی
              </Button>
              <Button
                size="sm"
                variant="secondary"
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
          </div>
        </div>
      </div>

      <Modal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="تأیید تخصیص تجمعی"
        type="warning"
        confirmText="تأیید تخصیص"
        cancelText="انصراف"
        onConfirm={applyBulkAssignment}
        onCancel={() => setConfirmOpen(false)}
        isLoading={saving}
        disabled={saving}
      >
        <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
          <p>
            تعداد <strong>{selected.size.toLocaleString("fa-IR")}</strong> مشتری
            انتخاب شده است.
          </p>
          <p>
            کارمند فروش مقصد: <strong>{targetName}</strong>
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            با تأیید این عملیات، مسئول فروش تمام مشتریان انتخاب‌شده به‌صورت یکجا
            تغییر می‌کند.
          </p>
        </div>
      </Modal>
    </main>
  );
}
