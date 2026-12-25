import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import {
  expandAdminPermissions,
  type AdminPermissionKey,
} from "@/lib/menu-permissions";

export type LegacyAdminPermissionMenu =
  | "dashboard"
  | "customers"
  | "packages"
  | "finance"
  | "products"
  | "definitions"
  | "employees"
  | "marketing"
  | "settings"
  | "support";

export type AdminPermissionMenu =
  | LegacyAdminPermissionMenu
  | AdminPermissionKey;

type AdminProfileResponse = {
  success?: boolean;
  data?: {
    permissionMenus?: unknown;
  };
};

const LEGACY_REQUIRED_PERMISSIONS: Partial<
  Record<LegacyAdminPermissionMenu, AdminPermissionKey[]>
> = {
  dashboard: ["dashboard.view"],

  customers: [
    "customers.list",
    "customers.create",
    "customers.types",
    "customers.purchase-powers",
    "customers.industries",
    "customers.credit-parameters",
  ],

  products: [
    "products.factories",
    "products.categories",
    "products.warehouses",
    "products.inventory",
    "products.inventory.announce",
    "products.brands",
    "products.specifications",
    "products.create",
    "products.prices",
  ],

  employees: [
    "employees.manage",
    "employees.teams",
    "employees.create",
    "employees.permissions",
    "employees.commissions",
  ],

  definitions: [
    "sales.quotes",
    "sales.reservations",
    "sales.leads.manage",
    "sales.leads.sources",
    "sales.leads.statuses",
    "sales.stages",
    "sales.product-requests",
    "sales.targets",
    "activities.calendar",
    "activities.types",
    "activities.statuses",
    "campaigns.manage",
    "campaigns.types",
    "campaigns.statuses",
    "campaigns.target-audiences",
    "operations.shipping-companies",
    "operations.shipments",
  ],

  finance: ["finance.reports"],
  marketing: ["broadcast.send"],
  settings: ["settings.manage"],
};

function requiredServerEnv(name: "USER_BACKEND_API_URL" | "ADMIN_API_KEY") {
  const value = process.env[name]?.trim();

  if (!value || (name === "ADMIN_API_KEY" && value.length < 32)) {
    throw new Error(
      `Missing or invalid server-only environment variable: ${name}`,
    );
  }

  return value;
}

export function adminBackendHeaders(extra?: Record<string, string>) {
  return {
    "x-admin-key": requiredServerEnv("ADMIN_API_KEY"),
    ...extra,
  };
}

export function adminBackendUrl(path: string) {
  return `${requiredServerEnv("USER_BACKEND_API_URL").replace(/\/$/, "")}${path}`;
}

/** فایل‌های استاتیک Nest خارج از global API prefix سرو می‌شوند. */
export function adminBackendStaticUrl(path: string) {
  const base = requiredServerEnv("USER_BACKEND_API_URL").replace(
    /\/api\/?$/,
    "",
  );

  return `${base}${path}`;
}

function hasRequiredPermission(
  rawPermissions: string[],
  requiredMenu: AdminPermissionMenu,
) {
  /*
   * Backward compatibility:
   * Older Next route handlers still call:
   *   requireAdminSession(req, "customers")
   * while the new admin profile returns granular keys such as:
   *   customers.list
   *
   * Accept both representations during the migration.
   */
  if (rawPermissions.includes(requiredMenu)) {
    return true;
  }

  const expanded = expandAdminPermissions(rawPermissions);

  if (requiredMenu.includes(".")) {
    return expanded.includes(requiredMenu as AdminPermissionKey);
  }

  const legacyRequirements =
    LEGACY_REQUIRED_PERMISSIONS[requiredMenu as LegacyAdminPermissionMenu] ||
    [];

  // `packages` / `support` currently have no granular Admin Sidebar entries.
  // They remain valid only when the old explicit permission exists.
  if (legacyRequirements.length === 0) {
    return false;
  }

  return legacyRequirements.some((permission) => expanded.includes(permission));
}

