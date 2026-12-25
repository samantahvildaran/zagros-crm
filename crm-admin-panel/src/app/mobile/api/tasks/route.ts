import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendAssetUrl,
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
  resolveMobileLinkedSalesUser,
} from "@/lib/admin-backend";

async function linkedOrError(req: NextRequest) {
  const linked = await resolveMobileLinkedSalesUser(req);

  if (!linked) {
    return {
      linked: null,
      response: NextResponse.json(
        {
          linked: false,
          message:
            "حساب ادمین فعلی به کاربر فروش متناظر متصل نشد. نام کاربری، موبایل یا ایمیل دو حساب را یکسان کنید.",
        },
        { status: 409 },
      ),
    };
  }

  return { linked, response: null };
}

function applyScope(params: URLSearchParams, linkedId: string) {
  const scope = params.get("scope");
  params.delete("scope");

  if (scope === "assigned-to-me") {
    params.set("assigneeId", linkedId);
  } else if (scope === "created-by-me") {
    params.set("creatorId", linkedId);
  } else {
    params.set("relatedUserId", linkedId);
  }
}

function personWithAsset(user: any) {
  if (!user || typeof user !== "object") return user;

  return {
    ...user,
    avatar: adminBackendAssetUrl(user.avatar),
  };
}

function taskWithAssets(task: any) {
  if (!task || typeof task !== "object") return task;

  return {
    ...task,
    assignedUser: personWithAsset(task.assignedUser),
    createdByUser: personWithAsset(task.createdByUser),
    completedByUser: personWithAsset(task.completedByUser),
    attachments: Array.isArray(task.attachments)
      ? task.attachments.map((item: any) => ({
          ...item,
          url: adminBackendAssetUrl(item?.path),
        }))
      : [],
  };
}

export async function GET(req: NextRequest) {
  const denied = await requireAdminSession(req, "activities.calendar");
  if (denied) return denied;

  try {
    if (req.nextUrl.searchParams.get("options") === "1") {
      const linked = await resolveMobileLinkedSalesUser(req);
      const backend = await fetch(adminBackendUrl("/admin/tasks/options"), {
        headers: adminBackendHeaders({ Accept: "application/json" }),
        cache: "no-store",
      });
      const data = await backend.json();
      const users = Array.isArray(data?.users)
        ? data.users.map(personWithAsset)
        : [];

      return NextResponse.json(
        {
          ...data,
          users,
          linked: Boolean(linked),
          currentUserId: linked?.id || null,
        },
        { status: backend.status, headers: { "Cache-Control": "no-store" } },
      );
    }

    const { linked, response } = await linkedOrError(req);
    if (response || !linked) return response!;

    const params = new URLSearchParams(req.nextUrl.searchParams);
    params.delete("options");

    const wantsSummary = params.get("summary") === "1";
    params.delete("summary");
    applyScope(params, linked.id);

    const endpoint = wantsSummary ? "/admin/tasks/summary" : "/admin/tasks";
    const backend = await fetch(
      adminBackendUrl(`${endpoint}?${params.toString()}`),
      {
        headers: adminBackendHeaders({ Accept: "application/json" }),
        cache: "no-store",
      },
    );

    const data = await backend.json();

    if (wantsSummary) {
      const people = Array.isArray(data?.people)
        ? data.people.map((person: any) => ({
            ...person,
            avatar: adminBackendAssetUrl(person?.avatar),
          }))
        : [];

      return NextResponse.json(
        { ...data, people, linked: true, currentUserId: linked.id },
        { status: backend.status, headers: { "Cache-Control": "no-store" } },
      );
    }

    const items = Array.isArray(data?.items)
      ? data.items.map(taskWithAssets)
      : [];

    return NextResponse.json(
      { ...data, items, linked: true, currentUserId: linked.id },
      { status: backend.status, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}

export async function POST(req: NextRequest) {
  const denied = await requireAdminSession(req, "activities.calendar");
  if (denied) return denied;

  try {
    const { linked, response } = await linkedOrError(req);
    if (response || !linked) return response!;

    const action = req.nextUrl.searchParams.get("action");
    const id = req.nextUrl.searchParams.get("id");

    if (action === "complete") {
      if (!id) {
        return NextResponse.json(
          { message: "شناسه تسک الزامی است" },
          { status: 400 },
        );
      }

      const body = await req.json();
      const backend = await fetch(
        adminBackendUrl(`/admin/tasks/${encodeURIComponent(id)}/complete`),
        {
          method: "POST",
          headers: adminBackendHeaders({
            Accept: "application/json",
            "Content-Type": "application/json",
          }),
          body: JSON.stringify({
            status: body?.status,
            note: body?.note,
            actorUserId: linked.id,
          }),
          cache: "no-store",
        },
      );

      const data = await backend.json();
      return NextResponse.json(taskWithAssets(data), { status: backend.status });
    }

    const body = await req.json();
    const backend = await fetch(adminBackendUrl("/admin/tasks"), {
      method: "POST",
      headers: adminBackendHeaders({
        Accept: "application/json",
        "Content-Type": "application/json",
      }),
      body: JSON.stringify({
        ...body,
        createdByUserId: linked.id,
      }),
      cache: "no-store",
    });

    const data = await backend.json();
    return NextResponse.json(taskWithAssets(data), { status: backend.status });
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
