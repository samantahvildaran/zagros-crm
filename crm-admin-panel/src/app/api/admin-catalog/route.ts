import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

const resourceMap: Record<string, string> = {
  factories: "factories",
  brands: "brands",
  specifications: "specifications",
  products: "products",
  categories: "product-categories",
  warehouses: "warehouses",
  inventory: "inventory",
  "commission-rules": "commission-rules",
};

function resource(req: NextRequest) {
  return resourceMap[req.nextUrl.searchParams.get("resource") || ""];
}

async function guard(req: NextRequest, name: string) {
  return requireAdminSession(
    req,
    name === "commission-rules" ? "employees" : "products",
  );
}

async function forward(res: Response) {
  const data = await res.json().catch(() => ({
    message: "پاسخ نامعتبر از بک‌اند",
  }));

  return NextResponse.json(data, { status: res.status });
}

async function requestBody(req: NextRequest) {
  if (req.headers.get("content-type")?.includes("multipart/form-data")) {
    return { body: await req.formData() };
  }

  return {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(await req.json()),
  };
}

function backendPath(req: NextRequest, name: string) {
  const id = req.nextUrl.searchParams.get("id");
  let path = `/admin/catalog/${name}`;

  if (id) {
    path += `/${encodeURIComponent(id)}`;
  }

  const query = new URLSearchParams(req.nextUrl.searchParams);
  query.delete("resource");
  query.delete("id");

  const search = query.toString();
  if (search) path += `?${search}`;

  return path;
}

export async function GET(req: NextRequest) {
  const name = resource(req);

  if (!name) {
    return NextResponse.json(
      { message: "resource نامعتبر است" },
      { status: 400 },
    );
  }

  const denied = await guard(req, name);
  if (denied) return denied;

  const res = await fetch(adminBackendUrl(backendPath(req, name)), {
    headers: adminBackendHeaders(),
    cache: "no-store",
  });

  return forward(res);
}

export async function POST(req: NextRequest) {
  const name = resource(req);

  if (!name) {
    return NextResponse.json(
      { message: "resource نامعتبر است" },
      { status: 400 },
    );
  }

  const denied = await guard(req, name);
  if (denied) return denied;

  const body = await requestBody(req);
  const res = await fetch(adminBackendUrl(`/admin/catalog/${name}`), {
    method: "POST",
    headers: adminBackendHeaders(body.headers),
    body: body.body,
  });

  return forward(res);
}

export async function PATCH(req: NextRequest) {
  const name = resource(req);
  const id = req.nextUrl.searchParams.get("id");

  if (!name || !id) {
    return NextResponse.json(
      { message: "پارامتر نامعتبر است" },
      { status: 400 },
    );
  }

  const denied = await guard(req, name);
  if (denied) return denied;

  const body = await requestBody(req);
  const res = await fetch(
    adminBackendUrl(`/admin/catalog/${name}/${encodeURIComponent(id)}`),
    {
      method: "PATCH",
      headers: adminBackendHeaders(body.headers),
      body: body.body,
    },
  );

  return forward(res);
}

export async function DELETE(req: NextRequest) {
  const name = resource(req);
  const id = req.nextUrl.searchParams.get("id");

  if (!name || !id) {
    return NextResponse.json(
      { message: "پارامتر نامعتبر است" },
      { status: 400 },
    );
  }

  const denied = await guard(req, name);
  if (denied) return denied;

  const res = await fetch(
    adminBackendUrl(`/admin/catalog/${name}/${encodeURIComponent(id)}`),
    {
      method: "DELETE",
      headers: adminBackendHeaders(),
    },
  );

  return forward(res);
}
