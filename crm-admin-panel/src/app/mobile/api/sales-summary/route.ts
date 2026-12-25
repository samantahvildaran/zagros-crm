import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendAssetUrl,
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

export async function GET(req: NextRequest) {
  const denied = await requireAdminSession(req, "sales.quotes");
  if (denied) return denied;

  try {
    const response = await fetch(
      adminBackendUrl("/admin/shipments/mobile-sales-summary"),
      {
        headers: adminBackendHeaders(),
        cache: "no-store",
      },
    );
    const data = await response.json();

    if (data?.topEmployees && typeof data.topEmployees === "object") {
      for (const key of ["today", "week", "month"]) {
        if (data.topEmployees[key]) {
          data.topEmployees[key].avatar = adminBackendAssetUrl(
            data.topEmployees[key].avatar,
          );
        }
      }
    }

    return NextResponse.json(
      { ...data, scope: "all-sales-employees" },
      {
        status: response.status,
        headers: { "Cache-Control": "no-store" },
      },
    );
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
