import { NextRequest, NextResponse } from "next/server";
import {
  adminBackendErrorResponse,
  adminBackendHeaders,
  adminBackendUrl,
  requireAdminSession,
} from "@/lib/admin-backend";

const normalizeDigits = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));

const parseTomanAmount = (value: unknown) => {
  const normalized = normalizeDigits(String(value ?? "").trim()).replace(
    /[,٬،\s]/g,
    "",
  );

  if (!/^\d+$/.test(normalized)) return null;

  const amount = Number(normalized);

  if (!Number.isSafeInteger(amount) || amount <= 0) {
    return null;
  }

  return amount;
};

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdminSession(req, "employees.manage");
  if (denied) return denied;

  try {
    const { id } = await context.params;
    const body = await req.json();
    const amount = parseTomanAmount(body?.amount);

    if (amount === null) {
      return NextResponse.json(
        { message: "مبلغ شارژ باید عدد صحیح و بیشتر از صفر باشد" },
        { status: 400 },
      );
    }

    const description =
      String(body?.description || "").trim() || "شارژ حساب توسط مدیریت";

    const response = await fetch(adminBackendUrl("/wallet/admin/charge"), {
      method: "POST",
      headers: adminBackendHeaders({
        Accept: "application/json",
        "Content-Type": "application/json",
      }),
      body: JSON.stringify({
        userId: id,
        amount,
        description,
      }),
      cache: "no-store",
    });

    const data = await response.json().catch(() => ({
      message: "پاسخ بکند معتبر نیست",
    }));

    return NextResponse.json(
      response.ok
        ? { success: true, data, message: "حساب کاربر شارژ شد" }
        : data,
      { status: response.status },
    );
  } catch (error) {
    return adminBackendErrorResponse(error);
  }
}
