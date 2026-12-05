import { NextRequest, NextResponse } from "next/server";
import {
  clearSessionCookie,
  revokeCurrentSession,
  verifyCsrfOrigin,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  if (!verifyCsrfOrigin(req)) {
    return NextResponse.json(
      { success: false, message: "Forbidden: Invalid request origin" },
      { status: 403 }
    );
  }

  await revokeCurrentSession();

  const response = NextResponse.json({
    success: true,
    message: "Logged out successfully",
  });
  clearSessionCookie(response);
  return response;
}
