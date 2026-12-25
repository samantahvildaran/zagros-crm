// app/(app)/profile/page.tsx
"use client";

import Button from "@/components/ui/Button";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authApi, profileApi } from "@/lib/api-client";
import {
  ArrowRight,
  Mail,
  Smartphone,
  Shield,
  Calendar,
  Loader2,
  AlertCircle,
  LogOut,
  Settings,
  Activity,
  Bell,
  Inbox,
  CheckCircle2,
  XCircle,
} from "lucide-react";

interface ProfileData {
  id: number;
  name: string;
  email: string;
  mobile: string;
  avatar: string;
  isAdmin: boolean;
  hasPassword: boolean;
  notificationsCount: number;
  inboxCount: number;
  lastLogin: string;
  createdAt: string;
}

const fmtDate = (iso?: string) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

function ChevronLeft({
  size = 16,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [loggingOut, setLoggingOut] = useState(false);

  // 🔥 Fetch profile from Laravel API
  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("auth_token");

        if (!token) {
          router.push("/auth/login");
          return;
        }

        // Try API first
        try {
          const result = await profileApi.getProfile();
          if (result.success) {
            setProfile({
              id: result.data.id,
              name: result.data.name,
              email: result.data.email,
              mobile: result.data.mobile,
              avatar: result.data.avatar || "/avatar.webp",
              isAdmin: result.data.isAdmin,
              hasPassword: result.data.hasPassword,
              notificationsCount: result.data.notificationsCount || 0,
              inboxCount: result.data.inboxCount || 0,
              lastLogin: result.data.lastLogin,
              createdAt: result.data.createdAt,
            });
            return;
          }
        } catch {
          // Fallback to localStorage
        }

        // Fallback
        const userName = localStorage.getItem("user_name");
        const userMobile = localStorage.getItem("user_mobile");
        const isAdmin = localStorage.getItem("is_admin") === "1";

        setProfile({
          id: 1,
          name: userName ? decodeURIComponent(userName) : "مدیر سیستم",
          email: "admin@example.com",
          mobile: userMobile || "09123456789",
          avatar: "/avatar.webp",
          isAdmin,
          hasPassword: true,
          notificationsCount: 0,
          inboxCount: 0,
          lastLogin: new Date().toISOString(),
          createdAt: new Date().toISOString(),
        });
      } catch (err: any) {
        setError("خطا در دریافت اطلاعات پروفایل");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [router]);

  // 🔥 Logout via API
  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await authApi.logout();
    } catch {
      // ignore
    } finally {
      localStorage.removeItem("auth_token");
      localStorage.removeItem("user_name");
      localStorage.removeItem("user_mobile");
      localStorage.removeItem("is_admin");
      router.push("/auth/login");
    }
  };

  // Loading
  if (loading) {
    return (
      <main className="min-h-screen p-4 sm:p-6">
        <div className="flex h-96 items-center justify-center">
          <div className="text-center">
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-[#3b82f6]" />
            <p className="mt-4 text-sm text-gray-500">در حال بارگذاری...</p>
          </div>
        </div>
      </main>
    );
  }

  // Error
  if (error || !profile) {
    return (
      <main className="min-h-screen p-4 sm:p-6">
        <div className="flex h-96 flex-col items-center justify-center gap-4">
          <AlertCircle size={64} className="text-gray-400" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {error || "پروفایل یافت نشد"}
          </h2>
          <Button onClick={() => router.push("/auth/login")} variant="primary" size="lg" hideIcon className="px-6 py-3">
            رفتن به صفحه ورود
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-4 sm:p-6">
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#3b82f6] dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-[#3b82f6]"
            >
              <ArrowRight size={20} />
            </Link>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              پروفایل من
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/profile/settings"
              className="flex items-center gap-2 rounded-xl border border-[#3b82f6] bg-[#3b82f6]/10 px-4 py-2.5 text-sm font-medium text-[#3b82f6] transition-all hover:bg-[#3b82f6] hover:text-white"
            >
              <Settings size={16} />
              تنظیمات
            </Link>
            <Button onClick={handleLogout} disabled={loggingOut} variant="danger" hideIcon className="flex items-center gap-2 border px-4 py-2.5">
              <LogOut size={16} />
              {loggingOut ? "در حال خروج..." : "خروج"}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main */}
          <div className="space-y-6 lg:col-span-2">
            {/* Profile Card */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
              <div className="flex items-start gap-4">
                <div className="relative">
                  <img
                    src={profile.avatar || "/avatar.webp"}
                    alt={profile.name}
                    className="h-20 w-20 rounded-full object-cover ring-4 ring-gray-100 dark:ring-[#1e1e1e]"
                  />
                  {profile.isAdmin && (
                    <span className="absolute -bottom-1 -right-1 rounded-full bg-[#f59e0b] p-1 shadow-lg">
                      <Shield size={14} className="text-white" />
                    </span>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                      {profile.name}
                    </h2>
                    {profile.isAdmin && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#f59e0b]/30 bg-[#f59e0b]/10 px-2.5 py-1 text-xs font-bold text-[#f59e0b]">
                        <Shield size={12} />
                        مدیر سیستم
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    شناسه کاربری: #{profile.id}
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Mail size={16} className="text-gray-400" />
                      <span className="text-gray-600 dark:text-gray-400">
                        {profile.email}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Smartphone size={16} className="text-gray-400" />
                      <span
                        dir="ltr"
                        className="font-mono text-gray-600 dark:text-gray-400"
                      >
                        {profile.mobile}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Shield size={16} className="text-gray-400" />
                      <span className="text-gray-600 dark:text-gray-400">
                        {profile.hasPassword
                          ? "رمز عبور تنظیم شده"
                          : "بدون رمز عبور"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3b82f6]/10">
                    <Calendar size={24} className="text-[#3b82f6]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      آخرین ورود
                    </p>
                    <p className="mt-1 text-sm font-bold text-gray-900 dark:text-white">
                      {fmtDate(profile.lastLogin)}
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#10b981]/10">
                    <Calendar size={24} className="text-[#10b981]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      تاریخ عضویت
                    </p>
                    <p className="mt-1 text-sm font-bold text-gray-900 dark:text-white">
                      {fmtDate(profile.createdAt)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Links */}
            <div className="rounded-xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
              <div className="border-b border-gray-200 px-6 py-4 dark:border-[#1e1e1e]/50">
                <h3 className="text-base font-bold text-gray-900 dark:text-white">
                  دسترسی سریع
                </h3>
              </div>
              <div className="p-4 space-y-2">
                {[
                  {
                    href: "/profile/activity",
                    icon: Activity,
                    color: "text-[#3b82f6]",
                    label: "گزارش فعالیت",
                  },
                  {
                    href: "/profile/inbox",
                    icon: Inbox,
                    color: "text-[#8b5cf6]",
                    label: "پیام‌ها",
                    badge: profile.inboxCount,
                    badgeColor: "bg-[#8b5cf6]",
                  },
                  {
                    href: "/profile/notifications",
                    icon: Bell,
                    color: "text-[#f59e0b]",
                    label: "اعلان‌ها",
                    badge: profile.notificationsCount,
                    badgeColor: "bg-[#f59e0b]",
                  },
                  {
                    href: "/profile/settings",
                    icon: Settings,
                    color: "text-gray-400",
                    label: "تنظیمات حساب",
                  },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-3 rounded-xl p-3 text-sm text-gray-700 transition-colors hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-[#1e1e1e]"
                  >
                    <item.icon size={18} className={item.color} />
                    <span>{item.label}</span>
                    {item.badge && item.badge > 0 && (
                      <span
                        className={`mr-auto rounded-full ${item.badgeColor} px-2 py-0.5 text-xs text-white`}
                      >
                        {item.badge}
                      </span>
                    )}
                    <ChevronLeft className="text-gray-400 ml-auto" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Status Card */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
              <h3 className="mb-4 text-base font-bold text-gray-900 dark:text-white">
                وضعیت حساب
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    دسترسی ادمین
                  </span>
                  {profile.isAdmin ? (
                    <CheckCircle2 size={18} className="text-[#10b981]" />
                  ) : (
                    <XCircle size={18} className="text-[#ef4444]" />
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    رمز عبور
                  </span>
                  {profile.hasPassword ? (
                    <CheckCircle2 size={18} className="text-[#10b981]" />
                  ) : (
                    <XCircle size={18} className="text-[#ef4444]" />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
