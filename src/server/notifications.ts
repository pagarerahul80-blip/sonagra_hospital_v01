import { prisma } from "@/lib/prisma";

export async function queueNotification(params: {
  channel: "EMAIL" | "SMS" | "INTERNAL";
  recipient: string;
  subject?: string;
  body: string;
  relatedEntityType?: string;
  relatedEntityId?: string;
}) {
  if (!process.env.DATABASE_URL) return null;

  const isEmailConfigured = Boolean(process.env.SMTP_HOST && process.env.SMTP_FROM);
  const isSmsConfigured = Boolean(process.env.SMS_PROVIDER_URL && process.env.SMS_API_KEY);

  let status: "PENDING" | "SENT" | "FAILED" | "SKIPPED" = "SKIPPED";
  let errorMessage: string | null = null;

  if (params.channel === "INTERNAL") {
    status = "SENT";
  } else if (params.channel === "EMAIL" && !isEmailConfigured) {
    status = "SKIPPED";
    errorMessage = "SMTP provider credentials not configured.";
  } else if (params.channel === "SMS" && !isSmsConfigured) {
    status = "SKIPPED";
    errorMessage = "SMS provider credentials not configured.";
  } else {
    // External provider delivery hook (server-side only)
    status = "PENDING";
  }

  try {
    return await prisma.notification.create({
      data: {
        channel: params.channel,
        recipient: params.recipient,
        subject: params.subject ?? null,
        body: params.body,
        status,
        errorMessage,
        attempts: status === "SENT" ? 1 : 0,
        relatedEntityType: params.relatedEntityType ?? null,
        relatedEntityId: params.relatedEntityId ?? null,
      },
    });
  } catch (err) {
    console.error("Notification logging failed:", err);
    return null;
  }
}
