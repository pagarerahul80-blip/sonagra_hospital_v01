import { prisma } from "@/lib/prisma";
import {
  VERIFIED_DEPARTMENTS,
  VERIFIED_DOCTORS,
  VERIFIED_HOSPITAL_SETTINGS,
} from "./verified-hospital-data";

export const INITIAL_HOSPITAL_INFO = VERIFIED_HOSPITAL_SETTINGS;

export async function getPublicHospitalSettings() {
  if (!process.env.DATABASE_URL) {
    return VERIFIED_HOSPITAL_SETTINGS;
  }
  try {
    const settings = await prisma.hospitalSettings.findUnique({
      where: { id: "default" },
    });
    if (!settings) return VERIFIED_HOSPITAL_SETTINGS;
    return {
      hospitalName: settings.hospitalName,
      tagline: settings.tagline ?? VERIFIED_HOSPITAL_SETTINGS.tagline,
      address: settings.address,
      phone: settings.phone,
      phoneDisplay: VERIFIED_HOSPITAL_SETTINGS.phoneDisplay,
      email: settings.email,
      operatingHours:
        (settings.operatingHoursJson as Record<string, string>) ??
        VERIFIED_HOSPITAL_SETTINGS.operatingHours,
      emergencyNotice:
        settings.emergencyNotice ?? VERIFIED_HOSPITAL_SETTINGS.emergencyNotice,
      mapQuery: settings.mapQuery ?? VERIFIED_HOSPITAL_SETTINGS.mapQuery,
    };
  } catch {
    return VERIFIED_HOSPITAL_SETTINGS;
  }
}

export async function getPublishedDepartments() {
  if (!process.env.DATABASE_URL) return VERIFIED_DEPARTMENTS;
  try {
    const rows = await prisma.department.findMany({
      where: { isPublished: true },
      orderBy: { displayOrder: "asc" },
      include: {
        services: {
          where: { isPublished: true },
          orderBy: { displayOrder: "asc" },
        },
      },
    });
    return rows.length > 0 ? rows : VERIFIED_DEPARTMENTS;
  } catch {
    return VERIFIED_DEPARTMENTS;
  }
}

export async function getPublishedDoctors() {
  if (!process.env.DATABASE_URL) return VERIFIED_DOCTORS;
  try {
    const rows = await prisma.doctor.findMany({
      where: { isPublished: true },
      orderBy: { displayOrder: "asc" },
      include: { department: true },
    });
    return rows.length > 0 ? rows : VERIFIED_DOCTORS;
  } catch {
    return VERIFIED_DOCTORS;
  }
}

export async function getPublishedFacilities() {
  if (!process.env.DATABASE_URL) return [];
  try {
    return await prisma.facility.findMany({
      where: { isPublished: true },
      orderBy: { displayOrder: "asc" },
    });
  } catch {
    return [];
  }
}
