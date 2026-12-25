import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

export async function POST(req: NextRequest) {
  const denied = await requireAdminSession(req, "finance.reports");
  if (denied) return denied;

  try {
    const body = await req.json();
    const backend = await fetch(adminBackendUrl("/notes/admin/comment"), {
      method: "POST",
      headers: adminBackendHeaders({
        Accept: "application/json",
        "Content-Type": "application/json",
      }),
      body: JSON.stringify({
        recipientUserId: body?.recipientUserId,
        body: body?.body,
        title: body?.title || "یادداشت مدیر",
      }),
      cache: "no-store",
    });
    return NextResponse.json(await backend.json(), { status: backend.status });
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
