// app/(app)/employees/[id]/edit/page.tsx
"use client";

import Button from "@/components/ui/Button";
import { useState, type FormEvent, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import {
  ArrowRight,
  User,
  Smartphone,
  Mail,
  Shield,
  Save,
  Loader2,
  UserCircle,
  AlertCircle,
  Eye,
  EyeOff,
} from "lucide-react";
import Link from "next/link";
import CustomDropdown, { DropdownOption } from "@/components/ui/CustomDropdown";
import { toast } from "@/components/ui/Toast";
import { permissionsApi } from "@/lib/api-client";

export default function EditEmployeePage() {
  const router = useRouter();
  const params = useParams();
  const employeeId = params.id as string;

  const [form, setForm] = useState({
    username: "",
    fullName: "",
    mobile: "",
    email: "",
    password: "",
    permissionId: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loadingEmployee, setLoadingEmployee] = useState(true);
  const [permissionOptions, setPermissionOptions] = useState<DropdownOption[]>(
    [],
  );
  const [loadingPermissions, setLoadingPermissions] = useState(true);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        setLoadingPermissions(true);
        setLoadingEmployee(true);

        const token = localStorage.getItem("auth_token");
        const apiUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

        const [permRes, empRes] = await Promise.all([
          permissionsApi.getAll(),
          fetch(`${apiUrl}/employees`, {
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
          }),
        ]);

        if (permRes.success && permRes.data) {
          setPermissionOptions(
            (permRes.data as any[]).map((p: any) => ({
              value: String(p.id),
              label: p.name,
              icon: Shield,
            })),
          );
        }

        const empData = await empRes.json();
        if (empData.success && empData.data) {
          const employee = empData.data.find(
            (e: any) => String(e.id) === employeeId,
          );
          if (employee) {
            setForm({
              username: employee.username || "",
              fullName: employee.name || "",
              mobile: employee.mobile || "",
              email: employee.email || "",
              password: "",
              permissionId: employee.permission_id
                ? String(employee.permission_id)
                : "",
            });
          } else {
            toast.error("کارمند یافت نشد");
            router.push("/employees/manage");
          }
        }
      } catch {
        toast.error("خطا در دریافت اطلاعات");
      } finally {
        setLoadingPermissions(false);
        setLoadingEmployee(false);
      }
    }
    loadData();
  }, [employeeId, router]);

  const clearFieldError = (field: string) => {
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setGeneralError("");
  };

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    clearFieldError(field);
  };

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleChange("mobile", e.target.value.replace(/\D/g, "").slice(0, 11));
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};

    if (!form.fullName.trim()) errs.fullName = "نام و نام خانوادگی الزامی است";
    if (!form.mobile.trim() || !/^09\d{9}$/.test(form.mobile))
      errs.mobile = "شماره موبایل ۱۱ رقم با ۰۹ الزامی است";
    if (form.password && form.password.length < 6)
      errs.password = "رمز عبور حداقل ۶ کاراکتر الزامی است";
    if (!form.permissionId) errs.permissionId = "سطح دسترسی را انتخاب کنید";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "ایمیل معتبر نیست";

    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const mapLaravelErrors = (errors: Record<string, string[]>) => {
    const fieldMap: Record<string, string> = {
      username: "username",
      name: "fullName",
      mobile: "mobile",
      email: "email",
      password: "password",
      permission_id: "permissionId",
    };

    const translated: Record<string, string> = {};
    for (const [key, messages] of Object.entries(errors)) {
      const frontField = fieldMap[key] || key;
      const msg = messages[0] || "";

      if (
        msg.includes("taken") ||
        msg.includes("تکراری") ||
        msg.includes("exists") ||
        msg.includes("already")
      ) {
        const labels: Record<string, string> = {
          username: "این نام کاربری",
          mobile: "این شماره موبایل",
          email: "این ایمیل",
        };
        translated[frontField] =
          `${labels[frontField] || key} قبلاً ثبت شده است`;
      } else if (msg.includes("required")) {
        translated[frontField] = "این فیلد الزامی است";
      } else if (msg.includes("min")) {
        translated[frontField] = "حداقل ۶ کاراکتر الزامی است";
      } else if (msg.includes("regex") || msg.includes("format")) {
        translated[frontField] = "فرمت وارد شده معتبر نیست";
      } else if (msg.includes("email")) {
        translated[frontField] = "ایمیل معتبر نیست";
      } else {
        translated[frontField] = msg;
      }
    }
    return translated;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({});
    setGeneralError("");

    if (!validate()) {
      toast.warning("لطفاً خطاهای فرم را بررسی کنید");
      return;
    }

    setIsSubmitting(true);

    try {
      const token = localStorage.getItem("auth_token");
      const body: Record<string, any> = {
        name: form.fullName.trim(),
        mobile: form.mobile,
        email: form.email.trim() || null,
        permission_id: Number(form.permissionId),
      };

      if (form.username.trim()) {
        body.username = form.username.trim();
      }

      if (form.password) {
        body.password = form.password;
      }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"}/employees/${employeeId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
          body: JSON.stringify(body),
        },
      );

      const result = await res.json();

      if (result.success) {
        toast.success("کارمند با موفقیت به‌روزرسانی شد");
        router.push("/employees/manage");
      } else {
        if (result.errors) {
          const mapped = mapLaravelErrors(result.errors);
          setFieldErrors(mapped);
          const firstMsg = Object.values(mapped)[0];
          toast.error(firstMsg);
        } else if (result.message) {
          setGeneralError(result.message);
          toast.error(result.message);
        } else {
          setGeneralError("خطا در به‌روزرسانی کارمند");
          toast.error("خطا در به‌روزرسانی کارمند");
        }
      }
    } catch (err: any) {
      const msg = "خطا در ارتباط با سرور";
      setGeneralError(msg);
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const hasError = (field: string) => !!fieldErrors[field];
  const getError = (field: string) => fieldErrors[field];

  if (loadingEmployee) {
    return (
      <main className="min-h-screen p-4 sm:p-6">
        <div className="flex h-96 items-center justify-center">
          <Loader2 className="h-12 w-12 animate-spin text-[#3b82f6]" />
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
                href="/employees/manage"
                className="rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#3b82f6] dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-[#3b82f6]"
              >
                <ArrowRight size={20} />
              </Link>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                ویرایش کارمند
              </h1>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 p-6"
            dir="rtl"
          >
            {/* خطای عمومی */}
            {generalError && (
              <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600 dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-400">
                <AlertCircle size={18} />
                <span>{generalError}</span>
              </div>
            )}

            <div className="space-y-4">
              <h2 className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white">
                <UserCircle size={18} className="text-[#3b82f6]" /> اطلاعات
                کاربری
              </h2>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                    نام و نام خانوادگی <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                      size={18}
                    />
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => handleChange("fullName", e.target.value)}
                      className={`w-full rounded-xl border bg-white py-3 pl-4 pr-10 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600 ${
                        hasError("fullName")
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
                          : "border-gray-200 dark:border-[#1e1e1e]/50"
                      }`}
                      placeholder="نام و نام خانوادگی"
                      disabled={isSubmitting}
                    />
                  </div>
                  {hasError("fullName") && (
                    <p className="mt-1 text-xs text-red-500">
                      {getError("fullName")}
                    </p>
                  )}
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                    نام کاربری
                  </label>
                  <div className="relative">
                    <UserCircle
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                      size={18}
                    />
                    <input
                      type="text"
                      value={form.username}
                      onChange={(e) => handleChange("username", e.target.value)}
                      className={`w-full rounded-xl border bg-white py-3 pl-4 pr-10 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600 ${
                        hasError("username")
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
                          : "border-gray-200 dark:border-[#1e1e1e]/50"
                      }`}
                      placeholder="مثال: ali.ahmadi"
                      disabled={isSubmitting}
                    />
                  </div>
                  {hasError("username") && (
                    <p className="mt-1 text-xs text-red-500">
                      {getError("username")}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                    شماره موبایل <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Smartphone
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                      size={18}
                    />
                    <input
                      type="tel"
                      value={form.mobile}
                      onChange={handleMobileChange}
                      maxLength={11}
                      inputMode="numeric"
                      className={`w-full rounded-xl border bg-white py-3 pl-4 pr-10 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600 ${
                        hasError("mobile")
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
                          : "border-gray-200 dark:border-[#1e1e1e]/50"
                      }`}
                      placeholder="09123456789"
                      disabled={isSubmitting}
                    />
                  </div>
                  {hasError("mobile") && (
                    <p className="mt-1 text-xs text-red-500">
                      {getError("mobile")}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                    ایمیل
                  </label>
                  <div className="relative">
                    <Mail
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                      size={18}
                    />
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className={`w-full rounded-xl border bg-white py-3 pl-4 pr-10 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600 ${
                        hasError("email")
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
                          : "border-gray-200 dark:border-[#1e1e1e]/50"
                      }`}
                      placeholder="example@domain.com"
                      disabled={isSubmitting}
                    />
                  </div>
                  {hasError("email") && (
                    <p className="mt-1 text-xs text-red-500">
                      {getError("email")}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  رمز عبور جدید{" "}
                  <span className="text-xs font-normal text-gray-400">
                    (خالی بگذارید تا تغییر نکند)
                  </span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    className={`w-full rounded-xl border bg-white py-3 pl-10 pr-4 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600 ${
                      hasError("password")
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
                        : "border-gray-200 dark:border-[#1e1e1e]/50"
                    }`}
                    placeholder="حداقل ۶ کاراکتر (اختیاری)"
                    disabled={isSubmitting}
                  />
                  <Button type="button" onClick={() => setShowPassword(!showPassword)} variant="primary" hideIcon className="absolute left-3 top-1/2 -translate-y-1/2">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </Button>
                </div>
                {hasError("password") && (
                  <p className="mt-1 text-xs text-red-500">
                    {getError("password")}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-4 border-t border-gray-200 pt-6 dark:border-[#1e1e1e]/50">
              <h2 className="flex items-center gap-2 text-base font-bold text-gray-900 dark:text-white">
                <Shield size={18} className="text-[#3b82f6]" /> سطح دسترسی
              </h2>
              {loadingPermissions ? (
                <div className="text-sm text-gray-500">در حال بارگذاری...</div>
              ) : (
                <div>
                  <CustomDropdown
                    label="انتخاب سطح دسترسی"
                    required
                    options={permissionOptions}
                    value={form.permissionId}
                    onChange={(val) => handleChange("permissionId", val)}
                    placeholder="انتخاب کنید"
                  />
                  {hasError("permissionId") && (
                    <p className="mt-1 text-xs text-red-500">
                      {getError("permissionId")}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-gray-200 pt-6 dark:border-[#1e1e1e]/50">
              <Button type="submit" disabled={isSubmitting} variant="primary" size="lg" hideIcon className="flex items-center gap-2 px-6 py-3">
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save size={18} />
                )}
                <span>
                  {isSubmitting ? "در حال ذخیره..." : "ذخیره تغییرات"}
                </span>
              </Button>
              <Link
                href="/employees/manage"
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
