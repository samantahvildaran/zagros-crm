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
  const denied = await requireAdminSession(req, "customers.list");
  if (denied) return denied;

  const { id } = await params;

  try {
    const body = await req.json();

    const response = await fetch(
      adminBackendUrl(`/admin/customers/${encodeURIComponent(id)}/assignment`),
      {
        method: "PATCH",
        headers: adminBackendHeaders({
          Accept: "application/json",
          "Content-Type": "application/json",
        }),
        body: JSON.stringify({
          userId: body?.userId ?? null,
        }),
        cache: "no-store",
      },
    );

    const data = await response.json().catch(() => ({
      success: false,
      message: "پاسخ بکند معتبر نیست",
    }));

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
