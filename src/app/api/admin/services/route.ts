import { NextRequest, NextResponse } from "next/server";
import { dbService } from "@/lib/db-service";
import { requireAdminSession, verifyCsrfOrigin } from "@/lib/auth";

export async function GET() {
  const auth = await requireAdminSession(["SUPERADMIN"]);
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const services = await dbService.getAllServices();
    return NextResponse.json({ success: true, services });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to fetch services" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  if (!verifyCsrfOrigin(req)) {
    return NextResponse.json({ success: false, message: "Forbidden: Invalid request origin" }, { status: 403 });
  }

  const auth = await requireAdminSession(["SUPERADMIN"]);
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const { id, title, shortDesc, badge, isActive } = await req.json();
    const updated = await dbService.updateService(id, {
      title,
      shortDesc,
      badge,
      isActive,
    });

    return NextResponse.json({ success: true, service: updated });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Update failed";
    return NextResponse.json({ success: false, message }, { status: 400 });
  }
}
