import type { Metadata } from "next";
import { Phone, ShieldCheck } from "lucide-react";
import AppointmentForm from "@/features/appointments/AppointmentForm";
import {
  getPublicHospitalSettings,
  getPublishedDepartments,
  getPublishedDoctors,
} from "@/server/hospital-data";

export const metadata: Metadata = {
  title: "Request Appointment",
  description: "Submit an appointment request to Dr. Sonagra Medical & Surgical Center.",
};

export default async function AppointmentPage({
  searchParams,
}: {
  searchParams: Promise<{ department?: string; doctor?: string }>;
}) {
  const params = await searchParams;
  const [settings, departments, doctors] = await Promise.all([
    getPublicHospitalSettings(),
    getPublishedDepartments(),
    getPublishedDoctors(),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-[#dce6eb] bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#176b87]">
              Patient Scheduling
            </p>
            <h1 className="mt-1 text-2xl font-bold text-[#092238] sm:text-3xl">
              Request an Appointment
            </h1>
            <p className="mt-2 text-sm text-[#415767]">
              Submit your preferred date and time below. Our reception desk will verify
              availability and contact you to confirm.
            </p>

            <div className="mt-6">
              <AppointmentForm
                departments={departments.map((d) => ({ id: d.id, name: d.name }))}
                doctors={doctors.map((d) => ({ id: d.id, name: d.name }))}
                initialDepartmentId={params.department || ""}
                initialDoctorId={params.doctor || ""}
              />
            </div>
          </div>
        </div>

        <aside className="space-y-5 lg:col-span-4">
          <div className="rounded-2xl border border-[#dce6eb] bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-[#092238]">Direct Reception Desk</h2>
            <p className="mt-2 text-sm text-[#415767]">
              For urgent enquiries or immediate assistance, please call our reception directly.
            </p>
            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#092238] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#12445c]"
            >
              <Phone className="h-4 w-4 text-[#29a9a1]" />
              {settings.phone}
            </a>
          </div>

          <div className="rounded-2xl border border-[#dce6eb] bg-[#eef8f7] p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-[#092238]">
              <ShieldCheck className="h-4 w-4 text-[#14756f]" />
              <span>Privacy &amp; Confirmation</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#415767]">
              We collect only essential contact details to process your request. Online
              submissions remain in &ldquo;Pending&rdquo; status until confirmed by hospital
              staff.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
