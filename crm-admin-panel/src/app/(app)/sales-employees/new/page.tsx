"use client";

import Button from "@/components/ui/Button";
import FieldValidation from "@/components/ui/FieldValidation";
import InputField from "@/components/ui/InputField";
import Checkbox from "@/components/ui/Checkbox";
import { toast } from "@/components/ui/Toast";
import { adminUsersApi } from "@/lib/admin-users-api";
import { ALL_SALES_PANEL_PATHS, SALES_PANEL_PERMISSIONS } from "@/lib/sales-panel-permissions";
import { ArrowRight, Loader2, Save, Shield, UserCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

type FormState = {
  firstName: string;
  familyName: string;
  username: string;
  mobile: string;
  email: string;
  password: string;
  jobTitle: string;
  allowedMenus: string[];
};


const emptyForm: FormState = {
  firstName: "",
  familyName: "",
  username: "",
  mobile: "",
  email: "",
  password: "",
  jobTitle: "",
  allowedMenus: ALL_SALES_PANEL_PATHS,
};

export default function NewSalesEmployeePage() {
  const router = useRouter();

  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);



  const handleChange = (field: keyof FormState, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((current) => ({
        ...current,
        [field]: "",
      }));
    }
  };

  const togglePermission = (path: string) => setForm((current) => ({
    ...current,
    allowedMenus: current.allowedMenus.includes(path)
      ? current.allowedMenus.filter((item) => item !== path)
      : [...current.allowedMenus, path],
  }));

  const validate = () => {
    const next: Record<string, string> = {};

    if (form.firstName.trim().length < 2) {
      next.firstName = "نام باید حداقل ۲ کاراکتر باشد";
    }

    if (form.familyName.trim().length < 2) {
      next.familyName = "نام خانوادگی باید حداقل ۲ کاراکتر باشد";
    }

    if (form.username.trim() && form.username.trim().length < 3) {
      next.username = "نام کاربری باید حداقل ۳ کاراکتر باشد";
    }

    if (!/^09\d{9}$/.test(form.mobile)) {
      next.mobile = "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود";
    }

    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      next.email = "ایمیل معتبر نیست";
    }

    if (form.password.length < 6) {
      next.password = "رمز عبور باید حداقل ۶ کاراکتر باشد";
    }


    setErrors(next);

    if (Object.keys(next).length > 0) {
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

      await adminUsersApi.create({
        firstName: form.firstName.trim(),
        familyName: form.familyName.trim(),
        username: form.username.trim() || undefined,
        mobile: form.mobile,
        email: form.email.trim() || undefined,
        password: form.password,
        jobTitle: form.jobTitle.trim() || undefined,
        allowedMenus: form.allowedMenus,
      } as any);

      toast.success("کارمند فروش با موفقیت ثبت شد");
      router.push("/sales-employees/list");
    } catch (reason) {
      toast.error(
        "ثبت کارمند فروش انجام نشد",
        reason instanceof Error ? reason.message : undefined,
      );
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
                href="/sales-employees/list"
                className="rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#3b82f6] dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-[#3b82f6]"
              >
                <ArrowRight size={20} />
              </Link>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  افزودن کارمند فروش جدید
                </h1>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  ساخت حساب کارمند فروش برای ورود به پنل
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
                <UserCircle size={18} className="text-[#3b82f6]" />
                اطلاعات کارمند فروش
              </h2>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <InputField
                    label="نام"
                    required
                    value={form.firstName}
                    onChange={(event) =>
                      handleChange("firstName", event.target.value)
                    }
                    disabled={isSubmitting}
                  />
                  {errors.firstName && (
                    <FieldValidation
                      message={errors.firstName}
                      show
                      type="error"
                    />
                  )}
                </div>

                <div>
                  <InputField
                    label="نام خانوادگی"
                    required
                    value={form.familyName}
                    onChange={(event) =>
                      handleChange("familyName", event.target.value)
                    }
                    disabled={isSubmitting}
                  />
                  {errors.familyName && (
                    <FieldValidation
                      message={errors.familyName}
                      show
                      type="error"
                    />
                  )}
                </div>

                <div>
                  <InputField
                    label="نام کاربری (اختیاری)"
                    value={form.username}
                    onChange={(event) =>
                      handleChange("username", event.target.value)
                    }
                    placeholder="مثال: ali.ahmadi"
                    dir="ltr"
                    disabled={isSubmitting}
                  />
                  {errors.username && (
                    <FieldValidation
                      message={errors.username}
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
                    onChange={(event) =>
                      handleChange(
                        "mobile",
                        event.target.value.replace(/\D/g, "").slice(0, 11),
                      )
                    }
                    placeholder="09123456789"
                    dir="ltr"
                    maxLength={11}
                    disabled={isSubmitting}
                  />
                  {errors.mobile && (
                    <FieldValidation
                      message={errors.mobile}
                      show
                      type="error"
                    />
                  )}
                </div>

                <div>
                  <InputField
                    label="ایمیل"
                    type="email"
                    value={form.email}
                    onChange={(event) =>
                      handleChange("email", event.target.value)
                    }
                    placeholder="example@domain.com"
                    dir="ltr"
                    disabled={isSubmitting}
                  />
                  {errors.email && (
                    <FieldValidation message={errors.email} show type="error" />
                  )}
                </div>

                <div>
                  <InputField label="سمت" value={form.jobTitle} onChange={(event) => handleChange("jobTitle", event.target.value)} placeholder="مثال: کارشناس فروش" disabled={isSubmitting} />
                </div>

                <div>
                  <InputField
                    label="رمز عبور"
                    type="password"
                    required
                    value={form.password}
                    onChange={(event) =>
                      handleChange("password", event.target.value)
                    }
                    placeholder="حداقل ۶ کاراکتر"
                    dir="ltr"
                    disabled={isSubmitting}
                  />
                  {errors.password && (
                    <FieldValidation
                      message={errors.password}
                      show
                      type="error"
                    />
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-xs leading-6 text-blue-700 dark:border-blue-900/30 dark:bg-blue-950/20 dark:text-blue-300">
                عضویت کارمند در تیم‌های فروش از بخش «تیم‌های فروش» مدیریت می‌شود و
                هر کارمند می‌تواند هم‌زمان عضو چند تیم باشد.
              </div>
            </section>

            <section className="space-y-4 border-t border-gray-200 pt-6 dark:border-[#1e1e1e]/50">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white"><Shield size={18} className="text-[#3b82f6]" />سطح دسترسی منوهای پنل فروش</h2>
                <div className="flex gap-2 text-xs"><button type="button" className="text-blue-600" onClick={() => setForm((c) => ({ ...c, allowedMenus: ALL_SALES_PANEL_PATHS }))}>انتخاب همه</button><span className="text-gray-300">|</span><button type="button" className="text-gray-500" onClick={() => setForm((c) => ({ ...c, allowedMenus: [] }))}>لغو همه</button></div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {SALES_PANEL_PERMISSIONS.map((group) => <div key={group.group} className="rounded-xl border border-gray-200 bg-white p-3 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a]"><div className="mb-1 px-3 text-sm font-bold text-gray-900 dark:text-white">{group.group}</div><div className="grid sm:grid-cols-2">{group.items.map((item) => <Checkbox key={item.path} checked={form.allowedMenus.includes(item.path)} onChange={() => togglePermission(item.path)} label={item.label} description={item.path} size="sm" disabled={isSubmitting} />)}</div></div>)}
              </div>
              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm font-medium text-blue-700 dark:border-[#3b82f6]/30 dark:bg-[#3b82f6]/10 dark:text-[#3b82f6]">{form.allowedMenus.length.toLocaleString("fa-IR")} منو انتخاب شده است</div>
            </section>

            <div className="flex items-center justify-end gap-3 border-t border-gray-200 pt-6 dark:border-[#1e1e1e]/50">
              <Button
                type="submit"
                disabled={isSubmitting}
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
                <span>
                  {isSubmitting ? "در حال ثبت..." : "ثبت کارمند فروش"}
                </span>
              </Button>

              <Link
                href="/sales-employees/list"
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
