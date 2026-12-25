import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentAdminSession, hasPermission } from "@/lib/auth";
import { enquiryUpdateSchema, sanitizeText } from "@/lib/validation";
import { logActivity } from "@/server/audit";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentAdminSession();
  if (!hasPermission(session, "enquiries:write")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const { id } = await context.params;
  const body = await request.json();
  const parsed = enquiryUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid enquiry update." }, { status: 400 });
  }

  const updated = await prisma.enquiry.update({
    where: { id },
    data: {
      status: parsed.data.status,
      assignedToId: parsed.data.assignedToId ?? undefined,
      staffNotes: parsed.data.staffNotes ? sanitizeText(parsed.data.staffNotes) : undefined,
    },
  });

  await logActivity({
    actorId: session!.userId,
    action: "ENQUIRY_UPDATED",
    entityType: "Enquiry",
    entityId: updated.id,
    details: { referenceCode: updated.referenceCode, status: updated.status },
  });

  return NextResponse.json({ enquiry: updated });
}
