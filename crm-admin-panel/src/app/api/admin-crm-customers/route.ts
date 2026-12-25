import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

export async function GET(req: NextRequest) {
  const denied = await requireAdminSession(req, "customers.credits");
  if (denied) return denied;

  const token = req.cookies.get("auth_token")?.value;
  if (!token) {
    return NextResponse.json(
      { message: "احراز هویت لازم است" },
      { status: 401 },
    );
  }

  try {
    const search = req.nextUrl.searchParams.toString();
    const path = `/admin/crm-customers${search ? `?${search}` : ""}`;

    const res = await fetch(adminBackendUrl(path), {
      headers: adminBackendHeaders({
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      }),
      cache: "no-store",
    });

    const data = await res.json().catch(() => ({
      success: false,
      message: "پاسخ بکند معتبر نیست",
    }));

    if (!res.ok) {
      return NextResponse.json(data, { status: res.status });
    }

    return NextResponse.json(data);
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
