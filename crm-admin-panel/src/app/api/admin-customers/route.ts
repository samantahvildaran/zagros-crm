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

export async function GET(req: NextRequest) {
  const denied = await requireAdminSession(req, "customers.list");
  if (denied) return denied;

  try {
    const search = req.nextUrl.searchParams.toString();

    const response = await fetch(
      adminBackendUrl(`/admin/customers${search ? `?${search}` : ""}`),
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

export async function POST(req: NextRequest) {
  const denied = await requireAdminSession(req, "customers.create");
  if (denied) return denied;

  try {
    const body = await req.json();

    const response = await fetch(adminBackendUrl("/admin/customers"), {
      method: "POST",
      headers: adminBackendHeaders({
        Accept: "application/json",
        "Content-Type": "application/json",
      }),
      body: JSON.stringify(body),
      cache: "no-store",
    });

    return forward(response);
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
