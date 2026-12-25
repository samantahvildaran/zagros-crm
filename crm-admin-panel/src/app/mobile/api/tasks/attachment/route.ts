import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

export async function POST(req: NextRequest) {
  const denied = await requireAdminSession(req, "activities.calendar");
  if (denied) return denied;

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json(
      { message: "شناسه تسک الزامی است" },
      { status: 400 },
    );
  }

  try {
    const incoming = await req.formData();
    const file = incoming.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { message: "فایل معتبر ارسال نشده است" },
        { status: 400 },
      );
    }

    const body = new FormData();
    body.append("file", file, file.name);

    const backend = await fetch(
      adminBackendUrl(`/admin/tasks/${encodeURIComponent(id)}/attachment`),
      {
        method: "POST",
        headers: adminBackendHeaders({ Accept: "application/json" }),
        body,
        cache: "no-store",
      },
    );

    return NextResponse.json(await backend.json(), {
      status: backend.status,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}

export async function DELETE(req: NextRequest) {
  const denied = await requireAdminSession(req, "activities.calendar");
  if (denied) return denied;

  const id = req.nextUrl.searchParams.get("id");
  const attachmentId = req.nextUrl.searchParams.get("attachmentId");

  if (!id || !attachmentId) {
    return NextResponse.json(
      { message: "شناسه تسک و فایل الزامی است" },
      { status: 400 },
    );
  }

  try {
    const backend = await fetch(
      adminBackendUrl(
        `/admin/tasks/${encodeURIComponent(id)}/attachment/${encodeURIComponent(attachmentId)}`,
      ),
      {
        method: "DELETE",
        headers: adminBackendHeaders({ Accept: "application/json" }),
        cache: "no-store",
      },
    );

    return NextResponse.json(await backend.json(), {
      status: backend.status,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
