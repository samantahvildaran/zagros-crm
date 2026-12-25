import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

async function forward(response: Response) {
  const raw = await response.text();
  let data: unknown;

  try {
    data = raw ? JSON.parse(raw) : {};
  } catch {
    data = {
      message:
        response.status === 404
          ? "مسیر بارگیری در بک‌اند پیدا نشد؛ Backend جدید و Migration را بررسی کنید"
          : "بک‌اند بارگیری پاسخ غیر JSON برگرداند",
      backendStatus: response.status,
    };
  }

  return NextResponse.json(data, { status: response.status });
}

export async function GET(req: NextRequest) {
  const denied = await requireAdminSession(req, "operations.shipments");
  if (denied) return denied;

  const params = new URLSearchParams();

  for (const key of ["q", "ownerId", "status", "dateFrom", "dateTo", "page"]) {
    const value = req.nextUrl.searchParams.get(key)?.trim();
    if (value) params.set(key, value);
  }

  try {
    return forward(
      await fetch(
        adminBackendUrl(
          `/admin/shipments${params.toString() ? `?${params.toString()}` : ""}`,
        ),
        {
          headers: adminBackendHeaders(),
          cache: "no-store",
        },
      ),
    );
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}

export async function POST(req: NextRequest) {
  const denied = await requireAdminSession(req, "operations.shipments");
  if (denied) return denied;

  try {
    return forward(
      await fetch(adminBackendUrl("/admin/shipments"), {
        method: "POST",
        headers: adminBackendHeaders({
          "Content-Type": "application/json",
        }),
        body: JSON.stringify(await req.json()),
        cache: "no-store",
      }),
    );
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
