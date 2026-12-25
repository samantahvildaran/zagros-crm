// app/(app)/features/new/page.tsx
"use client";

import Button from "@/components/ui/Button";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { featuresApi } from "@/lib/api-client";
import { toast } from "@/components/ui/Toast";
import Checkbox from "@/components/ui/Checkbox";
import { ArrowRight, Plus, Save, Loader2, CheckCircle2 } from "lucide-react";
import CustomDropdown, { DropdownOption } from "@/components/ui/CustomDropdown";

const categoryOptions: DropdownOption[] = [
  { value: "core", label: "امکانات اصلی", icon: CheckCircle2 },
  { value: "ai", label: "هوش مصنوعی", icon: CheckCircle2 },
  { value: "support", label: "پشتیبانی", icon: CheckCircle2 },
  { value: "analytics", label: "تحلیل و گزارش", icon: CheckCircle2 },
  { value: "security", label: "امنیت", icon: CheckCircle2 },
  { value: "custom", label: "سفارشی", icon: Plus },
];

export default function NewFeaturePage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "core",
    isActive: true,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    if (!form.name.trim()) {
      toast.warning("فیلد الزامی", "نام ویژگی را وارد کنید");
      return false;
    }
    if (!form.description.trim()) {
      toast.warning("فیلد الزامی", "توضیحات را وارد کنید");
      return false;
    }
    return true;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);

    try {
      const result = await featuresApi.create({
        name: form.name,
        description: form.description,
        category: form.category,
        isActive: form.isActive,
      });

      if (result.success) {
        toast.success("ویژگی با موفقیت اضافه شد", "در حال انتقال...");
        setTimeout(() => router.push("/packages/new"), 1500);
      } else {
        toast.error("خطا", result.error || "خطا در افزودن ویژگی");
      }
    } catch (err: any) {
      toast.error("خطا", err.message || "مشکلی پیش آمد");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen p-4 sm:p-6">
      <div className="mx-auto max-w-[1080px]">
        <div className="overflow-visible rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5 dark:border-[#1e1e1e]/50">
            <div className="flex items-center gap-3">
              <Link
                href="/packages/new"
                className="rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#3b82f6] dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-[#3b82f6]"
              >
                <ArrowRight size={20} />
              </Link>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                افزودن ویژگی جدید
              </h1>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 p-6"
            dir="rtl"
          >
            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                نام ویژگی <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Plus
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
                  placeholder="مثال: مدیریت هوشمند با هوش مصنوعی"
                  disabled={isSubmitting}
                  minLength={3}
                  maxLength={100}
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                توضیحات <span className="text-red-500">*</span>
              </label>
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, description: e.target.value }))
                }
                rows={4}
                className="w-full rounded-xl border border-gray-200 bg-white py-3 px-4 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
                placeholder="توضیح مختصر و مفید از این ویژگی..."
                disabled={isSubmitting}
                minLength={10}
                maxLength={500}
              />
            </div>

            {/* Category */}
            <div>
              <CustomDropdown
                label="دسته‌بندی"
                required
                options={categoryOptions}
                value={form.category}
                onChange={(val) =>
                  setForm((prev) => ({ ...prev, category: val as string }))
                }
                placeholder="انتخاب دسته‌بندی"
              />
            </div>

            {/* Status - Checkbox جدید */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                وضعیت
              </label>
              <Checkbox
                checked={form.isActive}
                onChange={(val) =>
                  setForm((prev) => ({ ...prev, isActive: val }))
                }
                label="این ویژگی فعال است"
                disabled={isSubmitting}
              />
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-end gap-3 pt-4">
              <Button type="submit" disabled={isSubmitting} variant="success" size="lg" hideIcon className="flex items-center gap-2 px-6 py-3">
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    در حال ثبت...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    ثبت ویژگی
                  </>
                )}
              </Button>
              <Link
                href="/packages/new"
                className={`rounded-xl border border-gray-200 px-6 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 dark:border-[#1e1e1e]/50 dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-white ${isSubmitting ? "pointer-events-none opacity-50" : ""}`}
              >
                انصراف
              </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
