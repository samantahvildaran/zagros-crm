import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

async function relay(response: Response) {
  const body = await response.text();

  return new NextResponse(body || null, {
    status: response.status,
    headers: {
      "Content-Type":
        response.headers.get("content-type") ||
        "application/json; charset=utf-8",
    },
  });
}

export async function POST(req: NextRequest) {
  const denied = await requireAdminSession(req, "settings.manage");
  if (denied) return denied;

  try {
    const response = await fetch(adminBackendUrl("/sms/admin/settings/test"), {
      method: "POST",
      headers: adminBackendHeaders({
        Accept: "application/json",
      }),
    });

    return relay(response);
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
