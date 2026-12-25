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

export async function GET(req: NextRequest) {
  const denied = await requireAdminSession(req, "settings.manage");
  if (denied) return denied;

  try {
    const response = await fetch(adminBackendUrl("/voip/admin/connection"), {
      headers: adminBackendHeaders({
        Accept: "application/json",
      }),
      cache: "no-store",
    });

    return relay(response);
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}

export async function PUT(req: NextRequest) {
  const denied = await requireAdminSession(req, "settings.manage");
  if (denied) return denied;

  try {
    const body = await req.text();

    const response = await fetch(adminBackendUrl("/voip/admin/connection"), {
      method: "PUT",
      headers: adminBackendHeaders({
        Accept: "application/json",
        "Content-Type": "application/json",
      }),
      body,
    });

    return relay(response);
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}

export async function DELETE(req: NextRequest) {
  const denied = await requireAdminSession(req, "settings.manage");
  if (denied) return denied;

  try {
    const response = await fetch(adminBackendUrl("/voip/admin/connection"), {
      method: "DELETE",
      headers: adminBackendHeaders({
        Accept: "application/json",
      }),
    });

    return relay(response);
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