export async function requireAdminSession(
  req: NextRequest,
  requiredMenu: AdminPermissionMenu,
) {
  const token = req.cookies.get("auth_token")?.value;

  if (!token) {
    return NextResponse.json(
      { message: "احراز هویت لازم است" },
      { status: 401 },
    );
  }

  const adminApi =
    process.env.ADMIN_BACKEND_API_URL || process.env.NEXT_PUBLIC_API_URL;

  if (!adminApi) {
    return NextResponse.json(
      { message: "سرویس احراز هویت پیکربندی نشده" },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(
      `${adminApi.replace(/\/$/, "")}/admin/auth/profile`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      },
    );

    if (response.status === 401) {
      return NextResponse.json(
        { message: "نشست نامعتبر است" },
        { status: 401 },
      );
    }

    if (!response.ok) {
      return NextResponse.json(
        { message: "دسترسی ادمین تأیید نشد" },
        { status: 403 },
      );
    }

    const profile = (await response.json()) as AdminProfileResponse;
    const permissionMenus = profile.data?.permissionMenus;

    if (
      profile.success !== true ||
      !Array.isArray(permissionMenus) ||
      !permissionMenus.every(
        (menu): menu is string => typeof menu === "string",
      ) ||
      !hasRequiredPermission(permissionMenus, requiredMenu)
    ) {
      return NextResponse.json(
        { message: "مجوز انجام این عملیات را ندارید" },
        { status: 403 },
      );
    }

    return null;
  } catch {
    return NextResponse.json(
      { message: "دسترسی ادمین تأیید نشد" },
      { status: 403 },
    );
  }
}

export function adminBackendErrorResponse(_error?: unknown) {
  void _error;

  return NextResponse.json(
    { message: "خطا در ارتباط با بکند یوزر" },
    { status: 500 },
  );
}

export type MobileAdminIdentity = {
  id: string;
  username: string;
  firstName: string;
  familyName: string;
  mobile: string;
  email: string;
  permissionMenus: string[];
};

export type LinkedSalesUser = {
  id: string;
  firstName: string;
  familyName: string;
  username?: string | null;
  mobile: string;
  email?: string | null;
  avatar?: string | null;
};

export async function getMobileAdminIdentity(
  req: NextRequest,
): Promise<MobileAdminIdentity | null> {
  const token = req.cookies.get("auth_token")?.value;
  if (!token) return null;

  const adminApi =
    process.env.ADMIN_BACKEND_API_URL || process.env.NEXT_PUBLIC_API_URL;
  if (!adminApi) return null;

  try {
    const response = await fetch(
      `${adminApi.replace(/\/$/, "")}/admin/auth/profile`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!response.ok) return null;
    const payload = await response.json();
    const user = payload?.user || {};
    const permissions = Array.isArray(payload?.data?.permissionMenus)
      ? payload.data.permissionMenus.map(String)
      : [];

    return {
      id: String(user.id || ""),
      username: String(user.username || ""),
      firstName: String(user.firstName || ""),
      familyName: String(user.familyName || ""),
      mobile: String(user.mobile || ""),
      email: String(user.email || ""),
      permissionMenus: permissions,
    };
  } catch {
    return null;
  }
}

export async function resolveMobileLinkedSalesUser(
  req: NextRequest,
): Promise<LinkedSalesUser | null> {
  const admin = await getMobileAdminIdentity(req);
  if (!admin) return null;

  try {
    const response = await fetch(adminBackendUrl("/users"), {
      headers: adminBackendHeaders({ Accept: "application/json" }),
      cache: "no-store",
    });
    if (!response.ok) return null;

    const users = (await response.json()) as any[];
    if (!Array.isArray(users)) return null;

    const normalized = users.map((user) => ({
      id: String(user?.id || ""),
      firstName: String(user?.firstName || ""),
      familyName: String(user?.familyName || ""),
      username: user?.username ? String(user.username) : null,
      mobile: String(user?.mobile || ""),
      email: user?.email ? String(user.email) : null,
      avatar: user?.avatar ? String(user.avatar) : null,
    }));

    const exact = normalized.find(
      (user) =>
        (admin.mobile && user.mobile === admin.mobile) ||
        (admin.email && user.email?.toLowerCase() === admin.email.toLowerCase()) ||
        (admin.username &&
          user.username?.toLowerCase() === admin.username.toLowerCase()),
    );
    if (exact) return exact;

    const adminName = `${admin.firstName} ${admin.familyName}`
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
    if (!adminName) return null;

    const sameName = normalized.filter(
      (user) =>
        `${user.firstName} ${user.familyName}`
          .replace(/\s+/g, " ")
          .trim()
          .toLowerCase() === adminName,
    );

    return sameName.length === 1 ? sameName[0] : null;
  } catch {
    return null;
  }
}

export function adminBackendAssetUrl(value: unknown): string | null {
  const raw = String(value || "").trim();
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) return raw;
  return adminBackendStaticUrl(raw.startsWith("/") ? raw : `/${raw}`);
}
