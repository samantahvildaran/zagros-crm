import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdminSession(req, "finance");
  if (denied) return denied;
  const { id } = await params;
  const body = await req.json();

  try {
    const res = await fetch(adminBackendUrl(`/admin/bank-cards/${id}`), {
      method: "PATCH",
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
