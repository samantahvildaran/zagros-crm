import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

async function forward(response: Response) {
  const data = await response.json().catch(() => ({
    message: "پاسخ نامعتبر از بک‌اند",
  }));

  return NextResponse.json(data, { status: response.status });
}

export async function GET(req: NextRequest) {
  const denied = await requireAdminSession(req, "sales.reservations");
  if (denied) return denied;

  const id = req.nextUrl.searchParams.get("id")?.trim();

  if (id) {
    try {
      return forward(
        await fetch(
          adminBackendUrl(
            `/admin/catalog/admin-reservations/${encodeURIComponent(id)}`,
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

  const params = new URLSearchParams({
    page: req.nextUrl.searchParams.get("page") || "1",
    limit: "20",
  });

  for (const key of ["q", "status"]) {
    const value = req.nextUrl.searchParams.get(key)?.trim();
    if (value) params.set(key, value);
  }

  try {
    return forward(
      await fetch(
        adminBackendUrl(
          `/admin/catalog/admin-reservations?${params.toString()}`,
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

export async function PATCH(req: NextRequest) {
  const denied = await requireAdminSession(req, "sales.reservations");
  if (denied) return denied;

  const id = req.nextUrl.searchParams.get("id");
  const action = req.nextUrl.searchParams.get("action");

  if (!id || !["approve", "reject"].includes(action || "")) {
    return NextResponse.json(
      { message: "درخواست نامعتبر است" },
      { status: 400 },
    );
  }

  try {
    const body = action === "reject" ? await req.json() : {};

    return forward(
      await fetch(
        adminBackendUrl(
          `/admin/catalog/admin-reservations/${encodeURIComponent(
            id,
          )}/${action}`,
        ),
        {
          method: "PATCH",
          headers: adminBackendHeaders({
            "Content-Type": "application/json",
          }),
          body: JSON.stringify(body),
          cache: "no-store",
        },
      ),
    );
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
