import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

async function parseJson(response: Response) {
  return response.json().catch(() => null);
}

export async function GET(req: NextRequest) {
  const denied = await requireAdminSession(req, "customers.list");
  if (denied) return denied;

  try {
    const assignedUserId =
      req.nextUrl.searchParams.get("assignedUserId")?.trim() || "";

    const definitionsPath = `/admin/customers/definitions${
      assignedUserId
        ? `?assignedUserId=${encodeURIComponent(assignedUserId)}`
        : ""
    }`;

    const [employeesResponse, definitionsResponse] = await Promise.all([
      fetch(adminBackendUrl("/admin/customers/sales-employees"), {
        headers: adminBackendHeaders({
          Accept: "application/json",
        }),
        cache: "no-store",
      }),
      fetch(adminBackendUrl(definitionsPath), {
        headers: adminBackendHeaders({
          Accept: "application/json",
        }),
        cache: "no-store",
      }),
    ]);

    const [employees, definitions] = await Promise.all([
      parseJson(employeesResponse),
      parseJson(definitionsResponse),
    ]);

    if (!employeesResponse.ok) {
      return NextResponse.json(
        employees || {
          success: false,
          message: "دریافت کارمندان فروش ناموفق بود",
        },
        { status: employeesResponse.status },
      );
    }

    if (!definitionsResponse.ok) {
      return NextResponse.json(
        definitions || {
          success: false,
          message: "دریافت تعاریف مشتری ناموفق بود",
        },
        { status: definitionsResponse.status },
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        salesEmployees: Array.isArray(employees?.data) ? employees.data : [],
        definitions: definitions?.data || {
          customerTypes: [],
          activityTypes: [],
          purchasePowers: [],
          referralSources: [],
          loyaltyTiers: [],
        },
      },
    });
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
