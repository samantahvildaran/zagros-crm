// app/(app)/employees/permissions/page.tsx
"use client";

import Button from "@/components/ui/Button";
import { FormEvent, useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Shield,
  CheckCircle2,
  Edit3,
  Eye,
  Trash2,
  Save,
  Loader2,
  Search,
  AlertCircle,
} from "lucide-react";
import Modal from "@/components/ui/Modal";
import Checkbox from "@/components/ui/Checkbox";
import { toast } from "@/components/ui/Toast";
import { permissionsApi } from "@/lib/api-client";
import { ADMIN_MENU_PERMISSION_GROUPS } from "@/lib/menu-permissions";

interface Permission {
  id: number;
  name: string;
  menus: string[];
  created_at: string;
}

const allMenus = ADMIN_MENU_PERMISSION_GROUPS.flatMap((group) =>
  group.items.map((item) => ({
    id: item.id,
    name: item.name,
    path: item.path,
    category: group.label,
  })),
);

export default function PermissionsPage() {
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", selectedMenus: [] as string[] });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchMenus, setSearchMenus] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [detailModal, setDetailModal] = useState<Permission | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Permission | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchPermissions = async () => {
    try {
      setLoading(true);
      const result = await permissionsApi.getAll();
      if (result.success && result.data) {
        setPermissions(result.data);
      }
    } catch {
      /* ignore */
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPermissions();
  }, []);

  const filteredMenus = allMenus.filter(
    (menu) =>
      menu.name.includes(searchMenus) || menu.category.includes(searchMenus),
  );

  const handleMenuToggle = (menuId: string) => {
    setForm((prev) => ({
      ...prev,
      selectedMenus: prev.selectedMenus.includes(menuId)
        ? prev.selectedMenus.filter((m) => m !== menuId)
        : [...prev.selectedMenus, menuId],
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim()) {
      toast.warning("فیلد الزامی", "نام سطح دسترسی را وارد کنید");
      return;
    }
    if (form.selectedMenus.length === 0) {
      toast.warning("حداقل یک منو", "حداقل یک منو انتخاب کنید");
      return;
    }

    setIsSubmitting(true);
    try {
      if (editingId) {
        await permissionsApi.update(editingId, {
          name: form.name,
          menus: form.selectedMenus,
        });
        toast.success("سطح دسترسی به‌روزرسانی شد");
      } else {
        await permissionsApi.create({
          name: form.name,
          menus: form.selectedMenus,
        });
        toast.success("سطح دسترسی ثبت شد");
      }
      setForm({ name: "", selectedMenus: [] });
      setEditingId(null);
      fetchPermissions();
    } catch (err: any) {
      toast.error("خطا", err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (permission: Permission) => {
    setEditingId(permission.id);
    setForm({ name: permission.name, selectedMenus: permission.menus });
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;

    setDeleting(true);
    try {
      await permissionsApi.delete(deleteTarget.id);
      toast.success("حذف شد");
      setDeleteTarget(null);
      fetchPermissions();
    } catch (err: any) {
      toast.error("خطا", err.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <main className="min-h-screen p-4 sm:p-6">
      <div className="mx-auto max-w-[1080px]">
        <div className="overflow-visible rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5 dark:border-[#1e1e1e]/50">
            <div className="flex items-center gap-3">
              <Link
                href="/employees/manage"
                className="rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#3b82f6] dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-[#3b82f6]"
              >
                <ArrowRight size={20} />
              </Link>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                مدیریت سطوح دسترسی
              </h1>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 p-6"
            dir="rtl"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  نام سطح دسترسی <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Shield
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={18}
                  />
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-4 pr-10 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
                    placeholder="مثال: مدیر فروش"
                  />
                </div>
              </div>

              <div className="lg:col-span-2">
                <label className="mb-4 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  دسترسی به منوها <span className="text-red-500">*</span> -
                  حداقل 1 مورد
                </label>

                <div className="mb-4 relative">
                  <Search
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={16}
                  />
                  <input
                    type="text"
                    value={searchMenus}
                    onChange={(e) => setSearchMenus(e.target.value)}
                    placeholder="جستجو در منوها..."
                    className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-4 pr-10 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
                  />
                </div>

                <div className="max-h-[300px] overflow-y-auto rounded-xl border border-gray-200 bg-white p-3 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a]">
                  {filteredMenus.map((menu) => (
                    <Checkbox
                      key={menu.id}
                      checked={form.selectedMenus.includes(menu.id)}
                      onChange={() => handleMenuToggle(menu.id)}
                      label={menu.name}
                      description={`${menu.path} • ${menu.category}`}
                    />
                  ))}
                </div>

                {form.selectedMenus.length > 0 && (
                  <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100 dark:bg-[#3b82f6]/10 dark:border-[#3b82f6]/30">
                    <p className="text-sm font-medium text-blue-700 dark:text-[#3b82f6] flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4" />
                      {form.selectedMenus.length} منو انتخاب شده
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="submit"
                disabled={isSubmitting || form.selectedMenus.length === 0}
                className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#3b82f6]/25 transition-all hover:shadow-[#3b82f6]/40 active:scale-[0.98] disabled:opacity-60 ${form.selectedMenus.length === 0 ? "bg-gray-400" : "bg-[#3b82f6] hover:bg-[#2563eb]"}`}
                variant="secondary"
                hideIcon
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    در حال ثبت...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    {editingId ? "بروزرسانی" : "ثبت"} سطح دسترسی
                  </>
                )}
              </Button>
              <Button
                type="button"
                onClick={() => {
                  setForm({ name: "", selectedMenus: [] });
                  setEditingId(null);
                }}
                variant="primary"
                size="lg"
                hideIcon
                className="border px-6 py-3 dark:border-[#1e1e1e]/50 dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-white"
              >
                انصراف
              </Button>
            </div>
          </form>

          {/* Permissions List */}
          <div className="border-t border-gray-200 px-6 py-6 dark:border-[#1e1e1e]/50">
            <h2 className="mb-6 text-lg font-bold text-gray-900 dark:text-white">
              سطوح دسترسی موجود
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50 text-sm dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
                    <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                      نام سطح
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                      تعداد منوها
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                      تاریخ ایجاد
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                      عملیات
                    </th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {permissions.map((permission) => (
                    <tr
                      key={permission.id}
                      className="border-b border-gray-100 hover:bg-gray-50 dark:border-[#1e1e1e]/50 dark:hover:bg-[#1e1e1e]/30"
                    >
                      <td className="px-4 py-4 font-semibold text-gray-900 dark:text-white">
                        {permission.name}
                      </td>
                      <td className="px-4 py-4">
                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800 dark:bg-green-900/30 dark:text-green-300">
                          {permission.menus?.length || 0}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-gray-600 dark:text-gray-400">
                        {new Date(permission.created_at).toLocaleDateString(
                          "fa-IR",
                        )}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <Button
                            onClick={() => setDetailModal(permission)}
                            variant="primary"
                            size="icon"
                            hideIcon
                            className="flex h-9 w-9 items-center justify-center border dark:border-[#1e1e1e]/50 dark:hover:border-gray-500"
                          >
                            <Eye size={16} />
                          </Button>
                          <Button
                            onClick={() => handleEdit(permission)}
                            variant="primary"
                            size="icon"
                            hideIcon
                            className="flex h-9 w-9 items-center justify-center border dark:border-blue-500/50 dark:bg-blue-900/20 dark:text-blue-400"
                          >
                            <Edit3 size={16} />
                          </Button>
                          <Button
                            onClick={() => setDeleteTarget(permission)}
                            variant="danger"
                            size="icon"
                            hideIcon
                            className="flex h-9 w-9 items-center justify-center border dark:border-red-500/50 dark:bg-red-900/20 dark:text-red-400"
                          >
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {detailModal && (
        <Modal
          isOpen={true}
          onClose={() => setDetailModal(null)}
          title={`جزئیات - ${detailModal.name}`}
          type="info"
          size="lg"
        >
          <div className="space-y-4 text-sm">
            <div>
              <span className="font-medium text-gray-700 dark:text-gray-300">
                نام:
              </span>{" "}
              <span className="ml-2 text-gray-900 dark:text-white">
                {detailModal.name}
              </span>
            </div>
            <div>
              <span className="font-medium text-gray-700 dark:text-gray-300">
                تعداد منوها:
              </span>{" "}
              <span className="ml-2 text-gray-900 dark:text-white">
                {detailModal.menus?.length || 0}
              </span>
            </div>
            <div>
              <span className="font-medium text-gray-700 dark:text-gray-300">
                تاریخ:
              </span>{" "}
              <span className="ml-2 text-gray-900 dark:text-white">
                {new Date(detailModal.created_at).toLocaleDateString("fa-IR")}
              </span>
            </div>
            <div>
              <span className="font-medium text-gray-700 dark:text-gray-300">
                منوهای مجاز:
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {detailModal.menus?.map((menuId: string) => {
                  const menu = allMenus.find((m) => m.id === menuId);
                  return (
                    <span
                      key={menuId}
                      className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800 dark:bg-green-900/30 dark:text-green-300"
                    >
                      {menu?.name || menuId}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* 🔥 Delete Modal */}
      <Modal
        isOpen={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        title="حذف سطح دسترسی"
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
            آیا از حذف سطح دسترسی{" "}
            <span className="font-bold">{deleteTarget?.name}</span> اطمینان
            دارید؟
          </p>
          <p className="text-xs text-gray-500">
            تعداد منوهای مجاز: {deleteTarget?.menus?.length || 0}
          </p>
          <p className="text-xs text-red-500">این عملیات غیرقابل بازگشت است.</p>
        </div>
      </Modal>
    </main>
  );
}
