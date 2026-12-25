"use client";

import Button from "@/components/ui/Button";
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
import { Loader2, RefreshCw, Search, UserCog, UsersRound } from "lucide-react";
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

export default function CustomerAssignmentPage() {
  const [rows, setRows] = useState<AdminCustomer[]>([]);
  const [meta, setMeta] = useState<AdminCustomerMeta>(emptyMeta);
  const [options, setOptions] = useState<AdminCustomerOptions>(emptyOptions);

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

  const [selectedCustomer, setSelectedCustomer] =
    useState<AdminCustomer | null>(null);
  const [targetUserId, setTargetUserId] = useState("");
  const [saving, setSaving] = useState(false);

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
      } catch (reason) {
        setRows([]);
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
  }, [searchQuery, assignedUserId, assignment]);

  const openAssignment = (customer: AdminCustomer) => {
    setSelectedCustomer(customer);
    setTargetUserId(customer.assignedUserId || "");
  };

  const closeAssignment = () => {
    if (saving) return;
    setSelectedCustomer(null);
    setTargetUserId("");
  };

  const saveAssignment = async () => {
    if (!selectedCustomer) return;

    if (targetUserId === (selectedCustomer.assignedUserId || "")) {
      closeAssignment();
      return;
    }

    try {
      setSaving(true);

      const result = await adminCustomersApi.assign(
        selectedCustomer.id,
        targetUserId || null,
      );

      toast.success("تخصیص مشتری بروزرسانی شد", result.message || undefined);

      setSelectedCustomer(null);
      setTargetUserId("");
      await load(true);
    } catch (reason) {
      toast.error(
        "تخصیص مشتری انجام نشد",
        reason instanceof Error ? reason.message : undefined,
      );
    } finally {
      setSaving(false);
    }
  };

  const selectedTargetName =
    targetOptions.find((item) => item.value === targetUserId)?.label ||
    "بدون تخصیص";

  const totalPages = Math.max(1, meta.totalPages || 1);

  return (
    <main className="min-h-screen p-4 sm:p-6">
      <div className="mx-auto max-w-[1400px]">
        <div className="overflow-visible rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          <div className="flex flex-col gap-4 border-b border-gray-200 px-6 py-5 sm:flex-row sm:items-center sm:justify-between dark:border-[#1e1e1e]/50">
            <div>
              <div className="flex items-center gap-2">
                <UserCog size={20} className="text-[#3b82f6]" />
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  تخصیص مشتری
                </h1>
              </div>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                کارمند فروش مسئول هر مشتری را از طریق عملیات هر ردیف تغییر دهید.
              </p>
            </div>

            <Button
              href="/customers/bulk-assignment"
              variant="secondary"
              icon={UsersRound}
            >
              تخصیص تجمعی مشتریان
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-3 border-b border-gray-200 px-6 py-4 lg:grid-cols-[220px_220px_minmax(320px,1fr)_auto] dark:border-[#1e1e1e]/50">
            <CustomDropdown
              options={employeeFilterOptions}
              value={assignedUserId}
              onChange={setAssignedUserId}
              placeholder="کارمند فروش"
              disabled={optionsLoading}
            />

            <CustomDropdown
              options={assignmentOptions}
              value={assignment}
              onChange={(value) =>
                setAssignment(value as "" | "assigned" | "unassigned")
              }
              placeholder="وضعیت تخصیص"
              searchable={false}
            />

            <div className="flex min-w-0 items-center gap-2">
              <div className="relative h-[42px] min-w-0 flex-1">
                <input
                  value={q}
                  onChange={(event) => setQ(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      setSearchQuery(q.trim());
                    }
                  }}
                  placeholder="جستجو با نام یا موبایل مشتری..."
                  className="h-full w-full rounded-xl border border-gray-200 bg-white px-3 pr-10 text-[13px] text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
                />
                <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              </div>

              <Button icon={Search} onClick={() => setSearchQuery(q.trim())}>
                جستجو
              </Button>
            </div>

            <Button
              variant="secondary"
              icon={RefreshCw}
              loading={refreshing}
              onClick={() => void load(true)}
            >
              بروزرسانی
            </Button>
          </div>

          <div className="relative overflow-x-auto">
            {loading ? (
              <div className="flex min-h-72 items-center justify-center">
                <Loader2 className="h-7 w-7 animate-spin text-[#3b82f6]" />
              </div>
            ) : (
              <table className="w-full min-w-[920px] table-fixed border-collapse">
                <colgroup>
                  <col className="w-[29%]" />
                  <col className="w-[18%]" />
                  <col className="w-[25%]" />
                  <col className="w-[16%]" />
                  <col className="w-[12%]" />
                </colgroup>

                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50 text-[13px] dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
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
                      وضعیت تخصیص
                    </th>
                    <th className="px-4 py-3 text-center font-medium text-gray-600 dark:text-gray-400">
                      عملیات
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
                        className="border-b border-gray-100 transition-colors hover:bg-gray-50 dark:border-[#1e1e1e]/50 dark:hover:bg-[#1e1e1e]/30"
                      >
                        <td className="px-4 py-3">
                          <div className="truncate text-xs font-bold text-gray-900 dark:text-white">
                            {customer.fullName || "بدون نام"}
                          </div>
                          <div className="mt-1 truncate text-[10px] text-gray-400">
                            {customer.code || "—"}
                          </div>
                        </td>

                        <td
                          dir="ltr"
                          className="px-4 py-3 text-right text-xs tabular-nums text-gray-600 dark:text-gray-400"
                        >
                          {customer.mobile || customer.phone || "—"}
                        </td>

                        <td className="px-4 py-3">
                          {customer.assignedEmployee ? (
                            <div className="min-w-0">
                              <div className="truncate text-xs font-bold text-gray-800 dark:text-gray-200">
                                {customer.assignedEmployee.fullName}
                              </div>
                              <div className="mt-1 truncate text-[10px] text-gray-400">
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
                            className={`inline-flex rounded-full border px-2 py-1 text-[11px] font-medium ${
                              customer.assignedEmployee
                                ? "border-blue-300/40 bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                                : "border-amber-300/40 bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400"
                            }`}
                          >
                            {customer.assignedEmployee
                              ? "تخصیص داده شده"
                              : "بدون تخصیص"}
                          </span>
                        </td>

                        <td className="px-4 py-3 text-center">
                          <Button
                            size="sm"
                            variant={
                              customer.assignedEmployee
                                ? "secondary"
                                : "primary"
                            }
                            icon={UserCog}
                            onClick={() => openAssignment(customer)}
                          >
                            {customer.assignedEmployee ? "تغییر" : "تخصیص"}
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>

          <div className="flex flex-col gap-3 border-t border-gray-200 px-6 py-4 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between dark:border-[#1e1e1e]/50 dark:text-gray-400">
            <span>
              مجموع {Number(meta.total || 0).toLocaleString("fa-IR")} مشتری
            </span>

            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="secondary"
                disabled={page <= 1}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
              >
                قبلی
              </Button>

              <span className="min-w-20 text-center">
                صفحه {page.toLocaleString("fa-IR")} از{" "}
                {totalPages.toLocaleString("fa-IR")}
              </span>

              <Button
                size="sm"
                variant="secondary"
                disabled={page >= totalPages}
                onClick={() =>
                  setPage((current) => Math.min(totalPages, current + 1))
                }
              >
                بعدی
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={!!selectedCustomer}
        onClose={closeAssignment}
        title="تخصیص مشتری"
        type="info"
        confirmText="ثبت تخصیص"
        cancelText="انصراف"
        onConfirm={() => void saveAssignment()}
        onCancel={closeAssignment}
        isLoading={saving}
        disabled={saving}
        size="md"
      >
        {selectedCustomer ? (
          <div dir="rtl" className="space-y-5">
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-[#2a2a2a] dark:bg-[#101010]">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">
                    مشتری
                  </div>
                  <div className="mt-1 text-sm font-bold text-gray-900 dark:text-white">
                    {selectedCustomer.fullName}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">
                    موبایل
                  </div>
                  <div
                    dir="ltr"
                    className="mt-1 w-fit text-sm text-gray-800 dark:text-gray-200"
                  >
                    {selectedCustomer.mobile || selectedCustomer.phone || "—"}
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">
                    کارمند فروش فعلی
                  </div>
                  <div className="mt-1 text-sm font-bold text-gray-900 dark:text-white">
                    {selectedCustomer.assignedEmployee?.fullName ||
                      "بدون تخصیص"}
                  </div>
                </div>
              </div>
            </div>

            <CustomDropdown
              label="کارمند فروش جدید"
              options={targetOptions}
              value={targetUserId}
              onChange={setTargetUserId}
              placeholder="انتخاب کارمند فروش"
              disabled={optionsLoading || saving}
              searchable
            />

            <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs leading-6 text-blue-700 dark:border-blue-900/50 dark:bg-blue-900/10 dark:text-blue-300">
              تخصیص جدید: <strong>{selectedTargetName}</strong>
            </div>
          </div>
        ) : null}
      </Modal>
    </main>
  );
}
