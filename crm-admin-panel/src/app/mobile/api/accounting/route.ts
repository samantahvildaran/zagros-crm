import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendAssetUrl,
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

function safeUser(user: any) {
  return {
    id: String(user?.id || ""),
    firstName: String(user?.firstName || ""),
    familyName: String(user?.familyName || ""),
    fullName:
      `${user?.firstName || ""} ${user?.familyName || ""}`
        .replace(/\s+/g, " ")
        .trim() || String(user?.username || user?.mobile || "بدون نام"),
    mobile: String(user?.mobile || ""),
    walletBalance: Number(user?.walletBalance || 0),
    avatar: adminBackendAssetUrl(user?.avatar),
  };
}

export async function GET(req: NextRequest) {
  const denied = await requireAdminSession(req, "finance.reports");
  if (denied) return denied;

  try {
    const backend = await fetch(adminBackendUrl("/users"), {
      headers: adminBackendHeaders({ Accept: "application/json" }),
      cache: "no-store",
    });
    const data = await backend.json();
    if (!backend.ok) return NextResponse.json(data, { status: backend.status });

    const users = (Array.isArray(data) ? data : []).map(safeUser);
    const totalWalletBalance = users.reduce(
      (sum: number, user: ReturnType<typeof safeUser>) =>
        sum + Number(user.walletBalance || 0),
      0,
    );

    return NextResponse.json(
      { users, totalWalletBalance },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}

export async function POST(req: NextRequest) {
  const denied = await requireAdminSession(req, "finance.reports");
  if (denied) return denied;

  try {
    const body = await req.json();
    const action = body?.action === "withdraw" ? "withdraw" : "charge";
    const backend = await fetch(adminBackendUrl(`/wallet/admin/${action}`), {
      method: "POST",
      headers: adminBackendHeaders({
        Accept: "application/json",
        "Content-Type": "application/json",
      }),
      body: JSON.stringify({
        userId: body?.userId,
        amount: Number(body?.amount),
        description: String(body?.description || "").trim() || undefined,
        bank: String(body?.bank || "").trim() || undefined,
      }),
      cache: "no-store",
    });

    return NextResponse.json(await backend.json(), { status: backend.status });
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
