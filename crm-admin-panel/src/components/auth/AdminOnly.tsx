// components/auth/AdminOnly.tsx
"use client";

import { useUser } from "@/hooks/useUser";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AdminOnly({ children }: { children: React.ReactNode }) {
  const { permissionMenus, loading } = useUser();
  const router = useRouter();

  const isAdmin = permissionMenus.length === 8;

  useEffect(() => {
    if (!loading && !isAdmin) {
      router.push("/");
    }
  }, [isAdmin, loading, router]);

  if (loading) {
    return null;
  }

  if (!isAdmin) {
    return null;
  }

  return <>{children}</>;
}
