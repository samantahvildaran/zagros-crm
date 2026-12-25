import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdminSession(req, "customers.credits");
  if (denied) return denied;

  const token = req.cookies.get("auth_token")?.value;
  if (!token) {
    return NextResponse.json(
      { message: "احراز هویت لازم است" },
      { status: 401 },
    );
  }

  const { id } = await params;

  try {
    const body = await req.json();

    const res = await fetch(
      adminBackendUrl(
        `/admin/crm-customers/${encodeURIComponent(id)}/credit-limit`,
      ),
      {
        method: "PATCH",
        headers: adminBackendHeaders({
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        }),
        body: JSON.stringify({
          creditLimit: body?.creditLimit,
        }),
        cache: "no-store",
      },
    );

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
