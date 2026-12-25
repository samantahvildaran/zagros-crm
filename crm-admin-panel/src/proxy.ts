import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const publicPaths = new Set(["/auth/login"]);

function hasUsableAccessToken(token?: string) {
  if (!token) return false;

  // Admin tokens are JWTs. Keep compatibility with any older opaque token,
  // but let the authenticated app layout validate it against the backend.
  if (token.split(".").length !== 3) return true;

  try {
    const payload = token.split(".")[1];
    if (!payload) return false;

    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");

    const decoded = JSON.parse(atob(padded)) as {
      exp?: number;
      type?: string;
    };

    if (decoded.type && decoded.type !== "admin") return false;

    return typeof decoded.exp !== "number" || decoded.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}

function redirectToLogin(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/auth/login", request.url));

  response.cookies.delete("auth_token");
  return response;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Next route handlers/API endpoints perform their own authentication.
  // Do not redirect API requests to an HTML login page.
  if (pathname.startsWith("/api/")) {
    return NextResponse.next();
  }

  const token = request.cookies.get("auth_token")?.value;
  const authenticated = hasUsableAccessToken(token);
  const isPublic = publicPaths.has(pathname);

  if (isPublic) {
    if (authenticated) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    const response = NextResponse.next();

    // Remove an expired/malformed auth_token if one is still present.
    if (token) {
      response.cookies.delete("auth_token");
    }

    return response;
  }

  if (!authenticated) {
    return redirectToLogin(request);
  }

  /*
   * IMPORTANT:
   * Permission authorization does NOT belong here.
   *
   * The Admin Panel app layout enforces route permissions using the granular
   * keys returned by /admin/auth/profile (dashboard.view, broadcast.send, ...).
   * Backend controllers also enforce sensitive operations with permission
   * guards.
   *
   * Keeping the old category permission map here causes "/" -> "/" 307 loops:
   * the old proxy expects "dashboard" while the current profile returns
   * "dashboard.view".
   *
   * It also caused /admin/auth/profile to be called once by the proxy on every
   * navigation, in addition to Layout/Header/Sidebar calls, unnecessarily
   * increasing throttler traffic.
   */
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|woff|woff2|ttf|eot)$).*)",
  ],
};
