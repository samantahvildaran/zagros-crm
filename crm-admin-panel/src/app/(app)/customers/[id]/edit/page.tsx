// app/(app)/customers/[id]/edit/page.tsx
"use client";

import Button from "@/components/ui/Button";
import { useState, useEffect, FormEvent } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { customersApi, packagesApi } from "@/lib/api-client";
import { jalaliToGregorian, gregorianToJalali } from "@/lib/jalali";
import { toast } from "@/components/ui/Toast";
import InputField from "@/components/ui/InputField";
import FieldValidation from "@/components/ui/FieldValidation";
import CustomDropdown, { DropdownOption } from "@/components/ui/CustomDropdown";
import JalaliDatePicker from "@/components/ui/JalaliDatePicker";
import {
  ArrowRight,
  User,
  Smartphone,
  Mail,
  Globe,
  Package,
  Calendar,
  Server,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  Sparkles,
  Award,
  Zap,
  Loader2,
  Save,
  Building,
  UserCircle,
  Cake,
  Users,
} from "lucide-react";
import ostanData from "@/utils/ostan.json";
import shahrData from "@/utils/shahr.json";

type PersonType = "حقیقی" | "حقوقی";
type Gender = "مرد" | "زن";

interface CustomerFormState {
  personType: PersonType;
  fullName: string;
  mobile: string;
  email: string;
  companyName: string;
  nationalCode: string;
  postalCode: string;
  province: string;
  city: string;
  address: string;
  websiteUrl: string;
  package: string;
  purchaseDate: string;
  activationDate: string;
  paymentStatus: string;
  systemStatus: string;
  gender: Gender | "";
  birthDate: string;
}

const genderOptions: DropdownOption[] = [
  { value: "مرد", label: "مرد", icon: User },
  { value: "زن", label: "زن", icon: Users },
];

const paymentOptions: DropdownOption[] = [
  { value: "پرداخت شده", label: "پرداخت شده", icon: CheckCircle2 },
  { value: "در انتظار", label: "در انتظار", icon: Clock },
  { value: "ناموفق", label: "ناموفق", icon: XCircle },
  { value: "استرداد", label: "استرداد", icon: AlertCircle },
];

const systemOptions: DropdownOption[] = [
  { value: "فعال", label: "فعال", icon: CheckCircle2 },
  { value: "غیرفعال", label: "غیرفعال", icon: XCircle },
  { value: "در حال نصب", label: "در حال نصب", icon: Clock },
];

