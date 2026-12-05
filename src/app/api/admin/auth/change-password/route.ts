import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  comparePassword,
  createServerSession,
  getClientIp,
  hashPassword,
  requireAdminSession,
  revokeAllUserSessions,
  setSessionCookie,
  validatePasswordStrength,
  verifyCsrfOrigin,
} from "@/lib/auth";

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1).max(128),
    newPassword: z.string().min(12).max(128),
    confirmPassword: z.string().min(12).max(128),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "New password and confirmation do not match.",
    path: ["confirmPassword"],
  });

export async function POST(req: NextRequest) {
  try {
    if (!verifyCsrfOrigin(req)) {
      return NextResponse.json(
        { success: false, message: "Forbidden: Invalid request origin" },
        { status: 403 }
      );
    }

    const auth = await requireAdminSession(["SUPERADMIN"]);
    if (auth.errorResponse) return auth.errorResponse;
    const { session } = auth;

    const body = await req.json().catch(() => null);
    const parsed = changePasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message:
            parsed.error.issues[0]?.message || "Invalid password input.",
        },
        { status: 400 }
      );
    }

    const { currentPassword, newPassword } = parsed.data;

    const strength = validatePasswordStrength(newPassword);
    if (!strength.valid) {
      return NextResponse.json(
        { success: false, message: strength.message },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: { id: true, passwordHash: true, role: true },
    });

    if (!user || user.role !== "SUPERADMIN") {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const currentValid = await comparePassword(
      currentPassword,
      user.passwordHash
    );
    if (!currentValid) {
      return NextResponse.json(
        { success: false, message: "Current password is incorrect." },
        { status: 400 }
      );
    }

    const isSamePassword = await comparePassword(
      newPassword,
      user.passwordHash
    );
    if (isSamePassword) {
      return NextResponse.json(
        {
          success: false,
          message: "New password must be different from your current password.",
        },
        { status: 400 }
      );
    }

    const newHash = await hashPassword(newPassword);
    const now = new Date();

    await prisma.user.update({
      where: { id: user.id },
      data: {
        passwordHash: newHash,
        passwordChangedAt: now,
      },
    });

    // Invalidate all prior server-side sessions
    await revokeAllUserSessions(user.id);

    // Issue a fresh session for the current request
    const { jwt, expiresAt } = await createServerSession({
      userId: user.id,
      role: "SUPERADMIN",
      ipAddress: getClientIp(req),
      userAgent: req.headers.get("user-agent"),
    });

    await prisma.activityLog
      .create({
        data: {
          action: "ADMIN_PASSWORD_CHANGED",
          entity: "User",
          entityId: user.id,
          details: "Superadmin password updated and prior sessions invalidated",
          performedById: user.id,
        },
      })
      .catch(() => {});

    const response = NextResponse.json({
      success: true,
      message: "Password updated successfully. All other sessions have been signed out.",
    });

    setSessionCookie(response, jwt, expiresAt);
    return response;
  } catch (error) {
    console.error("Change password error:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json(
      { success: false, message: "Failed to update password." },
      { status: 500 }
    );
  }
}

