import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export type AdminRole = "SUPERADMIN" | "ADMIN" | "MANAGER" | "TEAM_MEMBER";

export const ADMIN_COOKIE_NAME =
  process.env.ADMIN_SESSION_COOKIE || "snapsee_admin_session";

const SESSION_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours
const SESSION_RENEWAL_THRESHOLD_MS = 12 * 60 * 60 * 1000; // Renew if < 12h left
const BCRYPT_ROUNDS = 12;

export interface SessionJwtPayload {
  sid: string;
  tok: string;
  uid: string;
  role: AdminRole;
}

export interface AdminSessionUser {
  sessionId: string;
  userId: string;
  email: string;
  name: string;
  role: AdminRole;
  expiresAt: Date;
}

function getSecretKey(): Uint8Array {
  const secret = process.env.AUTH_SECRET || process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error(
      "AUTH_SECRET (minimum 32 characters) must be configured in environment variables."
    );
  }
  return new TextEncoder().encode(secret);
}

export function sha256(input: string): string {
  return crypto.createHash("sha256").update(input).digest("hex");
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

export async function comparePassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function validatePasswordStrength(password: string): {
  valid: boolean;
  message?: string;
} {
  if (typeof password !== "string" || password.length < 12) {
    return {
      valid: false,
      message: "Password must be at least 12 characters long.",
    };
  }
  if (password.length > 128) {
    return {
      valid: false,
      message: "Password must not exceed 128 characters.",
    };
  }
  if (!/[A-Z]/.test(password)) {
    return {
      valid: false,
      message: "Password must include at least one uppercase letter.",
    };
  }
  if (!/[a-z]/.test(password)) {
    return {
      valid: false,
      message: "Password must include at least one lowercase letter.",
    };
  }
  if (!/[0-9]/.test(password)) {
    return {
      valid: false,
      message: "Password must include at least one number.",
    };
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    return {
      valid: false,
      message: "Password must include at least one special character.",
    };
  }
  return { valid: true };
}

export async function createServerSession(params: {
  userId: string;
  role: AdminRole;
  ipAddress?: string | null;
  userAgent?: string | null;
}): Promise<{ jwt: string; expiresAt: Date; sessionId: string }> {
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = sha256(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);

  const session = await prisma.adminSession.create({
    data: {
      tokenHash,
      userId: params.userId,
      ipAddress: params.ipAddress || null,
      userAgent: params.userAgent ? params.userAgent.slice(0, 512) : null,
      expiresAt,
    },
  });

  const jwt = await new SignJWT({
    sid: session.id,
    tok: rawToken,
    uid: params.userId,
    role: params.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiresAt)
    .sign(getSecretKey());

  return { jwt, expiresAt, sessionId: session.id };
}

export async function verifySessionJwt(
  token: string
): Promise<SessionJwtPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    if (
      typeof payload.sid !== "string" ||
      typeof payload.tok !== "string" ||
      typeof payload.uid !== "string" ||
      typeof payload.role !== "string"
    ) {
      return null;
    }
    return payload as unknown as SessionJwtPayload;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSessionUser | null> {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    if (!token) return null;

    const payload = await verifySessionJwt(token);
    if (!payload) return null;

    const session = await prisma.adminSession.findUnique({
      where: { id: payload.sid },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
            role: true,
            passwordChangedAt: true,
          },
        },
      },
    });

    if (!session || session.revokedAt || session.expiresAt <= new Date()) {
      return null;
    }

    const expectedHash = sha256(payload.tok);
    const actualBuf = Buffer.from(session.tokenHash, "utf8");
    const expectedBuf = Buffer.from(expectedHash, "utf8");
    if (
      actualBuf.length !== expectedBuf.length ||
      !crypto.timingSafeEqual(actualBuf, expectedBuf)
    ) {
      return null;
    }

    if (!session.user || session.user.id !== payload.uid) {
      return null;
    }

    if (
      session.user.passwordChangedAt &&
      session.createdAt < session.user.passwordChangedAt
    ) {
      return null;
    }

    // Sliding session renewal when less than 12 hours remain
    const remainingMs = session.expiresAt.getTime() - Date.now();
    let activeExpiresAt = session.expiresAt;
    if (remainingMs < SESSION_RENEWAL_THRESHOLD_MS) {
      activeExpiresAt = new Date(Date.now() + SESSION_DURATION_MS);
      await prisma.adminSession
        .update({
          where: { id: session.id },
          data: {
            expiresAt: activeExpiresAt,
            lastActivityAt: new Date(),
          },
        })
        .catch(() => {});
    }

    return {
      sessionId: session.id,
      userId: session.user.id,
      email: session.user.email,
      name: session.user.name,
      role: session.user.role as AdminRole,
      expiresAt: activeExpiresAt,
    };
  } catch {
    return null;
  }
}

export async function requireAdminSession(
  allowedRoles: AdminRole[] = ["SUPERADMIN"]
): Promise<
  | { session: AdminSessionUser; errorResponse: null }
  | { session: null; errorResponse: NextResponse }
> {
  const session = await getAdminSession();
  if (!session) {
    return {
      session: null,
      errorResponse: NextResponse.json(
        { success: false, message: "Unauthorized: Authentication required" },
        { status: 401 }
      ),
    };
  }

  if (!allowedRoles.includes(session.role)) {
    return {
      session: null,
      errorResponse: NextResponse.json(
        { success: false, message: "Forbidden: Insufficient permissions" },
        { status: 403 }
      ),
    };
  }

  return { session, errorResponse: null };
}

export async function revokeCurrentSession(): Promise<void> {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    if (!token) return;

    const payload = await verifySessionJwt(token);
    if (!payload) return;

    await prisma.adminSession
      .updateMany({
        where: { id: payload.sid, revokedAt: null },
        data: { revokedAt: new Date() },
      })
      .catch(() => {});
  } catch {
    // Ignore errors during logout cleanup
  }
}

export async function revokeAllUserSessions(
  userId: string,
  exceptSessionId?: string
): Promise<void> {
  await prisma.adminSession.updateMany({
    where: {
      userId,
      revokedAt: null,
      ...(exceptSessionId ? { NOT: { id: exceptSessionId } } : {}),
    },
    data: { revokedAt: new Date() },
  });
}

export function verifyCsrfOrigin(req: NextRequest): boolean {
  const method = req.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") {
    return true;
  }

  const origin = req.headers.get("origin");
  if (!origin) {
    // Allow non-browser / server-to-server calls without Origin only if Referer matches or none in same-origin fetch
    const referer = req.headers.get("referer");
    if (!referer) return true;
    try {
      const refHost = new URL(referer).host;
      const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
      return Boolean(host && refHost === host);
    } catch {
      return false;
    }
  }

  try {
    const originHost = new URL(origin).host;
    const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
    if (host && originHost === host) return true;

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
    if (siteUrl) {
      const siteHost = new URL(siteUrl).host;
      if (originHost === siteHost) return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") || "unknown";
}

export function setSessionCookie(
  response: NextResponse,
  jwt: string,
  expiresAt: Date
): void {
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: jwt,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export function clearSessionCookie(response: NextResponse): void {
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}
