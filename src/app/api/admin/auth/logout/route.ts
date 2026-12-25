import { NextResponse } from "next/server";
import { clearSessionCookie, getCurrentAdminSession } from "@/lib/auth";
import { logActivity } from "@/server/audit";

export async function POST() {
  const session = await getCurrentAdminSession();
  await clearSessionCookie();
  if (session) {
    await logActivity({
      actorId: session.userId,
      action: "ADMIN_LOGOUT",
      entityType: "User",
      entityId: session.userId,
    });
  }
  return NextResponse.json({ ok: true });
}
