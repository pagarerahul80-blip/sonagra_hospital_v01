import crypto from "crypto";

export function generateReferenceCode(prefix: "APT" | "ENQ"): string {
  const now = new Date();
  const datePart = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate()
  ).padStart(2, "0")}`;
  const randomPart = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `DSN-${prefix}-${datePart}-${randomPart}`;
}

export function buildAppointmentIdempotencyKey(
  phone: string,
  preferredDate: string,
  preferredTime: string
): string {
  const normalized = `${phone.replace(/\D/g, "")}:${preferredDate}:${preferredTime.trim().toLowerCase()}`;
  return crypto.createHash("sha256").update(normalized).digest("hex");
}
