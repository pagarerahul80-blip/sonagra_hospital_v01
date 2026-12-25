import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentAdminSession, hasPermission } from "@/lib/auth";
import { sanitizeText } from "@/lib/validation";
import { logActivity } from "@/server/audit";

const facilitySchema = z.object({
  name: z.string().trim().min(2).max(120),
  category: z.string().trim().min(2).max(80),
  description: z.string().trim().max(1000).optional(),
  hotspotKey: z.string().trim().max(60).optional(),
  isPublished: z.boolean().default(false),
});

export async function POST(request: Request) {
  const session = await getCurrentAdminSession();
  if (!hasPermission(session, "content:write")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const body = await request.json();
  const parsed = facilitySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid facility data." }, { status: 400 });
  }

  const canPublish = hasPermission(session, "content:publish");
  const slug = parsed.data.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const created = await prisma.facility.create({
    data: {
      name: sanitizeText(parsed.data.name),
      slug: `${slug}-${Date.now().toString().slice(-4)}`,
      category: sanitizeText(parsed.data.category),
      description: parsed.data.description ? sanitizeText(parsed.data.description) : null,
      hotspotKey: parsed.data.hotspotKey ? sanitizeText(parsed.data.hotspotKey) : null,
      isPublished: canPublish ? parsed.data.isPublished : false,
    },
  });

  await logActivity({
    actorId: session!.userId,
    action: "FACILITY_CREATED",
    entityType: "Facility",
    entityId: created.id,
    details: { name: created.name, isPublished: created.isPublished },
  });

  return NextResponse.json({ facility: created }, { status: 201 });
}
