import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

export async function GET(req: NextRequest) {
  const denied = await requireAdminSession(req, "packages");
  if (denied) return denied;
  try {
    const res = await fetch(adminBackendUrl("/admin/plans"), {
      headers: adminBackendHeaders(),
      cache: "no-store",
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(data, { status: res.status });
    }

    return NextResponse.json(data);
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}

export async function POST(req: NextRequest) {
  const denied = await requireAdminSession(req, "packages");
  if (denied) return denied;
  const body = await req.json();

  try {
    const res = await fetch(adminBackendUrl("/admin/plans"), {
      method: "POST",
      headers: adminBackendHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(data, { status: res.status });
    }

    return NextResponse.json(data);
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
