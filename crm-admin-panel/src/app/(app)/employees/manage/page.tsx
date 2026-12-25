// app/(app)/employees/manage/page.tsx
"use client";

import Button from "@/components/ui/Button";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  UserRoundPlus,
  Search,
  Edit3,
  Trash2,
  Shield,
  Smartphone,
  Mail,
  Loader2,
  User,
  AlertCircle,
} from "lucide-react";
import { toast } from "@/components/ui/Toast";
import Modal from "@/components/ui/Modal";

interface Employee {
  id: number;
  username: string;
  name: string;
  mobile: string;
  email: string;
  permission_id: number;
  permission_name: string;
  created_at: string;
}

export default function ManageEmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<Employee | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("auth_token");
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"}/employees`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        },
      );
      const data = await res.json();
      if (data.success) {
        setEmployees(data.data || []);
      }
    } catch {
      toast.error("خطا در دریافت اطلاعات کارمندان");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = async () => {
    if (!deleteTarget) return;

    setDeleting(true);
    try {
      const token = localStorage.getItem("auth_token");
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"}/employees/${deleteTarget.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        },
      );
      const data = await res.json();
      if (data.success) {
        toast.success("کارمند با موفقیت حذف شد");
        setDeleteTarget(null);
        fetchEmployees();
      } else {
        toast.error("خطا", data.message || "حذف ناموفق");
      }
    } catch {
      toast.error("خطا در حذف کارمند");
    } finally {
      setDeleting(false);
    }
  };

  const filteredEmployees = employees.filter((emp) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      emp.name?.toLowerCase().includes(q) ||
      emp.username?.toLowerCase().includes(q) ||
      emp.mobile?.includes(q) ||
      emp.email?.toLowerCase().includes(q) ||
      emp.permission_name?.toLowerCase().includes(q)
    );
  });

  if (loading) {
    return (
      <main className="min-h-screen p-4 sm:p-6">
        <div className="flex h-96 items-center justify-center">
          <Loader2 className="h-12 w-12 animate-spin text-[#3b82f6]" />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-4 sm:p-6">
      <div className="mx-auto max-w-[1080px]">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5 dark:border-[#1e1e1e]/50">
            <div className="flex items-center gap-3">
              <Link
                href="/employees/permissions"
                className="rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#3b82f6] dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-[#3b82f6]"
              >
                <ArrowRight size={20} />
              </Link>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                مدیریت کارمندان
              </h1>
            </div>

            <Link
              href="/employees/new"
              className="flex items-center gap-2 rounded-xl bg-[#3b82f6] px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#3b82f6]/25 transition-all hover:bg-[#2563eb] active:scale-[0.98]"
            >
              <UserRoundPlus size={18} />
              <span>افزودن کارمند</span>
            </Link>
          </div>

          {/* Search */}
          <div className="border-b border-gray-200 px-6 py-4 dark:border-[#1e1e1e]/50">
            <div className="relative max-w-md">
              <Search
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجو در کارمندان..."
                className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pr-10 pl-4 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-sm dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
                  <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                    #
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                    نام
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                    نام کاربری
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                    موبایل
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                    ایمیل
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                    سطح دسترسی
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                    عملیات
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {filteredEmployees.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-12 text-center text-gray-500"
                    >
                      هیچ کارمندی یافت نشد
                    </td>
                  </tr>
                ) : (
                  filteredEmployees.map((emp, index) => (
                    <tr
                      key={emp.id}
                      className="border-b border-gray-100 transition-colors hover:bg-gray-50 dark:border-[#1e1e1e]/50 dark:hover:bg-[#1e1e1e]/30"
                    >
                      <td className="px-4 py-3 text-gray-500">{index + 1}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#3b82f6]/10">
                            <User size={16} className="text-[#3b82f6]" />
                          </div>
                          <span className="font-medium text-gray-900 dark:text-white">
                            {emp.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                        {emp.username || "—"}
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                        <div className="flex items-center gap-1">
                          <Smartphone size={14} />
                          {emp.mobile}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                        {emp.email ? (
                          <div className="flex items-center gap-1">
                            <Mail size={14} />
                            {emp.email}
                          </div>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#3b82f6]/30 bg-[#3b82f6]/10 px-2 py-0.5 text-xs font-medium text-[#3b82f6]">
                          <Shield size={12} />
                          {emp.permission_name || "—"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/employees/${emp.id}/edit`}
                            className="flex h-8 w-8 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600 transition-all hover:bg-blue-100 dark:border-blue-500/50 dark:bg-blue-900/20 dark:text-blue-400"
                          >
                            <Edit3 size={14} />
                          </Link>
                          <Button onClick={() => setDeleteTarget(emp)} variant="danger" size="icon" hideIcon className="flex h-8 w-8 items-center justify-center border dark:border-red-500/50 dark:bg-red-900/20 dark:text-red-400">
                            <Trash2 size={14} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 px-6 py-3 text-center text-xs text-gray-500 dark:border-[#1e1e1e]/50 dark:text-gray-400">
            {filteredEmployees.length} کارمند
          </div>
        </div>
      </div>

      {/* 🔥 Delete Modal */}
      <Modal
        isOpen={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        title="حذف کارمند"
        type="error"
        confirmText="حذف"
        cancelText="انصراف"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={deleting}
        disabled={deleting}
      >
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
            <AlertCircle size={20} />
            <span className="font-bold">اخطار!</span>
          </div>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            آیا از حذف <span className="font-bold">{deleteTarget?.name}</span>{" "}
            اطمینان دارید؟
          </p>
          {deleteTarget?.username && (
            <p className="text-xs text-gray-500">
              نام کاربری: {deleteTarget.username}
            </p>
          )}
          <p className="text-xs text-red-500">این عملیات غیرقابل بازگشت است.</p>
        </div>
      </Modal>
    </main>
  );
}
