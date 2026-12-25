import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

export async function GET(req: NextRequest) {
  const denied = await requireAdminSession(req, "sales.quotes");
  if (denied) return denied;

  const id = req.nextUrl.searchParams.get("id")?.trim();

  if (id) {
    try {
      const response = await fetch(
        adminBackendUrl(
          `/admin/catalog/admin-quotes/${encodeURIComponent(id)}`,
        ),
        {
          headers: adminBackendHeaders(),
          cache: "no-store",
        },
      );

      const data = await response.json().catch(() => ({
        message: "پاسخ نامعتبر از بک‌اند",
      }));

      return NextResponse.json(data, { status: response.status });
    } catch (error) {
      return adminBackendErrorResponse(error);
    }
  }

  const params = new URLSearchParams({
    page: req.nextUrl.searchParams.get("page") || "1",
    limit: "20",
  });

  const q = req.nextUrl.searchParams.get("q")?.trim();
  const status = req.nextUrl.searchParams.get("status")?.trim();

  if (q) params.set("q", q);
  if (
    status === "draft" ||
    status === "submitted" ||
    status === "financial_approved"
  ) {
    params.set("status", status);
  }

  try {
    const response = await fetch(
      adminBackendUrl(`/admin/catalog/admin-quotes?${params.toString()}`),
      {
        headers: adminBackendHeaders(),
        cache: "no-store",
      },
    );

    const data = await response.json().catch(() => ({
      message: "پاسخ نامعتبر از بک‌اند",
    }));

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}

export async function PATCH(req: NextRequest) {
  const denied = await requireAdminSession(req, "sales.quotes");
  if (denied) return denied;

  const id = req.nextUrl.searchParams.get("id")?.trim();
  const action = req.nextUrl.searchParams.get("action")?.trim();

  if (!id || action !== "financial-approve") {
    return NextResponse.json(
      { message: "درخواست تأیید مالی نامعتبر است" },
      { status: 400 },
    );
  }

  try {
    const response = await fetch(
      adminBackendUrl(
        `/admin/catalog/admin-quotes/${encodeURIComponent(
          id,
        )}/approve-financial`,
      ),
      {
        method: "PATCH",
        headers: adminBackendHeaders({
          "Content-Type": "application/json",
        }),
        cache: "no-store",
      },
    );

    const data = await response.json().catch(() => ({
      message: "پاسخ نامعتبر از بک‌اند",
    }));

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
