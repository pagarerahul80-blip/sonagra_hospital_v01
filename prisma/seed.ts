import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import {
  VERIFIED_DEPARTMENTS,
  VERIFIED_DOCTORS,
  VERIFIED_HOSPITAL_SETTINGS,
} from "../src/server/verified-hospital-data";

const prisma = new PrismaClient();

async function main() {
  const permissions = [
    { code: "appointments:read", description: "View appointment requests" },
    { code: "appointments:write", description: "Update appointment request status" },
    { code: "enquiries:read", description: "View patient enquiries" },
    { code: "enquiries:write", description: "Update and assign enquiries" },
    { code: "content:write", description: "Create and edit hospital content" },
    { code: "content:publish", description: "Publish or unpublish hospital content" },
    { code: "users:manage", description: "Manage staff users and roles" },
    { code: "settings:manage", description: "Manage hospital website settings" },
    { code: "logs:read", description: "View activity and notification logs" },
  ];

  for (const perm of permissions) {
    await prisma.permission.upsert({
      where: { code: perm.code },
      update: { description: perm.description },
      create: perm,
    });
  }

  const allPermissions = await prisma.permission.findMany();

  const superAdminRole = await prisma.role.upsert({
    where: { name: "SUPER_ADMIN" },
    update: { description: "Full system administration access" },
    create: {
      name: "SUPER_ADMIN",
      description: "Full system administration access",
    },
  });

  for (const perm of allPermissions) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: { roleId: superAdminRole.id, permissionId: perm.id },
      },
      update: {},
      create: { roleId: superAdminRole.id, permissionId: perm.id },
    });
  }

  await prisma.role.upsert({
    where: { name: "RECEPTION_STAFF" },
    update: { description: "Manage appointment requests and patient enquiries" },
    create: {
      name: "RECEPTION_STAFF",
      description: "Manage appointment requests and patient enquiries",
    },
  });

  await prisma.role.upsert({
    where: { name: "CONTENT_EDITOR" },
    update: { description: "Draft and update hospital content" },
    create: {
      name: "CONTENT_EDITOR",
      description: "Draft and update hospital content",
    },
  });

  const adminEmail = (
    process.env.ADMIN_SEED_EMAIL || "admin@drsonagrahospital.example"
  ).toLowerCase();
  const adminPassword = process.env.ADMIN_SEED_PASSWORD || "ChangeMe!2026Secure";
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { roleId: superAdminRole.id },
    create: {
      email: adminEmail,
      name: "Hospital Administrator",
      passwordHash,
      roleId: superAdminRole.id,
      isActive: true,
    },
  });

  await prisma.hospitalSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      hospitalName: VERIFIED_HOSPITAL_SETTINGS.hospitalName,
      tagline: VERIFIED_HOSPITAL_SETTINGS.tagline,
      address: VERIFIED_HOSPITAL_SETTINGS.address,
      phone: VERIFIED_HOSPITAL_SETTINGS.phone,
      operatingHoursJson: VERIFIED_HOSPITAL_SETTINGS.operatingHours,
      emergencyNotice: VERIFIED_HOSPITAL_SETTINGS.emergencyNotice,
      mapQuery: VERIFIED_HOSPITAL_SETTINGS.mapQuery,
    },
  });

  const deptIdBySlug = new Map<string, string>();
  for (let i = 0; i < VERIFIED_DEPARTMENTS.length; i++) {
    const dept = VERIFIED_DEPARTMENTS[i];
    const saved = await prisma.department.upsert({
      where: { slug: dept.slug },
      update: {
        name: dept.name,
        summary: dept.summary,
        description: dept.description,
        isPublished: true,
        displayOrder: i + 1,
      },
      create: {
        name: dept.name,
        slug: dept.slug,
        summary: dept.summary,
        description: dept.description,
        isPublished: true,
        displayOrder: i + 1,
      },
    });
    deptIdBySlug.set(dept.slug, saved.id);
  }

  for (let i = 0; i < VERIFIED_DOCTORS.length; i++) {
    const doc = VERIFIED_DOCTORS[i];
    await prisma.doctor.upsert({
      where: { slug: doc.slug },
      update: {
        name: doc.name,
        qualifications: doc.qualifications,
        specialisation: doc.specialisation,
        availability: doc.availability,
        departmentId: deptIdBySlug.get(doc.departmentSlug) ?? null,
        isPublished: true,
        displayOrder: i + 1,
      },
      create: {
        name: doc.name,
        slug: doc.slug,
        qualifications: doc.qualifications,
        specialisation: doc.specialisation,
        availability: doc.availability,
        departmentId: deptIdBySlug.get(doc.departmentSlug) ?? null,
        isPublished: true,
        displayOrder: i + 1,
      },
    });
  }

  console.log("Seed completed: roles, permissions, admin account, hospital settings, 16 departments, and 20 doctors created.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
