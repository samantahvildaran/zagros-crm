"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2, Truck } from "lucide-react";
import Button from "@/components/ui/Button";
import InputField from "@/components/ui/InputField";
import Modal from "@/components/ui/Modal";
import { toast } from "@/components/ui/Toast";

type WarehouseRow = {
  id: number;
  name: string;
  address: string;
  phone: string;
  managerName: string;
  managerPhone: string;
};

type WarehouseForm = Omit<WarehouseRow, "id">;

const emptyForm: WarehouseForm = {
  name: "",
  address: "",
  phone: "",
  managerName: "",
  managerPhone: "",
};

const records = <T,>(value: unknown): T[] =>
  Array.isArray(value) ? (value as T[]) : ((value as any)?.data || []);

const secondaryButtonClass =
  "!border-gray-300 !bg-white !text-gray-700 hover:!border-blue-300 hover:!bg-blue-50 hover:!text-blue-700 dark:!border-[#3a3a3a] dark:!bg-[#242424] dark:!text-gray-100 dark:hover:!border-[#4b5563] dark:hover:!bg-[#26364d] dark:hover:!text-blue-300";

const digitsOnly = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/\D/g, "")
    .slice(0, 11);

const phoneError = (value: string, label: string) => {
  if (!value.trim()) return `${label} را وارد کنید`;
  if (!/^\d{1,11}$/.test(value)) {
    return `${label} فقط باید شامل عدد و حداکثر ۱۱ رقم باشد`;
  }
  return "";
};

