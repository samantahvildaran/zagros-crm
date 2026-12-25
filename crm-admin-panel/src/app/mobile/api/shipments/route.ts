import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

export async function GET(req: NextRequest) {
  const denied = await requireAdminSession(req, "operations.shipments");
  if (denied) return denied;

  const params = new URLSearchParams(req.nextUrl.searchParams);

  try {
    const response = await fetch(
      adminBackendUrl(`/admin/shipments${params.toString() ? `?${params}` : ""}`),
      {
        headers: adminBackendHeaders({ Accept: "application/json" }),
        cache: "no-store",
      },
    );
    const data = await response.json();
    return NextResponse.json(data, {
      status: response.status,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
