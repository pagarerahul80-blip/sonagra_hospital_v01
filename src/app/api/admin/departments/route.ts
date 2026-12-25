import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentAdminSession, hasPermission } from "@/lib/auth";
import { sanitizeText } from "@/lib/validation";
import { logActivity } from "@/server/audit";

const departmentSchema = z.object({
  name: z.string().trim().min(2).max(120),
  summary: z.string().trim().max(300).optional(),
  description: z.string().trim().max(2000).optional(),
  isPublished: z.boolean().default(false),
});

export async function POST(request: Request) {
  const session = await getCurrentAdminSession();
  if (!hasPermission(session, "content:write")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const body = await request.json();
  const parsed = departmentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid department data." }, { status: 400 });
  }

  const canPublish = hasPermission(session, "content:publish");
  const slug = parsed.data.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const created = await prisma.department.create({
    data: {
      name: sanitizeText(parsed.data.name),
      slug: `${slug}-${Date.now().toString().slice(-4)}`,
      summary: parsed.data.summary ? sanitizeText(parsed.data.summary) : null,
      description: parsed.data.description ? sanitizeText(parsed.data.description) : null,
      isPublished: canPublish ? parsed.data.isPublished : false,
    },
  });

  await logActivity({
    actorId: session!.userId,
    action: "DEPARTMENT_CREATED",
    entityType: "Department",
    entityId: created.id,
    details: { name: created.name, isPublished: created.isPublished },
  });

  return NextResponse.json({ department: created }, { status: 201 });
}
