// app/(app)/support/new/page.tsx
"use client";

import Button from "@/components/ui/Button";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Upload,
  X,
  AlertCircle,
  HelpCircle,
  Truck,
  XCircle,
  MoreHorizontal,
  Zap,
  AlertTriangle,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import CustomDropdown, { DropdownOption } from "@/components/ui/CustomDropdown";
import { customersApi, supportApi, SUPPORT_DEPARTMENTS } from "@/lib/api-client";
import { toast } from "@/components/ui/Toast";
import { Building2 } from "lucide-react";

type Priority = "کم" | "متوسط" | "زیاد" | "فوری";

const categoryOptions: DropdownOption[] = [
  { value: "مشکل سفارش", label: "مشکل سفارش", icon: AlertCircle },
  { value: "پیگیری ارسال", label: "پیگیری ارسال", icon: Truck },
  { value: "لغو سفارش", label: "لغو سفارش", icon: XCircle },
  { value: "پرسش عمومی", label: "پرسش عمومی", icon: HelpCircle },
  { value: "سایر", label: "سایر", icon: MoreHorizontal },
];

const departmentOptions: DropdownOption[] = SUPPORT_DEPARTMENTS.map((d) => ({
  value: d,
  label: d,
  icon: Building2,
}));

const priorityOptions: DropdownOption[] = [
  { value: "کم", label: "کم", icon: CheckCircle2 },
  { value: "متوسط", label: "متوسط", icon: AlertTriangle },
  { value: "زیاد", label: "زیاد", icon: AlertCircle },
  { value: "فوری", label: "فوری", icon: Zap },
];

