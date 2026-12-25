"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { Building2, Pencil, Plus, Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import Checkbox from "@/components/ui/Checkbox";
import InputField from "@/components/ui/InputField";
import Modal from "@/components/ui/Modal";
import { toast } from "@/components/ui/Toast";

type ShippingCompany = {
  id: string;
  name: string;
  address: string | null;
  phone: string | null;
  responsiblePerson: string | null;
  isActive: boolean;
  sortOrder: number;
};

type FormErrors = Partial<
  Record<"name" | "phone" | "responsiblePerson" | "address", string>
>;

const emptyForm = {
  name: "",
  address: "",
  phone: "",
  responsiblePerson: "",
  isActive: true,
};

const normalizeDigits = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));

const normalizeIranPhone = (value: string) => {
  let phone = normalizeDigits(value).replace(/[^\d+]/g, "");

  if (phone.startsWith("+98")) {
    phone = `0${phone.slice(3)}`;
  } else if (phone.startsWith("0098")) {
    phone = `0${phone.slice(4)}`;
  } else {
    phone = phone.replace(/\D/g, "");
  }

  return phone.slice(0, 11);
};

const validateForm = (form: typeof emptyForm): FormErrors => {
  const errors: FormErrors = {};
  const name = form.name.trim();
  const phone = form.phone.trim();
  const responsiblePerson = form.responsiblePerson.trim();
  const address = form.address.trim();

  if (!name) {
    errors.name = "نام شرکت باربری الزامی است.";
  } else if (name.length < 2) {
    errors.name = "نام شرکت باید حداقل ۲ کاراکتر باشد.";
  } else if (name.length > 150) {
    errors.name = "نام شرکت نمی‌تواند بیشتر از ۱۵۰ کاراکتر باشد.";
  }

  if (phone && !/^0\d{10}$/.test(phone)) {
    errors.phone =
      "شماره تماس باید ۱۱ رقم باشد و با ۰ شروع شود؛ مثل 09121234567 یا 03512345678.";
  }

  if (responsiblePerson.length > 120) {
    errors.responsiblePerson =
      "نام شخص مسئول نمی‌تواند بیشتر از ۱۲۰ کاراکتر باشد.";
  }

  if (address.length > 500) {
    errors.address = "آدرس نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد.";
  }

  return errors;
};

async function parseResponse(response: Response) {
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.message || data?.error || "انجام عملیات با خطا مواجه شد");
  return data;
}

