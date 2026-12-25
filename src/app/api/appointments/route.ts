import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { appointmentRequestSchema, sanitizeText } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { buildAppointmentIdempotencyKey, generateReferenceCode } from "@/lib/reference";
import { logActivity } from "@/server/audit";
import { queueNotification } from "@/server/notifications";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`apt:${ip}`, 8, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many appointment requests. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = appointmentRequestSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Invalid appointment input.";
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    const data = parsed.data;
    const idempotencyKey = buildAppointmentIdempotencyKey(
      data.phone,
      data.preferredDate,
      data.preferredTime
    );

    const existing = await prisma.appointment.findUnique({
      where: { idempotencyKey },
      select: { referenceCode: true, status: true },
    });

    if (existing) {
      return NextResponse.json(
        {
          referenceCode: existing.referenceCode,
          status: existing.status,
          duplicate: true,
          message:
            "An appointment request for this contact number and preferred slot was already received. Our staff will contact you shortly.",
        },
        { status: 200 }
      );
    }

    const referenceCode = generateReferenceCode("APT");

    const created = await prisma.appointment.create({
      data: {
        referenceCode,
        patientName: sanitizeText(data.patientName),
        phone: sanitizeText(data.phone),
        email: data.email ? sanitizeText(data.email) : null,
        departmentId: data.departmentId || null,
        doctorId: data.doctorId || null,
        preferredDate: data.preferredDate,
        preferredTime: sanitizeText(data.preferredTime),
        reason: data.reason ? sanitizeText(data.reason) : null,
        consentAccepted: true,
        status: "PENDING",
        idempotencyKey,
      },
    });

    await Promise.all([
      queueNotification({
        channel: "INTERNAL",
        recipient: "reception-desk",
        subject: `New Appointment Request ${created.referenceCode}`,
        body: `Patient ${created.patientName} requested ${created.preferredDate} (${created.preferredTime}).`,
        relatedEntityType: "Appointment",
        relatedEntityId: created.id,
      }),
      logActivity({
        action: "APPOINTMENT_REQUESTED",
        entityType: "Appointment",
        entityId: created.id,
        details: { referenceCode: created.referenceCode, preferredDate: created.preferredDate },
        ipAddress: ip,
      }),
    ]);

    return NextResponse.json(
      {
        referenceCode: created.referenceCode,
        status: created.status,
        message:
          "Your appointment request has been recorded. Awaiting confirmation from hospital staff.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Appointment submission error:", err);
    return NextResponse.json(
      { error: "Unable to save appointment request right now. Please call 022 4974 6070." },
      { status: 500 }
    );
  }
}
