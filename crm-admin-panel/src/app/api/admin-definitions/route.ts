import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

type ResourceName = "items" | "shipping-companies" | "credit-parameters";

function resource(req: NextRequest): ResourceName | null {
  const value = req.nextUrl.searchParams.get("resource");
  return value === "items" ||
    value === "shipping-companies" ||
    value === "credit-parameters"
    ? value
    : null;
}

async function guard(req: NextRequest, resourceName: ResourceName) {
  return requireAdminSession(
    req,
    resourceName === "credit-parameters"
      ? "customers.credit-parameters"
      : "definitions",
  );
}

function backendPath(
  resourceName: ResourceName,
  req: NextRequest,
  id?: string,
) {
  let path =
    resourceName === "items"
      ? "/admin/definitions/items"
      : resourceName === "shipping-companies"
        ? "/admin/definitions/shipping-companies"
        : "/admin/definitions/credit-parameters";

  if (id) {
    return `${path}/${encodeURIComponent(id)}`;
  }

  const params = new URLSearchParams();
  const includeInactive = req.nextUrl.searchParams.get("includeInactive");

  if (includeInactive) {
    params.set("includeInactive", includeInactive);
  }

  if (resourceName === "items") {
    const type = req.nextUrl.searchParams.get("type");
    if (type) params.set("type", type);
  }

  const query = params.toString();
  return query ? `${path}?${query}` : path;
}

async function forward(response: Response) {
  const data = await response.json().catch(() => ({
    message: "پاسخ نامعتبر از بک‌اند",
  }));

  return NextResponse.json(data, { status: response.status });
}

export async function GET(req: NextRequest) {
  const resourceName = resource(req);
  if (!resourceName) {
    return NextResponse.json(
      { message: "resource نامعتبر است" },
      { status: 400 },
    );
  }

  const denied = await guard(req, resourceName);
  if (denied) return denied;

  try {
    const response = await fetch(
      adminBackendUrl(backendPath(resourceName, req)),
      {
        headers: adminBackendHeaders(),
        cache: "no-store",
      },
    );
    return forward(response);
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}

export async function POST(req: NextRequest) {
  const resourceName = resource(req);
  if (!resourceName) {
    return NextResponse.json(
      { message: "resource نامعتبر است" },
      { status: 400 },
    );
  }

  const denied = await guard(req, resourceName);
  if (denied) return denied;

  try {
    const response = await fetch(
      adminBackendUrl(backendPath(resourceName, req)),
      {
        method: "POST",
        headers: adminBackendHeaders({
          "Content-Type": "application/json",
        }),
        body: JSON.stringify(await req.json()),
      },
    );
    return forward(response);
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}

export async function PATCH(req: NextRequest) {
  const resourceName = resource(req);
  const id = req.nextUrl.searchParams.get("id");

  if (!resourceName || !id) {
    return NextResponse.json(
      { message: "پارامتر نامعتبر است" },
      { status: 400 },
    );
  }

  const denied = await guard(req, resourceName);
  if (denied) return denied;

  try {
    const response = await fetch(
      adminBackendUrl(backendPath(resourceName, req, id)),
      {
        method: "PATCH",
        headers: adminBackendHeaders({
          "Content-Type": "application/json",
        }),
        body: JSON.stringify(await req.json()),
      },
    );
    return forward(response);
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}

export async function DELETE(req: NextRequest) {
  const resourceName = resource(req);
  const id = req.nextUrl.searchParams.get("id");

  if (!resourceName || !id) {
    return NextResponse.json(
      { message: "پارامتر نامعتبر است" },
      { status: 400 },
    );
  }

  const denied = await guard(req, resourceName);
  if (denied) return denied;

  try {
    const response = await fetch(
      adminBackendUrl(backendPath(resourceName, req, id)),
      {
        method: "DELETE",
        headers: adminBackendHeaders(),
      },
    );
    return forward(response);
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
