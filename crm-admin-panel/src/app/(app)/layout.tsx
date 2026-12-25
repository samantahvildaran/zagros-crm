"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import AppShell from "../shell";
import {
  firstAllowedAdminPath,
  hasAdminPermission,
  requiredPermissionForAdminPath,
} from "@/lib/menu-permissions";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const [authorized, setAuthorized] = useState(false);
  const [permissionMenus, setPermissionMenus] = useState<string[]>([]);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const checkSession = async () => {
      const token = localStorage.getItem("auth_token");

      if (!token) {
        document.cookie = "auth_token=; path=/; max-age=0";
        router.replace("/auth/login");
        if (!cancelled) setChecking(false);
        return;
      }

      try {
        const apiUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

        const response = await fetch(`${apiUrl}/admin/auth/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("invalid admin session");
        }

        const result = await response.json();

        if (
          result?.success !== true ||
          !Array.isArray(result?.data?.permissionMenus)
        ) {
          throw new Error("invalid admin profile");
        }

        if (!cancelled) {
          setPermissionMenus(result.data.permissionMenus);
          setAuthorized(true);
        }
      } catch {
        localStorage.removeItem("auth_token");
        document.cookie = "auth_token=; path=/; max-age=0";
        router.replace("/auth/login");
      } finally {
        if (!cancelled) setChecking(false);
      }
    };

    void checkSession();

    return () => {
      cancelled = true;
    };
  }, [router]);

  const requiredPermission = useMemo(
    () => requiredPermissionForAdminPath(pathname),
    [pathname],
  );

  const routeAllowed =
    !requiredPermission ||
    hasAdminPermission(permissionMenus, requiredPermission);

  useEffect(() => {
    if (checking || !authorized || routeAllowed) return;

    router.replace(firstAllowedAdminPath(permissionMenus));
  }, [authorized, checking, permissionMenus, routeAllowed, router]);

  if (checking || !authorized || !routeAllowed) {
    return (
      <div className="flex h-dvh items-center justify-center bg-white dark:bg-[#0a0a0a]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#3b82f6] border-t-transparent" />
      </div>
    );
  }

  return <AppShell>{children}</AppShell>;
}
