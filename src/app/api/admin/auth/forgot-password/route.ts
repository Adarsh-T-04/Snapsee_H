import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { getClientIp, sha256, verifyCsrfOrigin } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

const forgotSchema = z.object({
  email: z.string().trim().email().max(254),
});

const RESET_TOKEN_EXPIRY_MS = 15 * 60 * 1000; // 15 minutes

export async function POST(req: NextRequest) {
  try {
    if (!verifyCsrfOrigin(req)) {
      return NextResponse.json(
        { success: false, message: "Forbidden: Invalid request origin" },
        { status: 403 }
      );
    }

    const ip = getClientIp(req);
    const limit = checkRateLimit(`forgot-pw:${ip}`, 3, 15 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many reset requests. Please try again later.",
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    const parsed = forgotSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, email: true, role: true },
    });

    if (user && user.role === "SUPERADMIN") {
      const rawToken = crypto.randomBytes(32).toString("base64url");
      const tokenHash = sha256(rawToken);
      const expiresAt = new Date(Date.now() + RESET_TOKEN_EXPIRY_MS);

      await prisma.passwordResetToken.updateMany({
        where: { userId: user.id, usedAt: null },
        data: { usedAt: new Date() },
      });

      await prisma.passwordResetToken.create({
        data: {
          tokenHash,
          userId: user.id,
          expiresAt,
        },
      });

      const siteUrl =
        process.env.NEXT_PUBLIC_SITE_URL || "https://www.snapseeh.site";
      const resetUrl = `${siteUrl.replace(/\/$/, "")}/admin/reset-password?token=${encodeURIComponent(rawToken)}`;

      const resendKey = process.env.RESEND_API_KEY;
      if (resendKey && resendKey !== "your_resend_api_key_here") {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM_EMAIL || "agency@snapseeh.site",
            to: user.email,
            subject: "Snapsee Admin Password Reset Request",
            html: `<p>A password reset was requested for your Snapsee Superadmin account.</p><p>This link expires in 15 minutes:</p><p><a href="${resetUrl}">Reset Password</a></p><p>If you did not request this, you can safely ignore this email.</p>`,
          }),
        }).catch(() => {});
      }
    }

    // Always return generic success message without leaking account existence or token
    return NextResponse.json({
      success: true,
      message:
        "If an eligible administrator account exists, a password reset link has been sent.",
    });
  } catch (error) {
    console.error("Forgot password error:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json(
      { success: false, message: "Unable to process request." },
      { status: 500 }
    );
  }
}

