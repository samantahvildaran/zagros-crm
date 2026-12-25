import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

export async function GET(req: NextRequest) {
  const denied = await requireAdminSession(req, "dashboard");
  if (denied) return denied;

  try {
    const response = await fetch(adminBackendUrl("/users"), {
      headers: adminBackendHeaders({ Accept: "application/json" }),
      cache: "no-store",
    });

    const payload = await response.json();

    if (!response.ok) {
      return NextResponse.json(payload, { status: response.status });
    }

    const systemUsername = String(process.env.ADMIN_USERNAME || "admin").trim();
    const customers = (Array.isArray(payload) ? payload : []).filter(
      (user: any) => String(user?.username || "").trim() !== systemUsername,
    );

    const total = customers.length;
    const paid = customers.filter(
      (user: any) => String(user?.paymentStatus || "").toLowerCase() === "paid",
    ).length;
    const percent = total ? Math.round((paid / total) * 100) : 0;

    return NextResponse.json(
      { total, paid, percent },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
