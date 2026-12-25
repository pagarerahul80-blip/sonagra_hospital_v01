import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { enquirySchema, sanitizeText } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { generateReferenceCode } from "@/lib/reference";
import { logActivity } from "@/server/audit";
import { queueNotification } from "@/server/notifications";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`enq:${ip}`, 10, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many enquiries sent. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Invalid enquiry details.";
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    const data = parsed.data;
    const referenceCode = generateReferenceCode("ENQ");

    const created = await prisma.enquiry.create({
      data: {
        referenceCode,
        name: sanitizeText(data.name),
        phone: sanitizeText(data.phone),
        email: data.email ? sanitizeText(data.email) : null,
        subject: sanitizeText(data.subject),
        message: sanitizeText(data.message),
        status: "NEW",
      },
    });

    await Promise.all([
      queueNotification({
        channel: "INTERNAL",
        recipient: "reception-desk",
        subject: `New Website Enquiry ${created.referenceCode}`,
        body: `${created.name}: ${created.subject}`,
        relatedEntityType: "Enquiry",
        relatedEntityId: created.id,
      }),
      logActivity({
        action: "ENQUIRY_SUBMITTED",
        entityType: "Enquiry",
        entityId: created.id,
        details: { referenceCode: created.referenceCode },
        ipAddress: ip,
      }),
    ]);

    return NextResponse.json(
      {
        referenceCode: created.referenceCode,
        status: created.status,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Enquiry submission error:", err);
    return NextResponse.json(
      { error: "Unable to submit enquiry right now. Please call 022 4974 6070." },
      { status: 500 }
    );
  }
}
