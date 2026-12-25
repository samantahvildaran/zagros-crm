// app/(app)/packages/[id]/edit/page.tsx
"use client";

import Button from "@/components/ui/Button";
import { useState, useEffect, FormEvent } from "react";
import { useRouter, useParams } from "next/navigation";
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
  Save,
  Plus,
  Lock,
} from "lucide-react";
import CustomDropdown, { DropdownOption } from "@/components/ui/CustomDropdown";

interface FeatureData {
  id: string;
  name: string;
  description: string;
  category: string;
  isActive: boolean;
}

const iconOptions: DropdownOption[] = [
  { value: "sparkles", label: "Sparkles", icon: Sparkles },
  { value: "award", label: "Award", icon: Award },
  { value: "zap", label: "Zap", icon: Zap },
  { value: "package", label: "Package", icon: Package },
];

export default function EditPackagePage() {
  const router = useRouter();
  const params = useParams();
  const packageId = params?.id as string;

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
    icon: "package",
    status: "فعال",
    isPopular: false,
  });

  const [features, setFeatures] = useState<FeatureData[]>([]);
  const [searchFeatures, setSearchFeatures] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingFeatures, setLoadingFeatures] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setLoadingFeatures(true);
        const featResult = await featuresApi.getAll({ isActive: "true" });
        if (featResult.success) setFeatures(featResult.data || []);
        setLoadingFeatures(false);

        const res = await fetch(`/api/admin-plans/${packageId}`, {
          cache: "no-store",
        });
        const data = await res.json();

        if (res.ok && data) {
          const existingFeatures = Array.isArray(data.features)
            ? data.features
            : typeof data.features === "string"
              ? JSON.parse(data.features)
              : [];
          const allowedMenus: string[] | null = Array.isArray(
            data.allowedMenus,
          )
            ? data.allowedMenus
            : null;

          setForm({
            name: data.name || "",
            slug: data.slug || "",
            price: String(data.monthlyPrice || 0),
            yearlyPrice: String(data.yearlyPrice || 0),
            discountPrice: String(data.discountPrice || 0),
            durationDays: String(data.durationDays || 30),
            description: data.description || "",
            selectedFeatures: existingFeatures,
            allowedMenus: allowedMenus || [],
            fullAccess: !allowedMenus || allowedMenus.length === 0,
            color: data.color || "#3b82f6",
            icon: data.icon || "package",
            status: data.status === "active" ? "فعال" : "غیرفعال",
            isPopular: data.isPopular ?? false,
          });
        } else {
          toast.error("خطا", data?.message || "پکیج یافت نشد");
        }
      } catch (err: any) {
        toast.error("خطا", err.message || "خطا");
      } finally {
        setLoading(false);
      }
    };
    if (packageId) loadData();
  }, [packageId]);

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

  const validate = (): boolean => {
    if (!form.name.trim()) {
      toast.warning("فیلد الزامی", "نام پکیج را وارد کنید");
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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);

    try {
      const res = await fetch(`/api/admin-plans/${packageId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          slug: form.slug,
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
        toast.success("به‌روزرسانی موفق", "پکیج ذخیره شد");
        setTimeout(() => router.push(`/packages/${packageId}`), 1500);
      } else {
        toast.error("خطا", data?.message || "خطا");
      }
    } catch (err: any) {
      toast.error("خطا", err.message || "مشکلی پیش آمد");
    } finally {
      setSaving(false);
    }
  };

  const filteredFeatures = features.filter((f) =>
    f.name.includes(searchFeatures),
  );

  if (loading)
    return (
      <main className="min-h-screen p-4 sm:p-6">
        <div className="flex h-96 items-center justify-center">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-[#3b82f6]" />
        </div>
      </main>
    );

  return (
    <main className="min-h-screen p-4 sm:p-6">
      <div className="mx-auto max-w-[1080px]">
        <div className="overflow-visible rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5 dark:border-[#1e1e1e]/50">
            <div className="flex items-center gap-3">
              <Link
                href={`/packages/${packageId}`}
                className="rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#3b82f6] dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-[#3b82f6]"
              >
                <ArrowRight size={20} />
              </Link>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                ویرایش پکیج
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
                  className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-4 pr-10 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
                  placeholder="نام پکیج"
                  disabled={saving}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <PriceInput
                label="قیمت ماهانه (لیست)"
                value={form.price}
                onChange={(val) => setForm((prev) => ({ ...prev, price: val }))}
                placeholder="0"
                disabled={saving}
                icon={<DollarSign size={18} />}
              />
              <PriceInput
                label="قیمت فروش ماهانه"
                value={form.discountPrice}
                onChange={(val) =>
                  setForm((prev) => ({ ...prev, discountPrice: val }))
                }
                placeholder="۰ = همان قیمت لیست"
                disabled={saving}
                icon={<DollarSign size={18} />}
              />
              <PriceInput
                label="قیمت سالانه"
                value={form.yearlyPrice}
                onChange={(val) =>
                  setForm((prev) => ({ ...prev, yearlyPrice: val }))
                }
                placeholder="مبلغ سالانه"
                disabled={saving}
                icon={<DollarSign size={18} />}
              />
            </div>
            <p className="text-xs text-gray-500">
              اگر «قیمت فروش ماهانه» بزرگ‌تر از صفر باشد، همان مبلغ در پنل کاربر
              نمایش داده می‌شود. قیمت سالانه باید از پلن پایین‌تر گران‌تر باشد.
            </p>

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
                  className="w-full rounded-xl border border-gray-200 bg-white py-3 px-4 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
                  placeholder="۳۰"
                  disabled={saving}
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
                  className="w-full rounded-xl border border-gray-200 bg-white py-3 px-4 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
                  disabled={saving}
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
                rows={4}
                className="w-full rounded-xl border border-gray-200 bg-white py-3 px-4 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
                placeholder="توضیحات پکیج..."
                disabled={saving}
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
                  disabled={saving || loadingFeatures}
                />
              </div>
              <div className="max-h-[300px] overflow-y-auto rounded-xl border border-gray-200 bg-white p-3 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a]">
                {loadingFeatures ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-[#3b82f6]" />
                  </div>
                ) : filteredFeatures.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-sm text-gray-500">ویژگی‌ای یافت نشد</p>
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
                      disabled={saving}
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
                  disabled={saving}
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
                      disabled={saving}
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
                  رنگ
                </label>
                <input
                  type="color"
                  value={form.color}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, color: e.target.value }))
                  }
                  className="h-12 w-full rounded-xl border border-gray-200 bg-white cursor-pointer dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a]"
                  disabled={saving}
                />
              </div>
              <CustomDropdown
                label="آیکون"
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
                  disabled={saving}
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-gray-200 pt-6 dark:border-[#1e1e1e]/50">
              <Button type="submit" disabled={saving || form.selectedFeatures.length === 0} variant="primary" size="lg" hideIcon className="flex items-center gap-2 px-6 py-3">
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save size={18} />
                )}
                <span>{saving ? "در حال ذخیره..." : "ذخیره تغییرات"}</span>
              </Button>
              <Link
                href={`/packages/${packageId}`}
                className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-[#1e1e1e]/50 dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-white"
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
