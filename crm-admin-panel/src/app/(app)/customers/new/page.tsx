"use client";

import Button from "@/components/ui/Button";
import CustomDropdown, {
  type DropdownOption,
} from "@/components/ui/CustomDropdown";
import FieldValidation from "@/components/ui/FieldValidation";
import InputField from "@/components/ui/InputField";
import JalaliDatePicker from "@/components/ui/JalaliDatePicker";
import { toast } from "@/components/ui/Toast";
import {
  adminCustomersApi,
  type AdminCustomerOptions,
} from "@/lib/admin-customers-api";
import { jalaliToGregorian } from "@/lib/jalali";
import ostanData from "@/utils/ostan.json";
import shahrData from "@/utils/shahr.json";
import {
  ArrowRight,
  BriefcaseBusiness,
  Gauge,
  Loader2,
  MapPin,
  Save,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";

type CreditGrade = "A" | "B" | "C" | "D" | "E";

type CreditParameterDefinition = {
  id: string;
  name: string;
  unit?: string | null;
  gradeA: number;
  gradeB: number;
  gradeC: number;
  gradeD: number;
  gradeE: number;
};

const creditGrade = (
  parameter: CreditParameterDefinition,
  value: string,
): CreditGrade | null => {
  if (!value) return null;

  const numeric = Number(value);
  const a = Number(parameter.gradeA);
  const b = Number(parameter.gradeB);
  const c = Number(parameter.gradeC);
  const d = Number(parameter.gradeD);
  const e = Number(parameter.gradeE);

  if (
    ![numeric, a, b, c, d, e].every(Number.isFinite) ||
    numeric < 0 ||
    !(a >= b && b >= c && c >= d && d >= e)
  ) {
    return null;
  }

  if (numeric >= a) return "A";
  if (numeric >= b) return "B";
  if (numeric >= c) return "C";
  if (numeric >= d) return "D";
  return "E";
};

type FormState = {
  fullName: string;
  mobile: string;
  email: string;
  birthDate: string;
  customerTypeId: string;
  activityTypeId: string;
  purchasePowerId: string;
  referralSourceId: string;
  assignedUserId: string;
  loyaltyTier: string;
  province: string;
  city: string;
  postalCode: string;
  address: string;
};

const emptyForm: FormState = {
  fullName: "",
  mobile: "",
  email: "",
  birthDate: "",
  customerTypeId: "",
  activityTypeId: "",
  purchasePowerId: "",
  referralSourceId: "",
  assignedUserId: "",
  loyaltyTier: "",
  province: "",
  city: "",
  postalCode: "",
  address: "",
};

const emptyOptions: AdminCustomerOptions = {
  salesEmployees: [],
  definitions: {
    customerTypes: [],
    activityTypes: [],
    purchasePowers: [],
    referralSources: [],
    loyaltyTiers: [],
  },
};

const normalizeDigits = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));

const numericValue = (value: string, maxLength: number) =>
  normalizeDigits(value).replace(/\D/g, "").slice(0, maxLength);

