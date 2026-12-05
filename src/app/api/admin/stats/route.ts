import { NextResponse } from "next/server";
import { dbService } from "@/lib/db-service";
import { requireAdminSession } from "@/lib/auth";

export async function GET() {
  const auth = await requireAdminSession(["SUPERADMIN"]);
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const stats = await dbService.getDashboardStats();
    return NextResponse.json({ success: true, stats });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to load dashboard metrics" }, { status: 500 });
  }
}
