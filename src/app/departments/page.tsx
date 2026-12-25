import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Stethoscope } from "lucide-react";
import { getPublishedDepartments } from "@/server/hospital-data";

export const metadata: Metadata = {
  title: "Departments & Services",
  description: "Verified medical departments and surgical services at Dr. Sonagra Medical & Surgical Centre.",
};

export default async function DepartmentsPage() {
  const departments = await getPublishedDepartments();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-[#176b87]">
          Clinical Services
        </p>
        <h1 className="mt-1 text-3xl font-bold text-[#092238]">
          Departments &amp; Services
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#415767]">
          Services listed here reflect departments confirmed by Dr. Sonagra Medical &amp;
          Surgical Centre.
        </p>
      </div>

      {departments.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {departments.map((dept) => (
            <section
              key={dept.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#dce6eb] bg-white shadow-sm"
            >
              <div>
                {dept.imageUrl && (
                  <div className="relative h-48 w-full bg-[#eef5f8]">
                    <Image
                      src={dept.imageUrl}
                      alt={dept.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h2 className="text-xl font-bold text-[#092238]">{dept.name}</h2>
                  {dept.summary && (
                    <p className="mt-1.5 text-sm text-[#415767]">{dept.summary}</p>
                  )}
                  {dept.description && (
                    <p className="mt-1.5 text-xs font-medium text-[#176b87]">{dept.description}</p>
                  )}
                  {dept.services.length > 0 && (
                    <ul className="mt-4 space-y-1.5 border-t border-[#dce6eb] pt-3 text-sm text-[#172b3a]">
                      {dept.services.map((svc) => (
                        <li key={svc.id} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#29a9a1]" />
                          <span>{svc.name}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
              <div className="flex gap-3 px-6 pb-6">
                <Link
                  href={`/appointment?department=${encodeURIComponent(dept.id)}`}
                  className="rounded-lg bg-[#092238] px-4 py-2 text-xs font-semibold text-white hover:bg-[#12445c]"
                >
                  Request Appointment
                </Link>
                <Link
                  href="/contact"
                  className="rounded-lg border border-[#dce6eb] px-4 py-2 text-xs font-semibold text-[#092238] hover:bg-[#f4f8fa]"
                >
                  Enquire
                </Link>
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#c7d6df] bg-white p-10 text-center">
          <Stethoscope className="mx-auto h-10 w-10 text-[#176b87]" />
          <h2 className="mt-3 text-lg font-bold text-[#092238]">
            Departments &amp; Services Awaiting Hospital Approval
          </h2>
        </div>
      )}
    </div>
  );
}