export default function NewCustomerPage() {
  const router = useRouter();

  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const [options, setOptions] = useState<AdminCustomerOptions>(emptyOptions);
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [loadingTiers, setLoadingTiers] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [creditValues, setCreditValues] = useState<Record<string, string>>({});
  const [creditErrors, setCreditErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;

    adminCustomersApi
      .options()
      .then((result) => {
        if (!cancelled) setOptions(result);
      })
      .catch((reason: unknown) => {
        if (!cancelled) {
          toast.error(
            "خطا در دریافت اطلاعات فرم",
            reason instanceof Error ? reason.message : undefined,
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingOptions(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const provinceOptions: DropdownOption[] = useMemo(
    () =>
      ostanData.map((item) => ({
        value: item.name,
        label: item.name,
      })),
    [],
  );

  const cityOptions: DropdownOption[] = useMemo(() => {
    const province = ostanData.find((item) => item.name === form.province);

    if (!province) return [];

    return shahrData
      .filter((item) => item.ostan === province.id)
      .map((item) => ({
        value: item.name,
        label: item.name,
      }));
  }, [form.province]);

  const toDropdown = (
    items: Array<{ id: string; name: string }>,
  ): DropdownOption[] =>
    items.map((item) => ({
      value: item.id,
      label: item.name,
    }));

  const employeeOptions: DropdownOption[] = [
    { value: "", label: "بدون تخصیص" },
    ...options.salesEmployees.map((employee) => ({
      value: employee.id,
      label: employee.fullName,
    })),
  ];

  const loyaltyOptions: DropdownOption[] = [
    { value: "", label: "بدون سطح" },
    ...options.definitions.loyaltyTiers.map((tier) => ({
      value: tier.name,
      label: tier.name,
    })),
  ];

  const creditParameters = useMemo(
    () =>
      (((options.definitions as any)?.creditParameters || []) as CreditParameterDefinition[]),
    [options.definitions],
  );

  const handleCreditChange = (parameterId: string, value: string) => {
    if (value !== "") {
      const numeric = Number(value);
      if (!Number.isFinite(numeric) || numeric < 0) return;
    }

    setCreditValues((current) => ({
      ...current,
      [parameterId]: value,
    }));

    setCreditErrors((current) => {
      if (!current[parameterId]) return current;
      const next = { ...current };
      delete next[parameterId];
      return next;
    });
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: "" }));
    }
    if (serverErrors[field]) {
      setServerErrors((current) => ({ ...current, [field]: "" }));
    }
  };

  const handleEmployeeChange = async (value: string) => {
    setForm((current) => ({
      ...current,
      assignedUserId: value,
      loyaltyTier: "",
    }));

    if (!value) {
      setOptions((current) => ({
        ...current,
        definitions: {
          ...current.definitions,
          loyaltyTiers: [],
        },
      }));
      return;
    }

    try {
      setLoadingTiers(true);
      const refreshed = await adminCustomersApi.options(value);

      setOptions((current) => ({
        ...current,
        definitions: {
          ...current.definitions,
          loyaltyTiers: refreshed.definitions.loyaltyTiers,
        },
      }));
    } catch (reason) {
      toast.error(
        "خطا در دریافت سطوح مشتری",
        reason instanceof Error ? reason.message : undefined,
      );
    } finally {
      setLoadingTiers(false);
    }
  };

  const validate = () => {
    const next: Record<string, string> = {};

    if (!form.fullName.trim()) {
      next.fullName = "نام و نام خانوادگی الزامی است";
    } else if (form.fullName.trim().length > 100) {
      next.fullName = "نام و نام خانوادگی حداکثر ۱۰۰ کاراکتر است";
    }

    if (!/^09\d{9}$/.test(form.mobile)) {
      next.mobile = "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود";
    }

    if (form.email.trim().length > 150) {
      next.email = "ایمیل حداکثر ۱۵۰ کاراکتر است";
    } else if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      next.email = "ایمیل معتبر نیست";
    }

    if (form.postalCode && !/^\d{10}$/.test(form.postalCode)) {
      next.postalCode = "کد پستی باید ۱۰ رقم باشد";
    }

    if (form.address.trim().length > 500) {
      next.address = "آدرس حداکثر ۵۰۰ کاراکتر است";
    }

    const nextCreditErrors: Record<string, string> = {};

    for (const parameter of creditParameters) {
      const raw = creditValues[parameter.id] || "";
      if (!raw) continue;

      const numeric = Number(raw);
      if (!Number.isFinite(numeric) || numeric < 0) {
        nextCreditErrors[parameter.id] =
          "مقدار باید عددی و صفر یا بیشتر باشد";
      }
    }

    setCreditErrors(nextCreditErrors);
    setErrors(next);

    if (
      Object.keys(next).length > 0 ||
      Object.keys(nextCreditErrors).length > 0
    ) {
      toast.warning("لطفاً خطاهای فرم را بررسی کنید");
      return false;
    }

    return true;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) return;

    try {
      setIsSubmitting(true);
      setServerErrors({});

      const result = await adminCustomersApi.create({
        fullName: form.fullName.trim(),
        phone: form.mobile,
        email: form.email.trim() || null,
        dateOfBirth: form.birthDate ? jalaliToGregorian(form.birthDate) : null,
        customerTypeId: form.customerTypeId || null,
        activityTypeId: form.activityTypeId || null,
        purchasePowerId: form.purchasePowerId || null,
        referralSourceId: form.referralSourceId || null,
        assignedUserId: form.assignedUserId || null,
        loyaltyTier: form.loyaltyTier || null,
        province: form.province || null,
        city: form.city || null,
        postalCode: form.postalCode || null,
        address: form.address.trim() || null,
        isActive: true,
        creditParameterValues: creditParameters.map((parameter) => ({
          parameterId: parameter.id,
          value: creditValues[parameter.id] || null,
        })),
      } as any);

      toast.success("مشتری با موفقیت ثبت شد", result.message || undefined);
      router.push("/customers/list");
    } catch (reason) {
      const message =
        reason instanceof Error ? reason.message : "خطا در ثبت مشتری";

      if (message.includes("شماره موبایل")) {
        setServerErrors({ mobile: message });
      } else if (message.includes("ایمیل")) {
        setServerErrors({ email: message });
      } else {
        toast.error("خطا در ثبت مشتری", message);
      }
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
                href="/customers/list"
                className="rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#3b82f6] dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-[#3b82f6]"
              >
                <ArrowRight size={20} />
              </Link>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  افزودن مشتری جدید
                </h1>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  مشتری واقعی CRM را ثبت و در صورت نیاز به کارمند فروش تخصیص
                  دهید.
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 p-6"
            dir="rtl"
          >
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white">
                <UserRound size={18} className="text-[#3b82f6]" />
                اطلاعات اصلی مشتری
              </h2>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <InputField
                    label="نام و نام خانوادگی"
                    required
                    value={form.fullName}
                    maxLength={100}
                    onChange={(event) =>
                      handleChange("fullName", event.target.value)
                    }
                    placeholder="نام و نام خانوادگی"
                    disabled={isSubmitting}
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
                    required
                    value={form.mobile}
                    type="tel"
                    inputMode="numeric"
                    onChange={(event) =>
                      handleChange("mobile", numericValue(event.target.value, 11))
                    }
                    placeholder="09123456789"
                    dir="ltr"
                    maxLength={11}
                    disabled={isSubmitting}
                  />
                  {(errors.mobile || serverErrors.mobile) && (
                    <FieldValidation
                      message={errors.mobile || serverErrors.mobile}
                      show
                      type="error"
                    />
                  )}
                </div>

                <div>
                  <InputField
                    label="ایمیل"
                    value={form.email}
                    maxLength={150}
                    onChange={(event) =>
                      handleChange("email", event.target.value)
                    }
                    placeholder="example@domain.com"
                    dir="ltr"
                    type="email"
                    disabled={isSubmitting}
                  />
                  {(errors.email || serverErrors.email) && (
                    <FieldValidation
                      message={errors.email || serverErrors.email}
                      show
                      type="error"
                    />
                  )}
                </div>

                <JalaliDatePicker
                  label="تاریخ تولد"
                  value={form.birthDate}
                  onChange={(value) => handleChange("birthDate", value)}
                  disabled={isSubmitting}
                />
              </div>
            </section>

            <section className="space-y-4 border-t border-gray-200 pt-6 dark:border-[#1e1e1e]/50">
              <h2 className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white">
                <BriefcaseBusiness size={18} className="text-[#3b82f6]" />
                اطلاعات CRM و تخصیص
              </h2>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <CustomDropdown
                  label="کارمند فروش مسئول"
                  options={employeeOptions}
                  value={form.assignedUserId}
                  onChange={(value) => void handleEmployeeChange(value)}
                  placeholder="انتخاب کارمند فروش"
                  disabled={loadingOptions || isSubmitting}
                />

                <CustomDropdown
                  label="سطح مشتری"
                  options={loyaltyOptions}
                  value={form.loyaltyTier}
                  onChange={(value) => handleChange("loyaltyTier", value)}
                  placeholder={
                    form.assignedUserId
                      ? "انتخاب سطح مشتری"
                      : "ابتدا کارمند فروش را انتخاب کنید"
                  }
                  disabled={
                    !form.assignedUserId || loadingTiers || isSubmitting
                  }
                />

                <CustomDropdown
                  label="نوع مشتری"
                  options={toDropdown(options.definitions.customerTypes)}
                  value={form.customerTypeId}
                  onChange={(value) => handleChange("customerTypeId", value)}
                  placeholder="انتخاب نوع مشتری"
                  disabled={loadingOptions || isSubmitting}
                />

                <CustomDropdown
                  label="نوع فعالیت"
                  options={toDropdown(options.definitions.activityTypes)}
                  value={form.activityTypeId}
                  onChange={(value) => handleChange("activityTypeId", value)}
                  placeholder="انتخاب نوع فعالیت"
                  disabled={loadingOptions || isSubmitting}
                />

                <CustomDropdown
                  label="قدرت خرید"
                  options={toDropdown(options.definitions.purchasePowers)}
                  value={form.purchasePowerId}
                  onChange={(value) => handleChange("purchasePowerId", value)}
                  placeholder="انتخاب قدرت خرید"
                  disabled={loadingOptions || isSubmitting}
                />

                <CustomDropdown
                  label="راه آشنایی"
                  options={toDropdown(options.definitions.referralSources)}
                  value={form.referralSourceId}
                  onChange={(value) => handleChange("referralSourceId", value)}
                  placeholder="انتخاب راه آشنایی"
                  disabled={loadingOptions || isSubmitting}
                />
              </div>
            </section>

            {creditParameters.length ? (
              <section className="space-y-4 border-t border-gray-200 pt-6 dark:border-[#1e1e1e]/50">
                <div>
                  <h2 className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white">
                    <Gauge size={18} className="text-[#3b82f6]" />
                    ارزیابی اعتبار مشتری
                  </h2>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    مقادیر واقعی مشتری را وارد کنید؛ رتبه A تا E خودکار محاسبه می‌شود.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {creditParameters.map((parameter) => {
                    const grade = creditGrade(
                      parameter,
                      creditValues[parameter.id] || "",
                    );

                    return (
                      <div
                        key={parameter.id}
                        className="rounded-xl border border-gray-200 p-4 dark:border-[#2b2b2b]"
                      >
                        <InputField
                          label={`${parameter.name}${parameter.unit ? ` (${parameter.unit})` : ""
                            }`}
                          type="number"
                          min="0"
                          step="0.001"
                          inputMode="decimal"
                          value={creditValues[parameter.id] || ""}
                          error={creditErrors[parameter.id]}
                          onChange={(event) =>
                            handleCreditChange(
                              parameter.id,
                              event.target.value,
                            )
                          }
                          placeholder="مقدار واقعی مشتری"
                          disabled={isSubmitting || loadingOptions}
                        />

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] text-gray-500 dark:text-gray-400">
                            A:{parameter.gradeA} · B:{parameter.gradeB} · C:
                            {parameter.gradeC} · D:{parameter.gradeD} · E:
                            {parameter.gradeE}
                          </span>

                          <span
                            className={`rounded-full border px-2.5 py-1 text-xs font-black ${grade
                                ? "border-blue-400/30 bg-blue-500/10 text-blue-600 dark:text-blue-300"
                                : "border-gray-300 text-gray-400 dark:border-[#444]"
                              }`}
                          >
                            رتبه: {grade || "—"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ) : null}

            <section className="space-y-4 border-t border-gray-200 pt-6 dark:border-[#1e1e1e]/50">
              <h2 className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white">
                <MapPin size={18} className="text-[#3b82f6]" />
                آدرس
              </h2>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <CustomDropdown
                  label="استان"
                  options={provinceOptions}
                  value={form.province}
                  onChange={(value) => {
                    setForm((current) => ({
                      ...current,
                      province: value,
                      city: "",
                    }));
                  }}
                  placeholder="انتخاب استان"
                  disabled={isSubmitting}
                />

                <CustomDropdown
                  label="شهر"
                  options={cityOptions}
                  value={form.city}
                  onChange={(value) => handleChange("city", value)}
                  placeholder="انتخاب شهر"
                  disabled={!form.province || isSubmitting}
                />

                <div>
                  <InputField
                    label="کد پستی"
                    value={form.postalCode}
                    onChange={(event) =>
                      handleChange(
                        "postalCode",
                        numericValue(event.target.value, 10),
                      )
                    }
                    placeholder="۱۰ رقم"
                    dir="ltr"
                    inputMode="numeric"
                    maxLength={10}
                    disabled={isSubmitting}
                  />
                  {errors.postalCode && (
                    <FieldValidation
                      message={errors.postalCode}
                      show
                      type="error"
                    />
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                    آدرس
                  </label>
                  <textarea
                    value={form.address}
                    maxLength={500}
                    onChange={(event) =>
                      handleChange("address", event.target.value.slice(0, 500))
                    }
                    rows={4}
                    disabled={isSubmitting}
                    placeholder="نشانی کامل مشتری"
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm outline-none transition-all placeholder:text-gray-400 hover:border-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/15 disabled:opacity-60 dark:border-[#414141] dark:bg-[#101010] dark:text-gray-100 dark:placeholder:text-gray-500"
                  />
                  {errors.address && (
                    <FieldValidation
                      message={errors.address}
                      show
                      type="error"
                    />
                  )}
                  <div
                    dir="ltr"
                    className="mt-1 text-left text-[10px] tabular-nums text-gray-400"
                  >
                    {form.address.length}/500
                  </div>
                </div>
              </div>
            </section>

            <div className="flex items-center justify-end gap-3 border-t border-gray-200 pt-6 dark:border-[#1e1e1e]/50">
              <Button
                type="submit"
                disabled={isSubmitting || loadingOptions}
                variant="primary"
                size="lg"
                hideIcon
                className="flex items-center gap-2 px-6 py-3"
              >
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save size={18} />
                )}
                <span>{isSubmitting ? "در حال ثبت..." : "ثبت مشتری"}</span>
              </Button>

              <Link
                href="/customers/list"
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