export default function ShippingCompaniesPage() {
  const [items, setItems] = useState<ShippingCompany[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ShippingCompany | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [deleteTarget, setDeleteTarget] = useState<ShippingCompany | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/admin-definitions?resource=shipping-companies&includeInactive=true", { cache: "no-store" });
      const data = await parseResponse(response);
      setItems(Array.isArray(data) ? data : []);
    } catch (error) {
      toast.error("خطا در دریافت اطلاعات", error instanceof Error ? error.message : undefined);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => void loadData(), [loadData]);

  function openCreate() {
    setEditing(null);
    setForm(emptyForm);
    setFormErrors({});
    setModalOpen(true);
  }

  function openEdit(item: ShippingCompany) {
    setEditing(item);
    setForm({
      name: item.name,
      address: item.address || "",
      phone: item.phone || "",
      responsiblePerson: item.responsiblePerson || "",
      isActive: item.isActive,
    });
    setFormErrors({});
    setModalOpen(true);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();

    const errors = validateForm(form);
    setFormErrors(errors);

    if (Object.keys(errors).length) {
      toast.warning(
        "اطلاعات فرم معتبر نیست",
        "فیلدهای مشخص‌شده را بررسی کنید.",
      );
      return;
    }

    setSaving(true);
    try {
      const query = new URLSearchParams({ resource: "shipping-companies" });
      if (editing) query.set("id", editing.id);
      await parseResponse(await fetch(`/api/admin-definitions?${query}`, {
        method: editing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          address: form.address.trim() || null,
          phone: form.phone.trim() ? normalizeIranPhone(form.phone) : null,
          responsiblePerson: form.responsiblePerson.trim() || null,
          isActive: form.isActive,
        }),
      }));
      setModalOpen(false);
      toast.success(editing ? "شرکت باربری ویرایش شد" : "شرکت باربری ثبت شد");
      await loadData();
    } catch (error) {
      toast.error("ذخیره انجام نشد", error instanceof Error ? error.message : undefined);
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const query = new URLSearchParams({ resource: "shipping-companies", id: deleteTarget.id });
      await parseResponse(await fetch(`/api/admin-definitions?${query}`, { method: "DELETE" }));
      toast.success("شرکت باربری حذف شد");
      setDeleteTarget(null);
      await loadData();
    } catch (error) {
      toast.error("حذف انجام نشد", error instanceof Error ? error.message : undefined);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <main dir="rtl" className="min-h-screen p-4 sm:p-6">
      <div className="mx-auto max-w-[1180px] space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="text-sm font-medium text-[#3b82f6]">عملیات</p><h1 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">شرکت‌های باربری</h1><p className="mt-1 text-sm text-gray-500 dark:text-gray-400">اطلاعات شرکت‌های باربری مورد استفاده مجموعه را مدیریت کنید.</p></div>
          <Button type="button" variant="primary" size="lg" icon={Plus} onClick={openCreate}>افزودن شرکت باربری</Button>
        </div>
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          {loading ? <div className="flex min-h-64 items-center justify-center"><Button loading variant="ghost" disabled>در حال دریافت اطلاعات</Button></div> : (
            <div className="overflow-x-auto"><table className="w-full min-w-[850px] text-right text-sm">
              <thead className="bg-gray-50 text-gray-500 dark:bg-[#111] dark:text-gray-400"><tr><th className="px-5 py-3 font-medium">نام شرکت</th><th className="px-5 py-3 font-medium">شماره تماس</th><th className="px-5 py-3 font-medium">شخص مسئول</th><th className="px-5 py-3 font-medium">آدرس</th><th className="px-5 py-3 font-medium">وضعیت</th><th className="px-5 py-3 font-medium">عملیات</th></tr></thead>
              <tbody className="divide-y divide-gray-100 dark:divide-[#1e1e1e]">
                {items.length === 0 ? <tr><td colSpan={6} className="px-5 py-12 text-center text-gray-500">هنوز شرکت باربری ثبت نشده است.</td></tr> : items.map((item) => (
                  <tr key={item.id}><td className="px-5 py-4 font-semibold text-gray-900 dark:text-white">{item.name}</td><td className="px-5 py-4 text-gray-600 dark:text-gray-300">{item.phone || "—"}</td><td className="px-5 py-4 text-gray-600 dark:text-gray-300">{item.responsiblePerson || "—"}</td><td className="max-w-[320px] px-5 py-4 text-gray-600 dark:text-gray-300">{item.address || "—"}</td><td className="px-5 py-4"><StatusBadge active={item.isActive} /></td><td className="px-5 py-4"><div className="flex items-center gap-2"><Button type="button" variant="ghost" size="icon" hideIcon onClick={() => openEdit(item)} aria-label="ویرایش"><Pencil size={17} /></Button><Button type="button" variant="danger" size="icon" hideIcon onClick={() => setDeleteTarget(item)} aria-label="حذف"><Trash2 size={17} /></Button></div></td></tr>
                ))}
              </tbody>
            </table></div>
          )}
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "ویرایش شرکت باربری" : "افزودن شرکت باربری"} type="info" showButtons={false} disabled={saving} isLoading={saving} size="lg">
        <form onSubmit={submit} className="space-y-4" dir="rtl">
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400"><Building2 size={18} className="text-[#3b82f6]" />اطلاعات شرکت باربری</div>
          <div className="grid gap-4 sm:grid-cols-2">
            <InputField
              label="نام شرکت"
              required
              maxLength={150}
              value={form.name}
              error={formErrors.name}
              onChange={(event) => {
                setForm((current) => ({
                  ...current,
                  name: event.target.value,
                }));
                setFormErrors((current) => ({
                  ...current,
                  name: undefined,
                }));
              }}
              disabled={saving}
            />

            <InputField
              label="شماره تماس / موبایل"
              value={form.phone}
              error={formErrors.phone}
              hint="۱۱ رقم با صفر ابتدایی؛ اعداد فارسی و +98 نیز اصلاح می‌شوند."
              inputMode="tel"
              maxLength={11}
              placeholder="09121234567"
              onChange={(event) => {
                setForm((current) => ({
                  ...current,
                  phone: normalizeIranPhone(event.target.value),
                }));
                setFormErrors((current) => ({
                  ...current,
                  phone: undefined,
                }));
              }}
              dir="ltr"
              disabled={saving}
            />

            <InputField
              label="شخص مسئول"
              value={form.responsiblePerson}
              maxLength={120}
              error={formErrors.responsiblePerson}
              onChange={(event) => {
                setForm((current) => ({
                  ...current,
                  responsiblePerson: event.target.value,
                }));
                setFormErrors((current) => ({
                  ...current,
                  responsiblePerson: undefined,
                }));
              }}
              disabled={saving}
            />

            <InputField
              label="آدرس"
              value={form.address}
              maxLength={500}
              error={formErrors.address}
              onChange={(event) => {
                setForm((current) => ({
                  ...current,
                  address: event.target.value,
                }));
                setFormErrors((current) => ({
                  ...current,
                  address: undefined,
                }));
              }}
              disabled={saving}
            />
          </div>
          <Checkbox checked={form.isActive} onChange={(checked) => setForm((current) => ({ ...current, isActive: checked }))} label="شرکت فعال باشد" description="شرکت‌های غیرفعال در انتخاب‌های جدید نمایش داده نمی‌شوند." disabled={saving} />
          <div className="flex justify-end gap-3 border-t border-gray-200 pt-4 dark:border-[#1e1e1e]/50"><Button type="submit" variant="primary" loading={saving} disabled={saving}>ذخیره</Button><Button type="button" variant="secondary" disabled={saving} onClick={() => setModalOpen(false)}>انصراف</Button></div>
        </form>
      </Modal>
      <Modal isOpen={deleteTarget !== null} onClose={() => setDeleteTarget(null)} title="تأیید حذف" type="error" confirmText="حذف" cancelText="انصراف" onConfirm={() => void confirmDelete()} onCancel={() => setDeleteTarget(null)} isLoading={deleting} disabled={deleting}><p className="text-sm leading-7 text-gray-700 dark:text-gray-300" dir="rtl">{deleteTarget ? `آیا از حذف شرکت «${deleteTarget.name}» اطمینان دارید؟` : ""}</p></Modal>
    </main>
  );
}

function StatusBadge({ active }: { active: boolean }) {
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${active ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300" : "bg-gray-100 text-gray-600 dark:bg-[#222] dark:text-gray-400"}`}>{active ? "فعال" : "غیرفعال"}</span>;
}