export default function EditCustomerPage() {
  const router = useRouter();
  const params = useParams();
  const customerId = params?.id as string;

  const [form, setForm] = useState<CustomerFormState>({
    personType: "حقیقی",
    fullName: "",
    mobile: "",
    email: "",
    companyName: "",
    nationalCode: "",
    postalCode: "",
    province: "",
    city: "",
    address: "",
    websiteUrl: "",
    package: "",
    purchaseDate: "",
    activationDate: "",
    paymentStatus: "در انتظار",
    systemStatus: "در حال نصب",
    gender: "",
    birthDate: "",
  });

  const [packageOptions, setPackageOptions] = useState<DropdownOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const provinceOptions: DropdownOption[] = ostanData.map((o) => ({
    value: o.name,
    label: o.name,
  }));
  const cityOptions: DropdownOption[] = shahrData
    .filter(
      (s) => s.ostan === ostanData.find((o) => o.name === form.province)?.id,
    )
    .map((s) => ({ value: s.name, label: s.name }));

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        const pkgResult = await packagesApi.getAll();
        if (pkgResult.success && pkgResult.data) {
          setPackageOptions(
            pkgResult.data.map((pkg: any) => ({
              value: pkg.name,
              label: `${pkg.name} (${(pkg.price || 0).toLocaleString("fa-IR")} ریال)`,
              icon: pkg.name.includes("حرفه")
                ? Zap
                : pkg.name.includes("استاندارد")
                  ? Award
                  : Sparkles,
            })),
          );
        }

        const result = await customersApi.getById(customerId);
        if (result.success && result.data) {
          const data = result.data;
          setForm({
            personType: (data.personType === "حقوقی"
              ? "حقوقی"
              : "حقیقی") as PersonType,
            fullName: data.name || "",
            mobile: data.mobile || "",
            email: data.email || "",
            companyName: data.companyName || "",
            nationalCode: data.nationalCode || "",
            postalCode: data.postalCode || "",
            province: data.province || "",
            city: data.city || "",
            address: data.address || "",
            websiteUrl: data.websiteUrl || "",
            package: data.package || "",
            purchaseDate: gregorianToJalali(data.purchaseDate || ""),
            activationDate: gregorianToJalali(data.activationDate || ""),
            paymentStatus: data.paymentStatus || "در انتظار",
            systemStatus: data.systemStatus || "غیرفعال",
            gender: (data.gender === "مرد" || data.gender === "زن"
              ? data.gender
              : "") as Gender | "",
            birthDate: gregorianToJalali(data.birthDate || ""),
          });
        } else {
          toast.error("خطا", "مشتری یافت نشد");
        }
      } catch (err: any) {
        toast.error("خطا", err.message || "خطا در دریافت اطلاعات");
      } finally {
        setLoading(false);
      }
    };
    if (customerId) loadData();
  }, [customerId]);

  const handleProvinceChange = (value: string) => {
    setForm((prev) => ({ ...prev, province: value, city: "" }));
  };

  const handleChange = (field: keyof CustomerFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({
      ...prev,
      mobile: e.target.value.replace(/\D/g, "").slice(0, 11),
    }));
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!form.fullName.trim()) errs.fullName = "نام الزامی است";
    if (form.personType === "حقوقی" && !form.companyName.trim())
      errs.companyName = "نام شرکت الزامی است";
    if (!form.gender) errs.gender = "جنسیت را انتخاب کنید";
    if (!form.birthDate) errs.birthDate = "تاریخ تولد را انتخاب کنید";
    if (!form.nationalCode.trim()) errs.nationalCode = "کد ملی الزامی است";
    else if (!/^\d{10}$/.test(form.nationalCode))
      errs.nationalCode = "کد ملی باید ۱۰ رقم باشد";
    if (!form.postalCode.trim()) errs.postalCode = "کد پستی الزامی است";
    else if (!/^\d{10}$/.test(form.postalCode))
      errs.postalCode = "کد پستی باید ۱۰ رقم باشد";
    if (!form.province) errs.province = "استان را انتخاب کنید";
    if (!form.city) errs.city = "شهر را انتخاب کنید";
    if (!form.address.trim()) errs.address = "نشانی الزامی است";
    if (!form.websiteUrl.trim()) errs.websiteUrl = "وب‌سایت الزامی است";
    if (!form.package) errs.package = "پکیج را انتخاب کنید";

    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast.warning("فیلدهای الزامی", "لطفاً خطاها را بررسی کنید");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);

    try {
      const result = await customersApi.update(customerId, {
        fullName: form.fullName,
        mobile: form.mobile,
        email: form.email,
        personType: form.personType,
        companyName: form.personType === "حقوقی" ? form.companyName : "",
        nationalCode: form.nationalCode,
        postalCode: form.postalCode,
        province: form.province,
        city: form.city,
        address: form.address,
        websiteUrl: form.websiteUrl,
        package: form.package,
        purchaseDate: jalaliToGregorian(form.purchaseDate),
        activationDate: jalaliToGregorian(form.activationDate),
        paymentStatus: form.paymentStatus,
        systemStatus: form.systemStatus,
        gender: form.gender,
        birthDate: jalaliToGregorian(form.birthDate),
      });

      if (result.success) {
        toast.success("به‌روزرسانی موفق", "اطلاعات مشتری ذخیره شد");
        setTimeout(() => router.push(`/customers/${customerId}`), 1500);
      } else {
        toast.error("خطا", result.error || "خطا در به‌روزرسانی");
      }
    } catch (err: any) {
      toast.error("خطا", err.message || "مشکلی پیش آمد");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen p-4 sm:p-6">
        <div className="flex h-96 items-center justify-center">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-[#3b82f6]" />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-4 sm:p-6">
      <div className="mx-auto max-w-[1080px]">
        <div className="overflow-visible rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5 dark:border-[#1e1e1e]/50">
            <div className="flex items-center gap-3">
              <Link
                href={`/customers/${customerId}`}
                className="rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#3b82f6] dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-[#3b82f6]"
              >
                <ArrowRight size={20} />
              </Link>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                ویرایش مشتری
              </h1>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 p-6"
            dir="rtl"
          >
            {/* Person Type Toggle */}
            <div>
              <label className="mb-3 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                نوع شخص
              </label>
              <div className="flex gap-2">
                <Button type="button" onClick={() => handleChange("personType", "حقیقی")} className={`flex flex-1 items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-medium transition-all ${form.personType === "حقیقی" ? "border-[#3b82f6] bg-[#3b82f6]/5 text-[#3b82f6] shadow-sm" : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-gray-400"}`} variant="secondary" hideIcon>
                  <UserCircle size={20} />
                  <span>حقیقی</span>
                  {form.personType === "حقیقی" && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#3b82f6]">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="3"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                  )}
                </Button>
                <Button type="button" onClick={() => handleChange("personType", "حقوقی")} className={`flex flex-1 items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-medium transition-all ${form.personType === "حقوقی" ? "border-[#8b5cf6] bg-[#8b5cf6]/5 text-[#8b5cf6] shadow-sm" : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-gray-400"}`} variant="secondary" hideIcon>
                  <Building size={20} />
                  <span>حقوقی</span>
                  {form.personType === "حقوقی" && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#8b5cf6]">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="3"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                  )}
                </Button>
              </div>
            </div>

            {/* Company for حقوقی */}
            {form.personType === "حقوقی" && (
              <div>
                <InputField
                  label="نام شرکت"
                  required
                  value={form.companyName}
                  onChange={(e) => handleChange("companyName", e.target.value)}
                  placeholder="نام شرکت"
                  disabled={saving}
                />
                {errors.companyName && (
                  <FieldValidation
                    message={errors.companyName}
                    show
                    type="error"
                  />
                )}
              </div>
            )}

            {/* Personal Info */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <InputField
                  label={
                    form.personType === "حقوقی"
                      ? "نام نماینده"
                      : "نام و نام خانوادگی"
                  }
                  required
                  value={form.fullName}
                  onChange={(e) => handleChange("fullName", e.target.value)}
                  placeholder={
                    form.personType === "حقوقی"
                      ? "نام نماینده"
                      : "نام و نام خانوادگی"
                  }
                  disabled={saving}
                />
                {errors.fullName && (
                  <FieldValidation
                    message={errors.fullName}
                    show
                    type="error"
                  />
                )}
              </div>
              <div>
                <InputField
                  label="شماره موبایل"
                  value={form.mobile}
                  onChange={handleMobileChange}
                  placeholder="09123456789"
                  dir="ltr"
                  disabled={saving}
                />
              </div>

              <div>
                <CustomDropdown
                  label="جنسیت"
                  required
                  options={genderOptions}
                  value={form.gender}
                  onChange={(v) => handleChange("gender", v)}
                  placeholder="انتخاب جنسیت"
                />
                {errors.gender && (
                  <FieldValidation message={errors.gender} show type="error" />
                )}
              </div>
              <div>
                <JalaliDatePicker
                  label="تاریخ تولد"
                  value={form.birthDate}
                  onChange={(val) => handleChange("birthDate", val)}
                  disabled={saving}
                />
                {errors.birthDate && (
                  <FieldValidation
                    message={errors.birthDate}
                    show
                    type="error"
                  />
                )}
              </div>

              <InputField
                label="ایمیل"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="example@domain.com"
                dir="ltr"
                disabled={saving}
              />
              <div>
                <InputField
                  label="کد ملی"
                  required
                  value={form.nationalCode}
                  onChange={(e) =>
                    handleChange(
                      "nationalCode",
                      e.target.value.replace(/\D/g, "").slice(0, 10),
                    )
                  }
                  placeholder="۱۰ رقم"
                  dir="ltr"
                  disabled={saving}
                />
                {errors.nationalCode && (
                  <FieldValidation
                    message={errors.nationalCode}
                    show
                    type="error"
                  />
                )}
              </div>
              <div>
                <InputField
                  label="کد پستی"
                  required
                  value={form.postalCode}
                  onChange={(e) =>
                    handleChange(
                      "postalCode",
                      e.target.value.replace(/\D/g, "").slice(0, 10),
                    )
                  }
                  placeholder="۱۰ رقم"
                  dir="ltr"
                  disabled={saving}
                />
                {errors.postalCode && (
                  <FieldValidation
                    message={errors.postalCode}
                    show
                    type="error"
                  />
                )}
              </div>
            </div>

            {/* Province & City */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <CustomDropdown
                  label="استان"
                  required
                  options={provinceOptions}
                  value={form.province}
                  onChange={handleProvinceChange}
                  placeholder="انتخاب استان"
                />
                {errors.province && (
                  <FieldValidation
                    message={errors.province}
                    show
                    type="error"
                  />
                )}
              </div>
              <div>
                <CustomDropdown
                  label="شهر"
                  required
                  options={cityOptions}
                  value={form.city}
                  onChange={(v) => handleChange("city", v)}
                  placeholder="انتخاب شهر"
                  disabled={!form.province}
                />
                {errors.city && (
                  <FieldValidation message={errors.city} show type="error" />
                )}
              </div>
            </div>

            {/* Address */}
            <div>
              <InputField
                label="نشانی"
                required
                value={form.address}
                onChange={(e) => handleChange("address", e.target.value)}
                placeholder="آدرس کامل"
                disabled={saving}
              />
              {errors.address && (
                <FieldValidation message={errors.address} show type="error" />
              )}
            </div>

            {/* Website */}
            <div>
              <InputField
                label="وب‌سایت"
                required
                value={form.websiteUrl}
                onChange={(e) => handleChange("websiteUrl", e.target.value)}
                placeholder="example.com"
                disabled={saving}
              />
              {errors.websiteUrl && (
                <FieldValidation
                  message={errors.websiteUrl}
                  show
                  type="error"
                />
              )}
            </div>

            {/* Package */}
            <div>
              {packageOptions.length > 0 ? (
                <CustomDropdown
                  label="پکیج سرویس"
                  required
                  options={packageOptions}
                  value={form.package}
                  onChange={(v) => handleChange("package", v)}
                  placeholder="انتخاب پکیج"
                />
              ) : (
                <div className="text-sm text-gray-500">در حال بارگذاری...</div>
              )}
              {errors.package && (
                <FieldValidation message={errors.package} show type="error" />
              )}
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <JalaliDatePicker
                label="تاریخ خرید"
                value={form.purchaseDate}
                onChange={(val) => handleChange("purchaseDate", val)}
                disabled={saving}
              />
              <JalaliDatePicker
                label="تاریخ فعال‌سازی"
                value={form.activationDate}
                onChange={(val) => handleChange("activationDate", val)}
                disabled={saving}
              />
            </div>

            {/* Status */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <CustomDropdown
                label="وضعیت پرداخت"
                required
                options={paymentOptions}
                value={form.paymentStatus}
                onChange={(v) => handleChange("paymentStatus", v)}
                placeholder="انتخاب وضعیت"
              />
              <CustomDropdown
                label="وضعیت سامانه"
                required
                options={systemOptions}
                value={form.systemStatus}
                onChange={(v) => handleChange("systemStatus", v)}
                placeholder="انتخاب وضعیت"
              />
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-end gap-3 border-t border-gray-200 pt-6 dark:border-[#1e1e1e]/50">
              <Button type="submit" disabled={saving} variant="primary" size="lg" hideIcon className="flex items-center gap-2 px-6 py-3">
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save size={18} />
                )}
                <span>{saving ? "در حال ذخیره..." : "ذخیره تغییرات"}</span>
              </Button>
              <Link
                href={`/customers/${customerId}`}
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