export default function WarehousesPage() {
  const [items, setItems] = useState<WarehouseRow[]>([]);
  const [query, setQuery] = useState("");
  const [form, setForm] = useState<WarehouseForm>(emptyForm);
  const [edit, setEdit] = useState<WarehouseRow | null>(null);
  const [del, setDel] = useState<WarehouseRow | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const response = await fetch("/api/admin-catalog?resource=warehouses", {
      cache: "no-store",
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.message || "دریافت انبارها ناموفق بود");
    }

    setItems(records<WarehouseRow>(data));
  }, []);

  useEffect(() => {
    void load().catch((error: any) =>
      toast.error(
        "خطا در دریافت انبارها",
        error?.message || "اطلاعات دریافت نشد",
      ),
    );
  }, [load]);

  const rows = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("fa-IR");
    if (!normalized) return items;

    return items.filter((item) =>
      [
        item.name,
        item.address,
        item.phone,
        item.managerName,
        item.managerPhone,
      ].some((value) =>
        String(value || "")
          .toLocaleLowerCase("fa-IR")
          .includes(normalized),
      ),
    );
  }, [items, query]);

  const validate = (value: WarehouseForm) => {
    const name = value.name.trim();
    const address = value.address.trim();
    const managerName = value.managerName.trim();

    if (!name) return "نام انبار را وارد کنید";
    if (name.length > 120) return "نام انبار نمی‌تواند بیشتر از ۱۲۰ کاراکتر باشد";

    if (!address) return "آدرس انبار را وارد کنید";
    if (address.length > 500) return "آدرس انبار نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد";

    const warehousePhoneError = phoneError(value.phone, "شماره تماس انبار");
    if (warehousePhoneError) return warehousePhoneError;

    if (!managerName) return "نام مسئول انبار را وارد کنید";
    if (managerName.length > 160) {
      return "نام مسئول انبار نمی‌تواند بیشتر از ۱۶۰ کاراکتر باشد";
    }

    const responsiblePhoneError = phoneError(
      value.managerPhone,
      "شماره مسئول انبار",
    );
    if (responsiblePhoneError) return responsiblePhoneError;

    return "";
  };

  const save = async (mode: "new" | "edit") => {
    const payload: WarehouseForm | null =
      mode === "new"
        ? form
        : edit
          ? {
            name: edit.name,
            address: edit.address,
            phone: edit.phone,
            managerName: edit.managerName,
            managerPhone: edit.managerPhone,
          }
          : null;

    if (!payload) return;

    const error = validate(payload);
    if (error) return toast.warning(error);

    setSaving(true);

    try {
      const response = await fetch(
        mode === "new"
          ? "/api/admin-catalog?resource=warehouses"
          : `/api/admin-catalog?resource=warehouses&id=${edit!.id}`,
        {
          method: mode === "new" ? "POST" : "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: payload.name.trim(),
            address: payload.address.trim(),
            phone: payload.phone.trim(),
            managerName: payload.managerName.trim(),
            managerPhone: payload.managerPhone.trim(),
          }),
        },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "ذخیره انبار انجام نشد");
      }

      setForm(emptyForm);
      setEdit(null);
      setAddOpen(false);
      toast.success(mode === "new" ? "انبار ثبت شد" : "انبار ویرایش شد");
      await load();
    } catch (error: any) {
      toast.error("خطا", error?.message || "ذخیره انبار انجام نشد");
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!del) return;
    setSaving(true);

    try {
      const response = await fetch(
        `/api/admin-catalog?resource=warehouses&id=${del.id}`,
        { method: "DELETE" },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "حذف انبار انجام نشد");
      }

      setDel(null);
      toast.success("انبار حذف شد");
      await load();
    } catch (error: any) {
      toast.error("خطا در حذف", error?.message || "حذف انبار انجام نشد");
    } finally {
      setSaving(false);
    }
  };

  const fields = (
    value: WarehouseForm,
    setValue: (next: WarehouseForm) => void,
  ) => (
    <div className="grid gap-4 md:grid-cols-2">
      <InputField
        label="نام انبار"
        value={value.name}
        maxLength={120}
        onChange={(event) => setValue({ ...value, name: event.target.value })}
        disabled={saving}
      />
      <InputField
        label="شماره تماس انبار"
        type="tel"
        dir="ltr"
        inputMode="numeric"
        maxLength={11}
        value={value.phone}
        onChange={(event) =>
          setValue({ ...value, phone: digitsOnly(event.target.value) })
        }
        disabled={saving}
      />
      <InputField
        label="مسئول انبار"
        value={value.managerName}
        maxLength={160}
        onChange={(event) =>
          setValue({ ...value, managerName: event.target.value })
        }
        disabled={saving}
      />
      <InputField
        label="شماره مسئول انبار"
        type="tel"
        dir="ltr"
        inputMode="numeric"
        maxLength={11}
        value={value.managerPhone}
        onChange={(event) =>
          setValue({
            ...value,
            managerPhone: digitsOnly(event.target.value),
          })
        }
        disabled={saving}
      />
      <div className="md:col-span-2">
        <InputField
          label="آدرس"
          value={value.address}
          maxLength={500}
          onChange={(event) =>
            setValue({ ...value, address: event.target.value })
          }
          disabled={saving}
        />
      </div>
    </div>
  );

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
                <Truck size={20} />
              </span>
              <div>
                <h1 className="text-xl font-bold">مدیریت انبارها</h1>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  تعریف مشخصات انبار، اطلاعات تماس و مسئول انبار
                </p>
              </div>
            </div>

            <Button
              size="md"
              icon={Plus}
              onClick={() => {
                setForm(emptyForm);
                setAddOpen(true);
              }}
            >
              افزودن انبار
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
                placeholder="جستجو در انبارها..."
                className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-3 pr-10 text-sm outline-none focus:border-blue-500 dark:border-[#3a3a3a] dark:bg-[#0b0b0b]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-right text-sm">
              <thead className="bg-gray-100 text-gray-700 dark:bg-[#090909] dark:text-gray-300">
                <tr>
                  <th className="p-4">نام انبار</th>
                  <th className="p-4">آدرس</th>
                  <th className="w-40 p-4">تماس انبار</th>
                  <th className="w-44 p-4">مسئول انبار</th>
                  <th className="w-40 p-4">تماس مسئول</th>
                  <th className="w-52 p-4">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {rows.length ? (
                  rows.map((item) => (
                    <tr
                      key={item.id}
                      className="border-t border-gray-200 dark:border-[#2b2b2b]"
                    >
                      <td className="p-4 font-medium">{item.name}</td>
                      <td className="max-w-xs truncate p-4" title={item.address}>
                        {item.address}
                      </td>
                      <td className="p-4" dir="ltr">
                        {item.phone}
                      </td>
                      <td className="p-4">{item.managerName}</td>
                      <td className="p-4" dir="ltr">
                        {item.managerPhone}
                      </td>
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
                    <td colSpan={6} className="p-12 text-center text-gray-500">
                      انباری یافت نشد.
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
        title="افزودن انبار"
        confirmText="ثبت"
        onConfirm={() => void save("new")}
        isLoading={saving}
      >
        {fields(form, setForm)}
      </Modal>

      <Modal
        isOpen={!!edit}
        onClose={() => setEdit(null)}
        title="ویرایش انبار"
        confirmText="ذخیره"
        onConfirm={() => void save("edit")}
        isLoading={saving}
      >
        {edit &&
          fields(
            {
              name: edit.name,
              address: edit.address,
              phone: edit.phone,
              managerName: edit.managerName,
              managerPhone: edit.managerPhone,
            },
            (next) => setEdit({ ...edit, ...next }),
          )}
      </Modal>

      <Modal
        isOpen={!!del}
        onClose={() => setDel(null)}
        title="حذف انبار"
        type="warning"
        confirmText="حذف"
        onConfirm={() => void remove()}
        isLoading={saving}
      >
        <p>از حذف انبار «{del?.name}» مطمئن هستید؟</p>
      </Modal>
    </main>
  );
}
