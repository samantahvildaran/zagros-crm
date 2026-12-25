// hooks/useUser.ts - برمیگرده به API
"use client";

import { useState, useEffect } from "react";

export function useUser() {
  const [permissionMenus, setPermissionMenus] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (!token) {
      setLoading(false);
      return;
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
        if (data.success && data.data?.permissionMenus) {
          setPermissionMenus(data.data.permissionMenus);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return { permissionMenus, loading };
}
