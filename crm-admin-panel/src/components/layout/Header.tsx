// components/layout/Header.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { Popover, Transition } from "@headlessui/react";
import { Bell, Menu, LogOut, Loader2, User } from "lucide-react";
import { Fragment, useState, useEffect } from "react";
import { authApi } from "@/lib/api-client";
import MessagesMenu from "@/components/messages/MessagesMenu";
import NotificationDropdown from "@/components/notifications/NotificationDropdown";

type HeaderProps = {
  onMenuToggle?: () => void;
  title?: string;
};

interface UserInfo {
  name: string;
  mobile: string;
  avatar: string;
  permissionName: string;
  notificationsCount: number;
  inboxCount: number;
}

export default function Header({
  onMenuToggle,
  title = "پنل مدیریت",
}: HeaderProps) {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (!token) {
      setLoading(false);
      return;
    }

    const name = localStorage.getItem("user_name");
    const mobile = localStorage.getItem("user_mobile");

    if (name && mobile) {
      setUser({
        name: decodeURIComponent(name),
        mobile: mobile,
        avatar: "/avatar.webp",
        permissionName: localStorage.getItem("user_permission_name") || "",
        notificationsCount: 0,
        inboxCount: 0,
      });
    }

    fetch(
      `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api"}/admin/auth/profile`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      },
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.user) {
          const d = data.user;
          const name = `${d.firstName || ""} ${d.familyName || ""}`.trim();
          localStorage.setItem("user_name", encodeURIComponent(name));
          localStorage.setItem("user_mobile", d.mobile || "");
          localStorage.setItem("user_permission_name", "مدیر سیستم");
          setUser({
            name,
            mobile: d.mobile || "",
            avatar: d.avatar || "/avatar.webp",
            permissionName: "مدیر سیستم",
            notificationsCount: 0,
            inboxCount: 0,
          });
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await authApi.logout();
    } catch {}
    localStorage.clear();
    document.cookie =
      "auth_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    window.location.href = "/auth/login";
  };

  if (loading) {
    return (
      <div className="flex w-full items-center justify-between pl-4 sm:pl-10">
        <Loader2 className="h-5 w-5 animate-spin text-[#3b82f6]" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="flex w-full items-center justify-between pl-4 sm:pl-10">
      <div className="flex items-center gap-2">
        <button
          onClick={onMenuToggle}
          aria-label="باز کردن منو"
          className="rounded-xl p-2 text-gray-600 transition-all hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-[#1e1e1e]/50 lg:hidden"
        >
          <Menu size={18} />
        </button>
        <h1 className="text-[13px] font-semibold text-gray-900 dark:text-white sm:text-[14px]">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-3 pr-4 sm:pr-10">
        <Popover className="relative">
          <Popover.Button
            aria-label="پروفایل"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg shadow-blue-500/5 ring-1 ring-gray-200 transition-all hover:scale-105 hover:shadow-xl hover:shadow-blue-500/10 hover:ring-[#3b82f6]/50 focus:outline-none dark:bg-[#0f0f0f]/98 dark:ring-[#1e1e1e]/50"
          >
            <Image
              src={user.avatar}
              alt={user.name}
              width={32}
              height={32}
              className="h-8 w-8 rounded-full"
            />
          </Popover.Button>

          <Transition
            as={Fragment}
            enter="transition duration-150 ease-out"
            enterFrom="opacity-0 translate-y-1 scale-95"
            enterTo="opacity-100 translate-y-0 scale-100"
            leave="transition duration-100 ease-in"
            leaveFrom="opacity-100 translate-y-0 scale-100"
            leaveTo="opacity-0 translate-y-1 scale-95"
          >
            <Popover.Panel className="absolute left-4 right-auto top-full z-50 mt-2 w-64 overflow-hidden rounded-xl border border-gray-200 bg-white/98 shadow-xl shadow-blue-500/10 backdrop-blur-2xl dark:border-[#1e1e1e]/50 dark:bg-[#0f0f0f]/98">
              <div className="flex items-center justify-start gap-2 p-3">
                <Image
                  src={user.avatar}
                  alt={user.name}
                  width={36}
                  height={36}
                  className="rounded-full ring-1 ring-gray-200 dark:ring-[#1e1e1e]/50 flex-shrink-0"
                />
                <div className="flex-1 min-w-0 text-right">
                  <div className="text-[13px] font-extrabold text-gray-900 dark:text-white truncate">
                    {user.name}
                  </div>
                  <div className="text-[11px] text-gray-500 dark:text-gray-500 truncate">
                    {user.mobile}
                  </div>
                  {user.permissionName && (
                    <div className="mt-0.5 text-[10px] text-blue-600 dark:text-blue-400 truncate">
                      {user.permissionName}
                    </div>
                  )}
                </div>
              </div>

              <div className="h-px bg-gray-200 dark:bg-[#1e1e1e]/50" />

              <div className="py-1 text-[13px]">
                <Link
                  href="/profile"
                  className="block px-4 py-2 text-right text-gray-900 transition-colors hover:bg-gray-100 dark:text-white dark:hover:bg-[#1e1e1e]/50"
                >
                  پروفایل من
                </Link>
                <Link
                  href="/profile/settings"
                  className="block px-4 py-2 text-right text-gray-900 transition-colors hover:bg-gray-100 dark:text-white dark:hover:bg-[#1e1e1e]/50"
                >
                  تنظیمات حساب
                </Link>
                <Link
                  href="/profile/activity"
                  className="block px-4 py-2 text-right text-gray-900 transition-colors hover:bg-gray-100 dark:text-white dark:hover:bg-[#1e1e1e]/50"
                >
                  گزارش فعالیت
                </Link>
              </div>

              <div className="h-px bg-gray-200 dark:bg-[#1e1e1e]/50" />

              <div className="p-2">
                <button
                  disabled={loggingOut}
                  className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-center text-[13px] text-red-600 transition-all hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60 dark:text-red-400 dark:hover:bg-red-900/20"
                  onClick={handleLogout}
                >
                  <LogOut size={16} />
                  <span>{loggingOut ? "در حال خروج..." : "خروج از حساب"}</span>
                </button>
              </div>
            </Popover.Panel>
          </Transition>
        </Popover>

        <div className="flex items-center gap-2">
          <MessagesMenu unreadCount={user.inboxCount} />
          <NotificationDropdown>
            <button
              aria-label="اعلان‌ها"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 shadow-lg shadow-blue-500/5 transition-all hover:scale-105 hover:shadow-xl hover:shadow-blue-500/10 dark:border-[#1e1e1e]/50 dark:bg-[#0f0f0f]/98 dark:text-gray-400"
            >
              <Bell size={18} />
              {user.notificationsCount > 0 && (
                <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-[#f59e0b] ring-2 ring-white dark:ring-[#0f0f0f]" />
              )}
            </button>
          </NotificationDropdown>
        </div>
      </div>
    </div>
  );
}
