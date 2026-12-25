"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { List, Pencil, Plus, Search, Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import InputField from "@/components/ui/InputField";
import Modal from "@/components/ui/Modal";
import { toast } from "@/components/ui/Toast";

type Category = {
  id: number;
  name: string;
};

const records = <T,>(value: unknown): T[] =>
  Array.isArray(value) ? (value as T[]) : ((value as any)?.data || []);

const secondaryButtonClass =
  "!border-gray-300 !bg-white !text-gray-700 hover:!border-blue-300 hover:!bg-blue-50 hover:!text-blue-700 dark:!border-[#3a3a3a] dark:!bg-[#242424] dark:!text-gray-100 dark:hover:!border-[#4b5563] dark:hover:!bg-[#26364d] dark:hover:!text-blue-300";

export default function ProductCategoriesPage() {
  const [items, setItems] = useState<Category[]>([]);
  const [query, setQuery] = useState("");
  const [name, setName] = useState("");
  const [edit, setEdit] = useState<Category | null>(null);
  const [del, setDel] = useState<Category | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const response = await fetch("/api/admin-catalog?resource=categories", {
      cache: "no-store",
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.message || "دریافت دسته‌بندی‌ها ناموفق بود");
    }

    setItems(records<Category>(data));
  }, []);

  useEffect(() => {
    void load().catch((error: any) =>
      toast.error("خطا در دریافت", error?.message || "اطلاعات دریافت نشد"),
    );
  }, [load]);

  const rows = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("fa-IR");
    if (!normalized) return items;
    return items.filter((item) =>
      item.name.toLocaleLowerCase("fa-IR").includes(normalized),
    );
  }, [items, query]);

  const save = async (mode: "new" | "edit") => {
    const value = mode === "new" ? name : edit?.name;
    if (!value?.trim()) return toast.warning("نام دسته‌بندی را وارد کنید");

    setSaving(true);
    try {
      const response = await fetch(
        mode === "new"
          ? "/api/admin-catalog?resource=categories"
          : `/api/admin-catalog?resource=categories&id=${edit!.id}`,
        {
          method: mode === "new" ? "POST" : "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: value.trim() }),
        },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "ذخیره انجام نشد");
      }

      setName("");
      setEdit(null);
      setAddOpen(false);
      toast.success(
        mode === "new" ? "دسته‌بندی ثبت شد" : "دسته‌بندی ویرایش شد",
      );
      await load();
    } catch (error: any) {
      toast.error("خطا", error?.message || "ذخیره انجام نشد");
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!del) return;
    setSaving(true);

    try {
      const response = await fetch(
        `/api/admin-catalog?resource=categories&id=${del.id}`,
        { method: "DELETE" },
      );
      const data = await response.json();

      if (!response.ok) throw new Error(data?.message || "حذف انجام نشد");

      setDel(null);
      toast.success("دسته‌بندی حذف شد");
      await load();
    } catch (error: any) {
      toast.error("خطا در حذف", error?.message || "حذف انجام نشد");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main
      className="min-h-full bg-gray-50 p-4 text-gray-900 dark:bg-[#0a0a0a] dark:text-gray-100 sm:p-6"
      dir="rtl"
    >
      <div className="mx-auto max-w-6xl">
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#2b2b2b] dark:bg-[#151515]">
          <header className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-[#2b2b2b] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-blue-500/10 p-2 text-blue-500">
                <List size={20} />
              </span>
              <div>
                <h1 className="text-xl font-bold">دسته‌بندی محصولات</h1>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  تعریف دسته‌بندی کالا برای محصولات و قوانین پورسانت
                </p>
              </div>
            </div>

            <Button
              size="md"
              icon={Plus}
              onClick={() => {
                setName("");
                setAddOpen(true);
              }}
            >
              افزودن دسته‌بندی
            </Button>
          </header>

          <div className="border-b border-gray-200 p-5 dark:border-[#2b2b2b]">
            <div className="relative max-w-md">
              <Search
                size={17}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="جستجوی دسته‌بندی..."
                className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-3 pr-10 text-sm outline-none focus:border-blue-500 dark:border-[#3a3a3a] dark:bg-[#0b0b0b]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-right text-sm">
              <thead className="bg-gray-100 text-gray-700 dark:bg-[#090909] dark:text-gray-300">
                <tr>
                  <th className="w-24 p-4">ردیف</th>
                  <th className="p-4">نام دسته‌بندی</th>
                  <th className="w-52 p-4">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {rows.length ? (
                  rows.map((item, index) => (
                    <tr
                      key={item.id}
                      className="border-t border-gray-200 dark:border-[#2b2b2b]"
                    >
                      <td className="p-4 text-gray-500">{index + 1}</td>
                      <td className="p-4 font-medium">{item.name}</td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="secondary"
                            className={secondaryButtonClass}
                            customIcon={Pencil}
                            hideIcon
                            onClick={() => setEdit({ ...item })}
                          >
                            ویرایش
                          </Button>
                          <Button
                            size="sm"
                            variant="danger"
                            customIcon={Trash2}
                            hideIcon
                            onClick={() => setDel(item)}
                          >
                            حذف
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="p-12 text-center text-gray-500">
                      موردی یافت نشد.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <Modal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        title="افزودن دسته‌بندی محصول"
        confirmText="ثبت"
        onConfirm={() => void save("new")}
        isLoading={saving}
      >
        <InputField
          label="نام دسته‌بندی"
          value={name}
          onChange={(event) => setName(event.target.value)}
          disabled={saving}
        />
      </Modal>

      <Modal
        isOpen={!!edit}
        onClose={() => setEdit(null)}
        title="ویرایش دسته‌بندی"
        confirmText="ذخیره"
        onConfirm={() => void save("edit")}
        isLoading={saving}
      >
        {edit && (
          <InputField
            label="نام دسته‌بندی"
            value={edit.name}
            onChange={(event) =>
              setEdit({ ...edit, name: event.target.value })
            }
            disabled={saving}
          />
        )}
      </Modal>

      <Modal
        isOpen={!!del}
        onClose={() => setDel(null)}
        title="حذف دسته‌بندی"
        type="warning"
        confirmText="حذف"
        onConfirm={() => void remove()}
        isLoading={saving}
      >
        <p>از حذف «{del?.name}» مطمئن هستید؟</p>
      </Modal>
    </main>
  );
}
