// app/(app)/packages/new/page.tsx
"use client";

import Button from "@/components/ui/Button";
import { FormEvent, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { featuresApi } from "@/lib/api-client";
import { MENU_PERMISSION_OPTIONS } from "@/lib/menu-permissions";
import { toast } from "@/components/ui/Toast";
import PriceInput from "@/components/ui/PriceInput";
import Checkbox from "@/components/ui/Checkbox";
import {
  ArrowRight,
  Package,
  Sparkles,
  Award,
  Zap,
  DollarSign,
  CheckCircle2,
  XCircle,
  Loader2,
  Search,
  Plus,
  Lock,
} from "lucide-react";
import CustomDropdown, { DropdownOption } from "@/components/ui/CustomDropdown";

const iconOptions: DropdownOption[] = [
  { value: "sparkles", label: "Sparkles", icon: Sparkles },
  { value: "award", label: "Award", icon: Award },
  { value: "zap", label: "Zap", icon: Zap },
  { value: "package", label: "Package", icon: Package },
];

interface FeatureData {
  id: string;
  name: string;
  description: string;
  category: string;
  isActive: boolean;
  usageCount: number;
}

export default function NewPackagePage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    slug: "",
    price: "",
    yearlyPrice: "",
    discountPrice: "",
    durationDays: "30",
    description: "",
    selectedFeatures: [] as string[],
    allowedMenus: [] as string[],
    fullAccess: true,
    color: "#3b82f6",
    icon: "sparkles",
    status: "فعال",
    isPopular: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchFeatures, setSearchFeatures] = useState("");

  const [features, setFeatures] = useState<FeatureData[]>([]);
  const [loadingFeatures, setLoadingFeatures] = useState(true);

  useEffect(() => {
    const fetchFeatures = async () => {
      try {
        setLoadingFeatures(true);
        const result = await featuresApi.getAll({ isActive: "true" });
        if (result.success) setFeatures(result.data || []);
      } catch {
        /* ignore */
      } finally {
        setLoadingFeatures(false);
      }
    };
    fetchFeatures();
  }, []);

  const handleFeatureToggle = (featureName: string) => {
    setForm((prev) => ({
      ...prev,
      selectedFeatures: prev.selectedFeatures.includes(featureName)
        ? prev.selectedFeatures.filter((f) => f !== featureName)
        : [...prev.selectedFeatures, featureName],
    }));
  };

  const handleMenuToggle = (path: string) => {
    setForm((prev) => ({
      ...prev,
      allowedMenus: prev.allowedMenus.includes(path)
        ? prev.allowedMenus.filter((m) => m !== path)
        : [...prev.allowedMenus, path],
    }));
  };

  const slugify = (name: string) =>
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9؀-ۿ\s-]/g, "")
      .replace(/\s+/g, "-");

  const filteredFeatures = features.filter((f) =>
    f.name.includes(searchFeatures),
  );

  const validate = (): boolean => {
    if (!form.name.trim()) {
      toast.warning("فیلد الزامی", "نام پکیج را وارد کنید");
      return false;
    }
    if (!form.price || Number(form.price) < 0) {
      toast.warning("قیمت نامعتبر", "قیمت نمی‌تواند منفی باشد");
      return false;
    }
    if (!form.description.trim()) {
      toast.warning("فیلد الزامی", "توضیحات را وارد کنید");
      return false;
    }
    if (form.selectedFeatures.length === 0) {
      toast.warning("ویژگی الزامی", "حداقل یک ویژگی انتخاب کنید");
      return false;
    }
    return true;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/admin-plans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          slug: form.slug || slugify(form.name),
          monthlyPrice: Number(form.price),
          yearlyPrice: Number(form.yearlyPrice || 0),
          discountPrice: Number(form.discountPrice || 0),
          durationDays: Number(form.durationDays) || 30,
          description: form.description,
          features: form.selectedFeatures,
          allowedMenus: form.fullAccess ? null : form.allowedMenus,
          color: form.color,
          icon: form.icon,
          status: form.status === "فعال" ? "active" : "inactive",
        }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("پکیج با موفقیت ثبت شد", "در حال انتقال...");
        setTimeout(() => router.push("/packages/list"), 1500);
      } else {
        toast.error("خطا در ثبت", data?.message || "پکیج ثبت نشد");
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
                href="/packages/list"
                className="rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#3b82f6] dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-[#3b82f6]"
              >
                <ArrowRight size={20} />
              </Link>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                افزودن پکیج جدید
              </h1>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 p-6"
            dir="rtl"
          >
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                نام پکیج <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Package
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
                  placeholder="مثال: پلن حرفه‌ای"
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <PriceInput
                label="قیمت ماهانه (لیست)"
                value={form.price}
                onChange={(val) => setForm((prev) => ({ ...prev, price: val }))}
                placeholder="مبلغ ماهانه"
                disabled={isSubmitting}
                icon={<DollarSign size={18} />}
              />
              <PriceInput
                label="قیمت فروش ماهانه"
                value={form.discountPrice}
                onChange={(val) =>
                  setForm((prev) => ({ ...prev, discountPrice: val }))
                }
                placeholder="۰ = همان قیمت لیست"
                disabled={isSubmitting}
                icon={<DollarSign size={18} />}
              />
              <PriceInput
                label="قیمت سالانه"
                value={form.yearlyPrice}
                onChange={(val) =>
                  setForm((prev) => ({ ...prev, yearlyPrice: val }))
                }
                placeholder="مبلغ سالانه"
                disabled={isSubmitting}
                icon={<DollarSign size={18} />}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  مدت اعتبار پلن ماهانه (روز) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min={1}
                  value={form.durationDays}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      durationDays: e.target.value.replace(/\D/g, ""),
                    }))
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white py-3 px-4 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
                  placeholder="۳۰"
                  disabled={isSubmitting}
                />
                <p className="mt-1.5 text-xs text-gray-400">
                  پلن سالانه همیشه ۳۶۵ روز اعتبار دارد و نیازی به تنظیم جداگانه ندارد.
                </p>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  شناسه یکتا (slug)
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={form.slug}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, slug: e.target.value }))
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white py-3 px-4 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
                  placeholder="در صورت خالی بودن، خودکار از نام ساخته می‌شود"
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                توضیحات <span className="text-red-500">*</span>
              </label>
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, description: e.target.value }))
                }
                className="min-h-[100px] w-full rounded-xl border border-gray-200 bg-white py-3 px-4 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
                placeholder="توضیحات کامل پکیج..."
                disabled={isSubmitting}
              />
            </div>

            <div>
              <div className="mb-4 flex items-center justify-between">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  ویژگی‌ها <span className="text-red-500">*</span>
                </label>
                <Link
                  href="/packages/new-feature"
                  className="flex items-center gap-1 rounded-lg bg-[#10b981]/10 px-3 py-1.5 text-xs font-medium text-[#10b981] hover:bg-[#10b981]/20"
                >
                  <Plus size={14} />
                  افزودن ویژگی
                </Link>
              </div>

              <div className="mb-4 relative">
                <Search
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={16}
                />
                <input
                  type="text"
                  value={searchFeatures}
                  onChange={(e) => setSearchFeatures(e.target.value)}
                  placeholder="جستجو در ویژگی‌ها..."
                  className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-4 pr-10 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
                  disabled={isSubmitting || loadingFeatures}
                />
              </div>

              <div className="max-h-[300px] overflow-y-auto rounded-xl border border-gray-200 bg-white p-3 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a]">
                {loadingFeatures ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-[#3b82f6]" />
                  </div>
                ) : filteredFeatures.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      ویژگی‌ای یافت نشد
                    </p>
                    <Link
                      href="/packages/new-feature"
                      className="mt-2 inline-flex items-center gap-1 text-xs text-[#10b981] hover:underline"
                    >
                      <Plus size={12} />
                      افزودن ویژگی
                    </Link>
                  </div>
                ) : (
                  filteredFeatures.map((feature) => (
                    <Checkbox
                      key={feature.id}
                      checked={form.selectedFeatures.includes(feature.name)}
                      onChange={() => handleFeatureToggle(feature.name)}
                      label={feature.name}
                      description={feature.description}
                      disabled={isSubmitting}
                    />
                  ))
                )}
              </div>

              {form.selectedFeatures.length > 0 && (
                <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100 dark:bg-[#3b82f6]/10 dark:border-[#3b82f6]/30">
                  <p className="mb-3 text-xs font-medium text-blue-700 dark:text-[#3b82f6] flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    {form.selectedFeatures.length} ویژگی انتخاب شده
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {form.selectedFeatures.map((f) => (
                      <span
                        key={f}
                        className="rounded-full bg-[#3b82f6]/20 px-3 py-1 text-xs font-medium text-[#3b82f6] border border-[#3b82f6]/30"
                      >
                        {f.length > 20 ? `${f.substring(0, 20)}...` : f}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              <div className="mb-4 flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  <Lock size={16} />
                  دسترسی به منوهای پنل
                </label>
                <Checkbox
                  checked={form.fullAccess}
                  onChange={(val) =>
                    setForm((prev) => ({ ...prev, fullAccess: val }))
                  }
                  label="دسترسی کامل (بدون محدودیت)"
                  disabled={isSubmitting}
                />
              </div>

              {!form.fullAccess && (
                <div className="grid max-h-[260px] grid-cols-1 gap-1 overflow-y-auto rounded-xl border border-gray-200 bg-white p-3 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] sm:grid-cols-2">
                  {MENU_PERMISSION_OPTIONS.map((menu) => (
                    <Checkbox
                      key={menu.value}
                      checked={form.allowedMenus.includes(menu.value)}
                      onChange={() => handleMenuToggle(menu.value)}
                      label={menu.label}
                      disabled={isSubmitting}
                    />
                  ))}
                </div>
              )}
              <p className="mt-1.5 text-xs text-gray-400">
                فقط منوهایی که تیک بخورند برای این پلن باز خواهند بود؛ بقیه قفل می‌مانند.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  رنگ پکیج
                </label>
                <input
                  type="color"
                  value={form.color}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, color: e.target.value }))
                  }
                  className="h-12 w-full rounded-xl border border-gray-200 bg-white text-sm outline-none transition-all focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a]"
                  disabled={isSubmitting}
                />
              </div>
              <CustomDropdown
                label="آیکون"
                required
                options={iconOptions}
                value={form.icon}
                onChange={(val) =>
                  setForm((prev) => ({ ...prev, icon: val as string }))
                }
                placeholder="انتخاب آیکون"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <CustomDropdown
                label="وضعیت"
                required
                options={[
                  { value: "فعال", label: "فعال", icon: CheckCircle2 },
                  { value: "غیرفعال", label: "غیرفعال", icon: XCircle },
                ]}
                value={form.status}
                onChange={(val) =>
                  setForm((prev) => ({ ...prev, status: val as string }))
                }
                placeholder="انتخاب وضعیت"
              />
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  پکیج محبوب
                </label>
                <Checkbox
                  checked={form.isPopular}
                  onChange={(val) =>
                    setForm((prev) => ({ ...prev, isPopular: val }))
                  }
                  label="این پکیج به عنوان محبوب نشان داده شود"
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4">
              <Button type="submit" disabled={isSubmitting || form.selectedFeatures.length === 0} className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white shadow-lg transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 ${form.selectedFeatures.length === 0 ? "bg-gray-400" : "bg-[#3b82f6] hover:bg-[#2563eb] shadow-[#3b82f6]/25 hover:shadow-[#3b82f6]/40"}`} variant="secondary" hideIcon>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>در حال ثبت...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>ثبت پکیج</span>
                  </>
                )}
              </Button>
              <Link
                href="/packages/list"
                className={`rounded-xl border border-gray-200 px-6 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-[#1e1e1e]/50 dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-white ${isSubmitting ? "pointer-events-none opacity-50" : ""}`}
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
