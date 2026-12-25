import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

async function forward(response: Response) {
  const data = await response.json().catch(() => ({
    success: false,
    message: "پاسخ بکند معتبر نیست",
  }));

  return NextResponse.json(data, {
    status: response.status,
  });
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdminSession(req, "customers.list");
  if (denied) return denied;

  const { id } = await params;

  try {
    const response = await fetch(
      adminBackendUrl(`/admin/customers/${encodeURIComponent(id)}`),
      {
        headers: adminBackendHeaders({
          Accept: "application/json",
        }),
        cache: "no-store",
      },
    );

    return forward(response);
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}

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
      adminBackendUrl(`/admin/customers/${encodeURIComponent(id)}`),
      {
        method: "PATCH",
        headers: adminBackendHeaders({
          Accept: "application/json",
          "Content-Type": "application/json",
        }),
        body: JSON.stringify(body),
        cache: "no-store",
      },
    );

    return forward(response);
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
