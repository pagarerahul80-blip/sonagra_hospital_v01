import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentAdminSession, hasPermission } from "@/lib/auth";
import { sanitizeText } from "@/lib/validation";
import { logActivity } from "@/server/audit";

const settingsSchema = z.object({
  hospitalName: z.string().trim().min(2).max(160),
  tagline: z.string().trim().max(240).optional(),
  address: z.string().trim().min(5).max(400),
  phone: z.string().trim().min(6).max(40),
  email: z.string().trim().email().optional().or(z.literal("")),
  emergencyNotice: z.string().trim().max(400).optional(),
});

export async function PATCH(request: Request) {
  const session = await getCurrentAdminSession();
  if (!hasPermission(session, "settings:manage")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const body = await request.json();
  const parsed = settingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid settings payload." }, { status: 400 });
  }

  const updated = await prisma.hospitalSettings.upsert({
    where: { id: "default" },
    update: {
      hospitalName: sanitizeText(parsed.data.hospitalName),
      tagline: parsed.data.tagline ? sanitizeText(parsed.data.tagline) : null,
      address: sanitizeText(parsed.data.address),
      phone: sanitizeText(parsed.data.phone),
      email: parsed.data.email ? sanitizeText(parsed.data.email) : null,
      emergencyNotice: parsed.data.emergencyNotice
        ? sanitizeText(parsed.data.emergencyNotice)
        : null,
    },
    create: {
      id: "default",
      hospitalName: sanitizeText(parsed.data.hospitalName),
      tagline: parsed.data.tagline ? sanitizeText(parsed.data.tagline) : null,
      address: sanitizeText(parsed.data.address),
      phone: sanitizeText(parsed.data.phone),
      email: parsed.data.email ? sanitizeText(parsed.data.email) : null,
      operatingHoursJson: {},
      emergencyNotice: parsed.data.emergencyNotice
        ? sanitizeText(parsed.data.emergencyNotice)
        : null,
    },
  });

  await logActivity({
    actorId: session!.userId,
    action: "HOSPITAL_SETTINGS_UPDATED",
    entityType: "HospitalSettings",
    entityId: "default",
  });

  return NextResponse.json({ settings: updated });
}
