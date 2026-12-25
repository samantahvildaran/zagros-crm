import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

function safeUser(user: any) {
  const rawTeams = Array.isArray(user?.salesTeams)
    ? user.salesTeams
    : user?.team
      ? [user.team]
      : [];

  const teamMap = new Map<
    number,
    {
      id: number;
      name: string;
      active: boolean;
      managerId: string | null;
    }
  >();

  for (const rawTeam of rawTeams) {
    const id = Number(rawTeam?.id);
    if (!Number.isFinite(id)) continue;

    teamMap.set(id, {
      id,
      name: String(rawTeam?.name || ""),
      active: Boolean(rawTeam?.active),
      managerId: rawTeam?.managerId ? String(rawTeam.managerId) : null,
    });
  }

  const teams = Array.from(teamMap.values());

  const primaryTeam =
    teams.find((team) => Number(team.id) === Number(user?.teamId)) || teams[0];

  const managedTeams = teams.filter(
    (team) => String(team.managerId || "") === String(user?.id || ""),
  );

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
        ? (primaryTeam?.id ?? null)
        : Number(user.teamId),
    teamName: user?.team?.name
      ? String(user.team.name)
      : primaryTeam?.name || null,
    teamActive:
      user?.team?.active === undefined
        ? (primaryTeam?.active ?? null)
        : Boolean(user.team.active),
    teams,
    teamIds: teams.map((team) => team.id),
    teamNames: teams.map((team) => team.name),
    managedTeamIds: managedTeams.map((team) => team.id),
    managedTeamNames: managedTeams.map((team) => team.name),
    isTeamManager: managedTeams.length > 0,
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

export async function GET(req: NextRequest) {
  const include = req.nextUrl.searchParams.get("include");

  const denied = await requireAdminSession(
    req,
    include === "plans" ? "employees.create" : "employees.manage",
  );
  if (denied) return denied;

  try {
    if (include === "plans") {
      const response = await fetch(adminBackendUrl("/admin/plans"), {
        headers: adminBackendHeaders({
          Accept: "application/json",
        }),
        cache: "no-store",
      });

      const data = await response.json();

      return NextResponse.json(data, {
        status: response.status,
      });
    }

    const response = await fetch(adminBackendUrl("/users"), {
      headers: adminBackendHeaders({
        Accept: "application/json",
      }),
      cache: "no-store",
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(data, {
        status: response.status,
      });
    }

    const systemUsername = String(process.env.ADMIN_USERNAME || "admin").trim();

    const rows = (Array.isArray(data) ? data : [])
      .filter(
        (user: any) => String(user?.username || "").trim() !== systemUsername,
      )
      .map(safeUser);

    return NextResponse.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}

export async function POST(req: NextRequest) {
  const denied = await requireAdminSession(req, "employees.create");
  if (denied) return denied;

  try {
    const body = await req.json();

    const response = await fetch(adminBackendUrl("/users"), {
      method: "POST",
      headers: adminBackendHeaders({
        Accept: "application/json",
        "Content-Type": "application/json",
      }),
      body: JSON.stringify({
        firstName: String(body?.firstName || "").trim(),
        familyName: String(body?.familyName || "").trim(),
        username: String(body?.username || "").trim() || undefined,
        mobile: String(body?.mobile || "").trim(),
        email: String(body?.email || "").trim() || undefined,
        password: String(body?.password || ""),
        jobTitle: String(body?.jobTitle || "").trim() || undefined,
        allowedMenus: Array.isArray(body?.allowedMenus)
          ? body.allowedMenus.map(String)
          : undefined,
        planSlug: String(body?.planSlug || "").trim(),
        billingCycle: "monthly",
      }),
      cache: "no-store",
    });

    let data = await response.json();

    if (!response.ok) {
      return NextResponse.json(data, {
        status: response.status,
      });
    }

    const requestedTeamId = Number(body?.teamId || 0);

    if (Number.isInteger(requestedTeamId) && requestedTeamId > 0) {
      const assignResponse = await fetch(
        adminBackendUrl(`/users/${encodeURIComponent(String(data.id))}`),
        {
          method: "PATCH",
          headers: adminBackendHeaders({
            Accept: "application/json",
            "Content-Type": "application/json",
          }),
          body: JSON.stringify({ teamId: requestedTeamId }),
          cache: "no-store",
        },
      );

      const assignedData = await assignResponse.json();

      if (!assignResponse.ok) {
        await fetch(
          adminBackendUrl(`/users/${encodeURIComponent(String(data.id))}`),
          {
            method: "DELETE",
            headers: adminBackendHeaders({
              Accept: "application/json",
            }),
            cache: "no-store",
          },
        ).catch(() => undefined);

        return NextResponse.json(assignedData, {
          status: assignResponse.status,
        });
      }

      data = assignedData;
    }

    return NextResponse.json({
      success: true,
      message: "کاربر با موفقیت ثبت شد",
      data: safeUser(data),
    });
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
