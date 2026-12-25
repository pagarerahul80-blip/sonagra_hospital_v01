import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentAdminSession, hasPermission } from "@/lib/auth";
import { appointmentUpdateSchema, sanitizeText } from "@/lib/validation";
import { logActivity } from "@/server/audit";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentAdminSession();
  if (!hasPermission(session, "appointments:write")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const { id } = await context.params;
  const body = await request.json();
  const parsed = appointmentUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid status update." }, { status: 400 });
  }

  const updated = await prisma.appointment.update({
    where: { id },
    data: {
      status: parsed.data.status,
      staffNotes: parsed.data.staffNotes ? sanitizeText(parsed.data.staffNotes) : undefined,
      reviewedById: session!.userId,
    },
  });

  await logActivity({
    actorId: session!.userId,
    action: "APPOINTMENT_STATUS_UPDATED",
    entityType: "Appointment",
    entityId: updated.id,
    details: { referenceCode: updated.referenceCode, status: updated.status },
  });

  return NextResponse.json({ appointment: updated });
}