export default function NewTicketPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    category: "پرسش عمومی",
    department: "عمومی",
    priority: "متوسط" as Priority,
    description: "",
    customerId: "",
    customerName: "",
    customerEmail: "",
  });
  const [attachments, setAttachments] = useState<File[]>([]);
  const [customerOptions, setCustomerOptions] = useState<DropdownOption[]>([]);
  const [loadingCustomers, setLoadingCustomers] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // 🔥 Fetch customers for dropdown
  useEffect(() => {
    async function loadCustomers() {
      try {
        setLoadingCustomers(true);
        const result = await customersApi.getAll({ sortDir: "asc" });
        if (result.success && result.data) {
          const options: DropdownOption[] = (result.data as any[]).map(
            (c: any) => ({
              value: String(c.id),
              label: `${c.name} (${c.mobile || ""})`,
            }),
          );
          setCustomerOptions(options);
        }
      } catch {
        /* ignore */
      } finally {
        setLoadingCustomers(false);
      }
    }
    loadCustomers();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAttachments((prev) => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeFile = (index: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  // 🔥 Handle customer selection
  const handleCustomerChange = async (customerId: string) => {
    setForm((prev) => ({ ...prev, customerId }));

    // Fetch customer details for name/email
    try {
      const result = await customersApi.getById(customerId);
      if (result.success && result.data) {
        setForm((prev) => ({
          ...prev,
          customerName: result.data.name || "",
          customerEmail: result.data.email || "",
        }));
      }
    } catch {
      /* ignore */
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.title.trim()) {
      toast.warning("فیلد الزامی", "عنوان تیکت را وارد کنید");
      return;
    }
    if (!form.description.trim()) {
      toast.warning("فیلد الزامی", "توضیحات را وارد کنید");
      return;
    }

    setSubmitting(true);
    try {
      const result = await supportApi.create({
        title: form.title,
        category: form.category,
        department: form.department,
        priority: form.priority,
        body: form.description,
        snippet: form.description.slice(0, 100),
        customer_id: form.customerId || null,
        customer_name: form.customerName || "ناشناس",
        customer_email: form.customerEmail || "",
        tag: form.category,
        status: "باز",
        channel: "تیکت",
      });

      if (result.success) {
        toast.success("تیکت با موفقیت ثبت شد");
        router.push("/support/tickets");
      } else {
        toast.error("خطا", result.error || "ثبت تیکت ناموفق بود");
      }
    } catch (err: any) {
      toast.error("خطا", err.message || "مشکلی پیش آمد");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main dir="rtl" className="p-4 sm:p-6">
      <section className="mx-auto max-w-3xl overflow-visible rounded-xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-[#1e1e1e]/50">
          <div className="flex items-center gap-3">
            <Link
              href="/support/tickets"
              className="rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#3b82f6] dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-[#3b82f6]"
            >
              <ArrowRight size={20} />
            </Link>
            <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
              ایجاد تیکت جدید
            </h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 px-5 py-6">
          {/* 🔥 Dropdown مشتری با جستجو */}
          <div className="block text-right">
            <CustomDropdown
              label="انتخاب مشتری"
              options={customerOptions}
              value={form.customerId}
              onChange={handleCustomerChange}
              placeholder={
                loadingCustomers
                  ? "در حال بارگذاری..."
                  : "جستجو و انتخاب مشتری..."
              }
              searchable
              searchValue={form.customerId}
            />
          </div>

          {/* نمایش نام و ایمیل مشتری انتخاب شده */}
          {form.customerName && (
            <div className="rounded-xl border border-[#3b82f6]/20 bg-[#3b82f6]/5 p-3 flex items-center gap-4">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {form.customerName}
                </p>
                {form.customerEmail && (
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {form.customerEmail}
                  </p>
                )}
              </div>
            </div>
          )}

          <label className="block text-right">
            <span className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
              عنوان تیکت <span className="text-red-500">*</span>
            </span>
            <input
              type="text"
              value={form.title}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, title: e.target.value }))
              }
              className="h-10 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
              placeholder="عنوان مختصر مشکل یا درخواست"
              required
            />
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <CustomDropdown
              label="دپارتمان"
              options={departmentOptions}
              value={form.department}
              onChange={(val) =>
                setForm((prev) => ({ ...prev, department: val }))
              }
              placeholder="انتخاب کنید"
            />
            <CustomDropdown
              label="دسته‌بندی"
              options={categoryOptions}
              value={form.category}
              onChange={(val) =>
                setForm((prev) => ({ ...prev, category: val }))
              }
              placeholder="انتخاب کنید"
            />
            <CustomDropdown
              label="اولویت"
              options={priorityOptions}
              value={form.priority}
              onChange={(val) =>
                setForm((prev) => ({ ...prev, priority: val as Priority }))
              }
              placeholder="انتخاب کنید"
            />
          </div>

          <label className="block text-right">
            <span className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
              توضیحات کامل <span className="text-red-500">*</span>
            </span>
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, description: e.target.value }))
              }
              className="min-h-[140px] w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm leading-relaxed text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
              placeholder="شرح کامل مشکل یا درخواست خود را بنویسید..."
              required
            />
          </label>

          {/* Attachment */}
          <div className="block text-right">
            <span className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
              پیوست فایل (اختیاری)
            </span>
            <label className="flex h-24 w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 transition-colors hover:border-[#3b82f6] hover:bg-blue-500/5 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:hover:border-[#3b82f6]/50 dark:hover:bg-[#3b82f6]/10">
              <Upload size={28} className="text-gray-400 dark:text-gray-600" />
              <span className="mt-2 text-sm text-gray-500 dark:text-gray-500">
                کلیک کنید یا فایل را بکشید
              </span>
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                className="hidden"
                accept="image/*,.pdf,.doc,.docx"
              />
            </label>
            {attachments.length > 0 && (
              <ul className="mt-3 space-y-2">
                {attachments.map((file, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a]"
                  >
                    <span className="truncate text-gray-700 dark:text-gray-200">
                      {file.name}
                    </span>
                    <Button type="button" onClick={() => removeFile(idx)} variant="danger" size="icon" hideIcon className="p-1">
                      <X size={16} />
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-4">
            <Button type="submit" disabled={submitting} variant="primary" size="lg" hideIcon className="px-6 py-2">
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "ثبت تیکت"
              )}
            </Button>
            <Link
              href="/support/tickets"
              className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 dark:border-[#1e1e1e]/50 dark:text-gray-400 dark:hover:bg-[#1e1e1e]/50 dark:hover:text-white"
            >
              انصراف
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}
