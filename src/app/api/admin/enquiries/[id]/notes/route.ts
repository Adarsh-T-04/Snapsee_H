import { NextRequest, NextResponse } from "next/server";
import { dbService } from "@/lib/db-service";
import { requireAdminSession, verifyCsrfOrigin } from "@/lib/auth";

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!verifyCsrfOrigin(req)) {
    return NextResponse.json({ success: false, message: "Forbidden: Invalid request origin" }, { status: 403 });
  }

  const auth = await requireAdminSession(["SUPERADMIN"]);
  if (auth.errorResponse) return auth.errorResponse;
  const { session } = auth;

  try {
    const { content } = await req.json();
    if (!content || typeof content !== "string" || !content.trim()) {
      return NextResponse.json({ success: false, message: "Note content cannot be empty" }, { status: 400 });
    }

    const note = await dbService.addEnquiryNote(
      params.id,
      session.name || "Agency Admin",
      content.trim()
    );

    return NextResponse.json({ success: true, note });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to add note";
    return NextResponse.json({ success: false, message }, { status: 400 });
  }
}
