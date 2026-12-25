import { redirect } from "next/navigation";
import { getCurrentAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AdminDashboardClient from "@/features/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const session = await getCurrentAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  let dbError: string | null = null;
  let appointments: Array<{
    id: string;
    referenceCode: string;
    patientName: string;
    phone: string;
    preferredDate: string;
    preferredTime: string;
    status: string;
    createdAt: string;
  }> = [];
  let enquiries: Array<{
    id: string;
    referenceCode: string;
    name: string;
    phone: string;
    subject: string;
    status: string;
    createdAt: string;
  }> = [];
  let logs: Array<{
    id: string;
    action: string;
    entityType: string;
    createdAt: string;
  }> = [];
  let counts = {
    pendingAppointments: 0,
    totalAppointments: 0,
    openEnquiries: 0,
    publishedDoctors: 0,
    publishedDepartments: 0,
  };

  try {
    const [
      aptRows,
      enqRows,
      logRows,
      pendingAptCount,
      totalAptCount,
      openEnqCount,
      docCount,
      deptCount,
    ] = await Promise.all([
      prisma.appointment.findMany({ orderBy: { createdAt: "desc" }, take: 25 }),
      prisma.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 25 }),
      prisma.activityLog.findMany({ orderBy: { createdAt: "desc" }, take: 20 }),
      prisma.appointment.count({ where: { status: "PENDING" } }),
      prisma.appointment.count(),
      prisma.enquiry.count({ where: { status: { in: ["NEW", "IN_PROGRESS"] } } }),
      prisma.doctor.count({ where: { isPublished: true } }),
      prisma.department.count({ where: { isPublished: true } }),
    ]);

    appointments = aptRows.map((a) => ({
      id: a.id,
      referenceCode: a.referenceCode,
      patientName: a.patientName,
      phone: a.phone,
      preferredDate: a.preferredDate,
      preferredTime: a.preferredTime,
      status: a.status,
      createdAt: a.createdAt.toISOString(),
    }));

    enquiries = enqRows.map((e) => ({
      id: e.id,
      referenceCode: e.referenceCode,
      name: e.name,
      phone: e.phone,
      subject: e.subject,
      status: e.status,
      createdAt: e.createdAt.toISOString(),
    }));

    logs = logRows.map((l) => ({
      id: l.id,
      action: l.action,
      entityType: l.entityType,
      createdAt: l.createdAt.toISOString(),
    }));

    counts = {
      pendingAppointments: pendingAptCount,
      totalAppointments: totalAptCount,
      openEnquiries: openEnqCount,
      publishedDoctors: docCount,
      publishedDepartments: deptCount,
    };
  } catch {
    dbError =
      "Database connection unavailable. Configure DATABASE_URL and run migrations to view live records.";
  }

  return (
    <AdminDashboardClient
      user={{ name: session.name, email: session.email, role: session.role }}
      counts={counts}
      appointments={appointments}
      enquiries={enquiries}
      logs={logs}
      dbError={dbError}
    />
  );
}
