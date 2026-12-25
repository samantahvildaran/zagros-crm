import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

/* Next 15/16: params همیشه Promise است */
type Ctx = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, ctx: Ctx) {
  const denied = await requireAdminSession(req, "sales.product-requests");
  if (denied) return denied;
  const { id } = await ctx.params;
  try {
    const r = await fetch(adminBackendUrl(`/admin/product-requests/${id}`), {
      headers: adminBackendHeaders(),
      cache: "no-store",
    });
    return NextResponse.json(await r.json(), { status: r.status });
  } catch (e) {
    return adminBackendErrorResponse(e);
  }
}

export async function POST(req: NextRequest, ctx: Ctx) {
  const denied = await requireAdminSession(req, "sales.product-requests");
  if (denied) return denied;
  const { id } = await ctx.params;
  try {
    const r = await fetch(
      adminBackendUrl(`/admin/product-requests/${id}/proforma`),
      { method: "POST", headers: adminBackendHeaders() },
    );
    return NextResponse.json(await r.json(), { status: r.status });
  } catch (e) {
    return adminBackendErrorResponse(e);
  }
}
