import { z } from "zod";

const phoneRegex = /^[0-9+\-\s()]{7,20}$/;

export const appointmentRequestSchema = z.object({
  patientName: z
    .string()
    .trim()
    .min(2, "Please enter the patient's full name.")
    .max(120, "Name must be 120 characters or fewer."),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid contact phone number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  departmentId: z.string().trim().optional().or(z.literal("")),
  doctorId: z.string().trim().optional().or(z.literal("")),
  preferredDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please select a valid preferred date."),
  preferredTime: z
    .string()
    .trim()
    .min(2, "Please select a preferred time slot.")
    .max(40),
  reason: z
    .string()
    .trim()
    .max(500, "Please keep the reason under 500 characters.")
    .optional()
    .or(z.literal("")),
  consentAccepted: z.literal(true, {
    message: "Please acknowledge the privacy and scheduling notice to continue.",
  }),
});

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid contact phone number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief subject.")
    .max(160),
  message: z
    .string()
    .trim()
    .min(5, "Please enter your message.")
    .max(1500),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Valid email is required."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const appointmentUpdateSchema = z.object({
  status: z.enum([
    "PENDING",
    "CONTACTED",
    "CONFIRMED",
    "RESCHEDULED",
    "CANCELLED",
    "COMPLETED",
  ]),
  staffNotes: z.string().trim().max(1000).optional(),
});

export const enquiryUpdateSchema = z.object({
  status: z.enum(["NEW", "IN_PROGRESS", "RESOLVED", "CLOSED"]),
  assignedToId: z.string().trim().optional().nullable(),
  staffNotes: z.string().trim().max(1000).optional(),
});

export function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, "").trim();
}
