import { NextRequest, NextResponse } from "next/server";
import { adminBackendHeaders, adminBackendStaticUrl, requireAdminSession } from "@/lib/admin-backend";

export async function GET(req: NextRequest) {
  const denied = await requireAdminSession(req, "products");
  if (denied) return denied;

  const path = req.nextUrl.searchParams.get("path") || "";
  if (!/^\/uploads\/(?:catalog-logos|catalog-products)\/[a-zA-Z0-9._-]+$/.test(path)) {
    return NextResponse.json({ message: "مسیر تصویر نامعتبر است" }, { status: 400 });
  }

  const response = await fetch(adminBackendStaticUrl(path), { headers: adminBackendHeaders(), cache: "no-store" });
  if (!response.ok) return new NextResponse(null, { status: response.status });

  return new NextResponse(await response.arrayBuffer(), {
    headers: {
      "Content-Type": response.headers.get("content-type") || "application/octet-stream",
      "Cache-Control": "private, max-age=3600",
    },
  });
}
