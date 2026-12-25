import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

async function guard(req: NextRequest) {
  return requireAdminSession(req, "sales.targets");
}

async function forward(response: Response) {
  const data = await response.json().catch(() => ({
    message: "پاسخ نامعتبر از بک‌اند",
  }));

  return NextResponse.json(data, { status: response.status });
}

export async function GET(req: NextRequest) {
  const denied = await guard(req);
  if (denied) return denied;

  const params = new URLSearchParams();

  for (const key of ["q", "page", "limit"]) {
    const value = req.nextUrl.searchParams.get(key)?.trim();
    if (value) params.set(key, value);
  }

  if (!params.has("page")) params.set("page", "1");
  if (!params.has("limit")) params.set("limit", "20");

  const response = await fetch(
    adminBackendUrl(`/admin/sales-targets?${params.toString()}`),
    {
      headers: adminBackendHeaders(),
      cache: "no-store",
    },
  );

  return forward(response);
}

export async function POST(req: NextRequest) {
  const denied = await guard(req);
  if (denied) return denied;

  const response = await fetch(adminBackendUrl("/admin/sales-targets"), {
    method: "POST",
    headers: adminBackendHeaders({
      "Content-Type": "application/json",
    }),
    body: JSON.stringify(await req.json()),
  });

  return forward(response);
}

export async function PATCH(req: NextRequest) {
  const denied = await guard(req);
  if (denied) return denied;

  const id = req.nextUrl.searchParams.get("id");

  if (!id) {
    return NextResponse.json(
      { message: "شناسه تارگت الزامی است" },
      { status: 400 },
    );
  }

  const response = await fetch(
    adminBackendUrl(`/admin/sales-targets/${encodeURIComponent(id)}`),
    {
      method: "PATCH",
      headers: adminBackendHeaders({
        "Content-Type": "application/json",
      }),
      body: JSON.stringify(await req.json()),
    },
  );

  return forward(response);
}

export async function DELETE(req: NextRequest) {
  const denied = await guard(req);
  if (denied) return denied;

  const id = req.nextUrl.searchParams.get("id");

  if (!id) {
    return NextResponse.json(
      { message: "شناسه تارگت الزامی است" },
      { status: 400 },
    );
  }

  const response = await fetch(
    adminBackendUrl(`/admin/sales-targets/${encodeURIComponent(id)}`),
    {
      method: "DELETE",
      headers: adminBackendHeaders(),
    },
  );

  return forward(response);
}
