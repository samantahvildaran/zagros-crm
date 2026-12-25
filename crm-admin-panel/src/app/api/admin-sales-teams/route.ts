import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

async function requireTeamRead(req: NextRequest) {
  const permissions = [
    "employees.teams",
    "employees.manage",
    "employees.create",
    "sales.targets",
  ] as const;

  let lastDenied: NextResponse | null = null;

  for (const permission of permissions) {
    const denied = await requireAdminSession(req, permission);

    if (!denied) return null;

    if (denied.status === 401) return denied;

    lastDenied = denied;
  }

  return lastDenied;
}

async function forward(response: Response) {
  const data = await response.json().catch(() => ({
    message: "پاسخ نامعتبر از بک‌اند",
  }));

  return NextResponse.json(data, { status: response.status });
}

export async function GET(req: NextRequest) {
  const denied = await requireTeamRead(req);
  if (denied) return denied;

  try {
    const response = await fetch(adminBackendUrl("/sales-teams"), {
      headers: adminBackendHeaders({ Accept: "application/json" }),
      cache: "no-store",
    });

    return forward(response);
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}

export async function POST(req: NextRequest) {
  const denied = await requireAdminSession(req, "employees.teams");
  if (denied) return denied;

  try {
    const response = await fetch(adminBackendUrl("/sales-teams"), {
      method: "POST",
      headers: adminBackendHeaders({
        Accept: "application/json",
        "Content-Type": "application/json",
      }),
      body: JSON.stringify(await req.json()),
      cache: "no-store",
    });

    return forward(response);
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}

export async function PATCH(req: NextRequest) {
  const denied = await requireAdminSession(req, "employees.teams");
  if (denied) return denied;

  const id = req.nextUrl.searchParams.get("id");
  const action = req.nextUrl.searchParams.get("action");

  if (!id) {
    return NextResponse.json(
      { message: "شناسه تیم الزامی است" },
      { status: 400 },
    );
  }

  try {
    const path =
      action === "manager-status"
        ? `/sales-teams/${encodeURIComponent(id)}/manager-status`
        : `/sales-teams/${encodeURIComponent(id)}`;

    const response = await fetch(adminBackendUrl(path), {
      method: "PATCH",
      headers: adminBackendHeaders({
        Accept: "application/json",
        "Content-Type": "application/json",
      }),
      body: JSON.stringify(await req.json()),
      cache: "no-store",
    });

    return forward(response);
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}

export async function DELETE(req: NextRequest) {
  const denied = await requireAdminSession(req, "employees.teams");
  if (denied) return denied;

  const id = req.nextUrl.searchParams.get("id");

  if (!id) {
    return NextResponse.json(
      { message: "شناسه تیم الزامی است" },
      { status: 400 },
    );
  }

  try {
    const response = await fetch(
      adminBackendUrl(`/sales-teams/${encodeURIComponent(id)}`),
      {
        method: "DELETE",
        headers: adminBackendHeaders({ Accept: "application/json" }),
        cache: "no-store",
      },
    );

    return forward(response);
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
