import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const ADMIN_COOKIE_NAME =
  process.env.ADMIN_SESSION_COOKIE || "snapsee_admin_session";

const PUBLIC_ADMIN_PATHS = [
  "/admin/login",
  "/admin/reset-password",
];

const PUBLIC_ADMIN_API_PATHS = [
  "/api/admin/auth/login",
  "/api/admin/auth/forgot-password",
  "/api/admin/auth/reset-password",
];

async function verifyEdgeToken(token: string): Promise<{ role: string } | null> {
  try {
    const secret = process.env.AUTH_SECRET || process.env.JWT_SECRET;
    if (!secret || secret.length < 32) return null;

    const key = new TextEncoder().encode(secret);
    const { payload } = await jwtVerify(token, key);
    if (
      typeof payload.sid !== "string" ||
      typeof payload.uid !== "string" ||
      typeof payload.role !== "string"
    ) {
      return null;
    }
    return { role: payload.role };
  } catch {
    return null;
  }
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (!pathname.startsWith("/admin") && !pathname.startsWith("/api/admin")) {
    return NextResponse.next();
  }

  const isPublicPage = PUBLIC_ADMIN_PATHS.some((p) => pathname.startsWith(p));
  const isPublicApi = PUBLIC_ADMIN_API_PATHS.some((p) => pathname.startsWith(p));

  if (isPublicPage || isPublicApi) {
    return NextResponse.next();
  }

  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const verified = token ? await verifyEdgeToken(token) : null;

  if (!verified || verified.role !== "SUPERADMIN") {
    if (pathname.startsWith("/api/admin")) {
      return NextResponse.json(
        {
          success: false,
          message: verified ? "Forbidden: Insufficient permissions" : "Unauthorized",
        },
        { status: verified ? 403 : 401 }
      );
    }

    const loginUrl = new URL("/admin/login", req.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};

