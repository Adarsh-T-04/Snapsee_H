import { NextRequest, NextResponse } from "next/server";
import { dbService } from "@/lib/db-service";
import { requireAdminSession, verifyCsrfOrigin } from "@/lib/auth";

export async function PATCH(req: NextRequest) {
  if (!verifyCsrfOrigin(req)) {
    return NextResponse.json({ success: false, message: "Forbidden: Invalid request origin" }, { status: 403 });
  }

  const auth = await requireAdminSession(["SUPERADMIN"]);
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const { id, price, tagline, isPopular, isActive } = await req.json();
    const updated = await dbService.updatePricingPlan(id, {
      price: price !== undefined ? Number(price) : undefined,
      tagline,
      isPopular,
      isActive,
    });

    return NextResponse.json({ success: true, plan: updated });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to update plan";
    return NextResponse.json({ success: false, message }, { status: 400 });
  }
}
