import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentAdminSession, hasPermission } from "@/lib/auth";
import { sanitizeText } from "@/lib/validation";
import { logActivity } from "@/server/audit";

const doctorSchema = z.object({
  name: z.string().trim().min(2).max(120),
  qualifications: z.string().trim().min(2).max(200),
  specialisation: z.string().trim().min(2).max(200),
  experienceText: z.string().trim().max(200).optional(),
  availability: z.string().trim().max(200).optional(),
  isPublished: z.boolean().default(false),
});

export async function POST(request: Request) {
  const session = await getCurrentAdminSession();
  if (!hasPermission(session, "content:write")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const body = await request.json();
  const parsed = doctorSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid doctor profile data." }, { status: 400 });
  }

  const canPublish = hasPermission(session, "content:publish");
  const slug = parsed.data.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const created = await prisma.doctor.create({
    data: {
      name: sanitizeText(parsed.data.name),
      slug: `${slug}-${Date.now().toString().slice(-4)}`,
      qualifications: sanitizeText(parsed.data.qualifications),
      specialisation: sanitizeText(parsed.data.specialisation),
      experienceText: parsed.data.experienceText
        ? sanitizeText(parsed.data.experienceText)
        : null,
      availability: parsed.data.availability
        ? sanitizeText(parsed.data.availability)
        : null,
      isPublished: canPublish ? parsed.data.isPublished : false,
    },
  });

  await logActivity({
    actorId: session!.userId,
    action: "DOCTOR_CREATED",
    entityType: "Doctor",
    entityId: created.id,
    details: { name: created.name, isPublished: created.isPublished },
  });

  return NextResponse.json({ doctor: created }, { status: 201 });
}
