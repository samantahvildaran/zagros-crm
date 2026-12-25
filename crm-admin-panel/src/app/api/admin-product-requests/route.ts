import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

export async function GET(req: NextRequest) {
  const denied = await requireAdminSession(req, "sales.product-requests");
  if (denied) return denied;
  try {
    const r = await fetch(adminBackendUrl("/admin/product-requests"), {
      headers: adminBackendHeaders(),
      cache: "no-store",
    });
    return NextResponse.json(await r.json(), { status: r.status });
  } catch (e) {
    return adminBackendErrorResponse(e);
  }
}

export async function PATCH(req: NextRequest) {
  const denied = await requireAdminSession(req, "sales.product-requests");
  if (denied) return denied;
  const id = req.nextUrl.searchParams.get("id");
  const action = req.nextUrl.searchParams.get("action");
  const suffix = action === "reject" ? "reject" : "approve";
  try {
    const r = await fetch(
      adminBackendUrl(`/admin/product-requests/${id}/${suffix}`),
      { method: "PATCH", headers: adminBackendHeaders() },
    );
    return NextResponse.json(await r.json(), { status: r.status });
  } catch (e) {
    return adminBackendErrorResponse(e);
  }
}
