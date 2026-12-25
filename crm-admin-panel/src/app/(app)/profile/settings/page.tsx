// app/(app)/profile/settings/page.tsx
"use client";

import Button from "@/components/ui/Button";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { profileApi } from "@/lib/api-client";
import {
  ArrowRight,
  User,
  Mail,
  Smartphone,
  Key,
  Save,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
} from "lucide-react";

export default function SettingsPage() {
  const router = useRouter();

  // Profile form
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");

  // Password form
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // States
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // 🔥 Load profile
  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("auth_token");
        if (!token) {
          router.push("/auth/login");
          return;
        }

        try {
          const result = await profileApi.getProfile();
          if (result.success) {
            setName(result.data.name || "");
            setEmail(result.data.email || "");
            setMobile(result.data.mobile || "");
            return;
          }
        } catch {
          // Fallback to localStorage
        }

        const userName = localStorage.getItem("user_name");
        const userMobile = localStorage.getItem("user_mobile");
        setName(userName ? decodeURIComponent(userName) : "");
        setEmail("admin@example.com");
        setMobile(userMobile || "");
      } catch {
        setError("خطا در دریافت اطلاعات");
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [router]);

  // 🔥 Save Profile
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setSuccess("");
    setError("");

    try {
      const result = await profileApi.updateProfile({
        name: name.trim(),
        email: email.trim(),
      });

      if (result.success) {
        localStorage.setItem("user_name", encodeURIComponent(name.trim()));
        setSuccess("پروفایل با موفقیت به‌روزرسانی شد");
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError(result.error || "خطا در به‌روزرسانی");
      }
    } catch (err: any) {
      setError(err.message || "مشکلی پیش آمد");
    } finally {
      setSavingProfile(false);
    }
  };

  // 🔥 Change Password
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setChangingPassword(true);
    setSuccess("");
    setError("");

    if (newPassword.length < 6) {
      setError("رمز عبور باید حداقل ۶ کاراکتر باشد");
      setChangingPassword(false);
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("رمز عبور و تکرار آن یکسان نیستند");
      setChangingPassword(false);
      return;
    }

    try {
      const result = await profileApi.changePassword({
        currentPassword,
        newPassword,
      });

      if (result.success) {
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setSuccess("رمز عبور با موفقیت تغییر یافت");
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError(result.message || "خطا در تغییر رمز عبور");
      }
    } catch (err: any) {
      setError(err.message || "مشکلی پیش آمد");
    } finally {
      setChangingPassword(false);
    }
  };

  // Loading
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
      <div className="mx-auto max-w-[900px]">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3">
            <Link
              href="/profile"
              className="rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#3b82f6] dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-[#3b82f6]"
            >
              <ArrowRight size={20} />
            </Link>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              تنظیمات حساب
            </h1>
          </div>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 dark:border-green-900/50 dark:bg-green-900/10">
            <div className="flex items-center gap-2">
              <CheckCircle2
                size={18}
                className="text-green-600 dark:text-green-400"
              />
              <p className="text-sm text-green-600 dark:text-green-400">
                {success}
              </p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-900/50 dark:bg-red-900/10">
            <div className="flex items-center gap-2">
              <AlertCircle
                size={18}
                className="text-red-600 dark:text-red-400"
              />
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          </div>
        )}

        <div className="space-y-6">
          {/* Profile Form */}
          <div className="rounded-xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
            <div className="border-b border-gray-200 px-6 py-5 dark:border-[#1e1e1e]/50">
              <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white">
                <User size={20} className="text-[#3b82f6]" />
                ویرایش پروفایل
              </h2>
            </div>

            <form
              onSubmit={handleSaveProfile}
              className="space-y-5 p-6"
              dir="rtl"
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* Name */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                    نام و نام خانوادگی
                  </label>
                  <div className="relative">
                    <User
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                      size={18}
                    />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-4 pr-10 text-sm text-gray-900 outline-none transition-all focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
                      placeholder="نام و نام خانوادگی"
                      disabled={savingProfile}
                    />
                  </div>
                </div>

                {/* Email */}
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-4 pr-10 text-sm text-gray-900 outline-none transition-all focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
                      placeholder="email@example.com"
                      disabled={savingProfile}
                    />
                  </div>
                </div>
              </div>

              {/* Mobile (readonly) */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  شماره موبایل
                </label>
                <div className="relative">
                  <Smartphone
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={18}
                  />
                  <input
                    type="text"
                    value={mobile}
                    disabled
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-4 pr-10 text-sm text-gray-500 outline-none cursor-not-allowed dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a]/50 dark:text-gray-400"
                    placeholder="09xxxxxxxxx"
                  />
                </div>
                <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">
                  شماره موبایل قابل تغییر نیست
                </p>
              </div>

              {/* Save Button */}
              <div className="flex justify-end pt-2">
                <Button type="submit" disabled={savingProfile} variant="primary" size="lg" hideIcon className="flex items-center gap-2 px-6 py-3">
                  {savingProfile ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save size={18} />
                  )}
                  <span>
                    {savingProfile ? "در حال ذخیره..." : "ذخیره تغییرات"}
                  </span>
                </Button>
              </div>
            </form>
          </div>

          {/* Password Form */}
          <div className="rounded-xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
            <div className="border-b border-gray-200 px-6 py-5 dark:border-[#1e1e1e]/50">
              <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white">
                <Lock size={20} className="text-[#f59e0b]" />
                تغییر رمز عبور
              </h2>
            </div>

            <form
              onSubmit={handleChangePassword}
              className="space-y-5 p-6"
              dir="rtl"
            >
              {/* Current Password */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  رمز عبور فعلی
                </label>
                <div className="relative">
                  <Key
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={18}
                  />
                  <input
                    type={showCurrentPassword ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-10 text-sm text-gray-900 outline-none transition-all focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
                    placeholder="••••••••"
                    disabled={changingPassword}
                  />
                  <Button type="button" onClick={() => setShowCurrentPassword(!showCurrentPassword)} variant="primary" hideIcon className="absolute left-3 top-1/2 -translate-y-1/2">
                    {showCurrentPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* New Password */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                    رمز عبور جدید
                  </label>
                  <div className="relative">
                    <Lock
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                      size={18}
                    />
                    <input
                      type={showNewPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-10 text-sm text-gray-900 outline-none transition-all focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
                      placeholder="حداقل ۶ کاراکتر"
                      disabled={changingPassword}
                    />
                    <Button type="button" onClick={() => setShowNewPassword(!showNewPassword)} variant="primary" hideIcon className="absolute left-3 top-1/2 -translate-y-1/2">
                      {showNewPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </Button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                    تکرار رمز عبور جدید
                  </label>
                  <div className="relative">
                    <Lock
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                      size={18}
                    />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-10 text-sm text-gray-900 outline-none transition-all focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
                      placeholder="تکرار رمز جدید"
                      disabled={changingPassword}
                    />
                    <Button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword) } variant="primary" hideIcon className="absolute left-3 top-1/2 -translate-y-1/2">
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Change Password Button */}
              <div className="flex justify-end pt-2">
                <Button type="submit" disabled={ changingPassword || !currentPassword || !newPassword || !confirmPassword } variant="primary" size="lg" hideIcon className="flex items-center gap-2 px-6 py-3">
                  {changingPassword ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Key size={18} />
                  )}
                  <span>
                    {changingPassword ? "در حال تغییر..." : "تغییر رمز عبور"}
                  </span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
