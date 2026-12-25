import { NextRequest, NextResponse } from "next/server";
import {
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
    username: user?.username ? String(user.username) : null,
    mobile: String(user?.mobile || ""),
    email: user?.email ? String(user.email) : null,
    jobTitle: user?.jobTitle ? String(user.jobTitle) : null,
    teamId:
      user?.teamId === null || user?.teamId === undefined
        ? null
        : Number(user.teamId),
    teamName: user?.team?.name ? String(user.team.name) : null,
    teamActive:
      user?.team?.active === undefined ? null : Boolean(user.team.active),
    isTeamManager:
      Boolean(user?.team?.managerId) &&
      String(user.team.managerId) === String(user?.id || ""),
    allowedMenus: Array.isArray(user?.allowedMenus)
      ? user.allowedMenus.map(String)
      : null,
    status: String(user?.status || "active"),
    walletBalance: Number(user?.walletBalance || 0),
    smsBalance: Number(user?.smsBalance || 0),
    aiCreditBalance: Number(user?.aiCreditBalance || 0),
    plan: user?.plan
      ? {
          id: Number(user.plan.id),
          name: String(user.plan.name || ""),
          slug: String(user.plan.slug || ""),
        }
      : null,
    lastLoginAt: user?.lastLoginAt || null,
    createdAt: user?.createdAt || null,
  };
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdminSession(req, "employees.manage");
  if (denied) return denied;
  try {
    const { id } = await context.params;
    const response = await fetch(
      adminBackendUrl(`/users/${encodeURIComponent(id)}`),
      {
        headers: adminBackendHeaders({ Accept: "application/json" }),
        cache: "no-store",
      },
    );
    const data = await response.json();
    return NextResponse.json(
      response.ok ? { success: true, data: safeUser(data) } : data,
      { status: response.status },
    );
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdminSession(req, "employees.manage");
  if (denied) return denied;

  try {
    const { id } = await context.params;
    const body = await req.json();
    const payload: Record<string, unknown> = {};

    if (["active", "inactive", "banned"].includes(body?.status)) {
      payload.status = body.status;
    }
    if (Number.isInteger(Number(body?.planId)) && Number(body.planId) > 0) {
      payload.planId = Number(body.planId);
    }
    for (const field of [
      "firstName",
      "familyName",
      "email",
      "jobTitle",
      "username",
      "mobile",
    ] as const) {
      if (typeof body?.[field] === "string")
        payload[field] = body[field].trim() || null;
    }
    if (typeof body?.password === "string" && body.password)
      payload.password = body.password;
    if (Array.isArray(body?.allowedMenus))
      payload.allowedMenus = body.allowedMenus.map(String);

    if (Object.prototype.hasOwnProperty.call(body || {}, "teamId")) {
      if (body.teamId === null || body.teamId === "") {
        payload.teamId = null;
      } else if (
        Number.isInteger(Number(body.teamId)) &&
        Number(body.teamId) > 0
      ) {
        payload.teamId = Number(body.teamId);
      }
    }

    const response = await fetch(
      adminBackendUrl(`/users/${encodeURIComponent(id)}`),
      {
        method: "PATCH",
        headers: adminBackendHeaders({
          Accept: "application/json",
          "Content-Type": "application/json",
        }),
        body: JSON.stringify(payload),
        cache: "no-store",
      },
    );
    const data = await response.json();
    return NextResponse.json(
      response.ok
        ? {
            success: true,
            data: safeUser(data),
            message: "اطلاعات کاربر ذخیره شد",
          }
        : data,
      { status: response.status },
    );
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdminSession(req, "employees.manage");
  if (denied) return denied;

  try {
    const { id } = await context.params;
    const response = await fetch(
      adminBackendUrl(`/users/${encodeURIComponent(id)}`),
      {
        method: "DELETE",
        headers: adminBackendHeaders({ Accept: "application/json" }),
        cache: "no-store",
      },
    );
    if (!response.ok) {
      const data = await response
        .json()
        .catch(() => ({ message: "حذف کاربر انجام نشد" }));
      return NextResponse.json(data, { status: response.status });
    }
    return NextResponse.json({
      success: true,
      data: null,
      message: "کاربر حذف شد",
    });
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
