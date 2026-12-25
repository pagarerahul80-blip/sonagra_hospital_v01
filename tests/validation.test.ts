import { describe, expect, it } from "vitest";
import {
  appointmentRequestSchema,
  enquirySchema,
  sanitizeText,
} from "../src/lib/validation";
import {
  buildAppointmentIdempotencyKey,
  generateReferenceCode,
} from "../src/lib/reference";
import { checkRateLimit } from "../src/lib/rate-limit";

describe("Validation & Sanitization", () => {
  it("accepts a valid appointment request", () => {
    const res = appointmentRequestSchema.safeParse({
      patientName: "Aarav Mehta",
      phone: "+91 9820012345",
      email: "aarav@example.com",
      preferredDate: "2027-01-15",
      preferredTime: "Morning (10:00 AM - 1:00 PM)",
      reason: "Routine follow-up",
      consentAccepted: true,
    });
    expect(res.success).toBe(true);
  });

  it("rejects appointment request without consent", () => {
    const res = appointmentRequestSchema.safeParse({
      patientName: "Aarav Mehta",
      phone: "9820012345",
      preferredDate: "2027-01-15",
      preferredTime: "Morning (10:00 AM - 1:00 PM)",
      consentAccepted: false,
    });
    expect(res.success).toBe(false);
  });

  it("rejects invalid enquiry payload", () => {
    const res = enquirySchema.safeParse({
      name: "A",
      phone: "123",
      subject: "Hi",
      message: "No",
    });
    expect(res.success).toBe(false);
  });

  it("sanitizes angle brackets from user text", () => {
    expect(sanitizeText("  <script>alert(1)</script>Hello  ")).toBe(
      "scriptalert(1)/scriptHello"
    );
  });
});

describe("Reference Codes & Idempotency", () => {
  it("generates unique prefixed reference codes", () => {
    const c1 = generateReferenceCode("APT");
    const c2 = generateReferenceCode("APT");
    expect(c1).toMatch(/^DSN-APT-\d{8}-[A-F0-9]{6}$/);
    expect(c1).not.toBe(c2);
  });

  it("builds deterministic idempotency keys for duplicate prevention", () => {
    const k1 = buildAppointmentIdempotencyKey("+91 98200 12345", "2027-01-15", "Morning");
    const k2 = buildAppointmentIdempotencyKey("919820012345", "2027-01-15", "morning");
    expect(k1).toBe(k2);
  });
});

describe("Rate Limiter", () => {
  it("blocks requests exceeding the configured limit", () => {
    const key = `test-ip-${Date.now()}`;
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(false);
  });
});
