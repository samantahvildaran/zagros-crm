import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

export async function POST(req: NextRequest) {
  const denied = await requireAdminSession(req, "settings.manage");
  if (denied) return denied;

  try {
    const response = await fetch(
      adminBackendUrl("/voip/admin/connection/test"),
      {
        method: "POST",
        headers: adminBackendHeaders({
          Accept: "application/json",
        }),
      },
    );

    const body = await response.text();

    return new NextResponse(body || null, {
      status: response.status,
      headers: {
        "Content-Type":
          response.headers.get("content-type") ||
          "application/json; charset=utf-8",
      },
    });
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
