import type { Metadata } from "next";
import Link from "next/link";
import { UserRoundCheck } from "lucide-react";
import { getPublishedDoctors } from "@/server/hospital-data";

export const metadata: Metadata = {
  title: "Doctors & Medical Team",
  description: "Verified medical specialists and consultants at Dr. Sonagra Medical & Surgical Center.",
};

export default async function DoctorsPage() {
  const doctors = await getPublishedDoctors();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-[#176b87]">
          Medical Team
        </p>
        <h1 className="mt-1 text-3xl font-bold text-[#092238]">
          Doctors &amp; Specialists
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#415767]">
          Only hospital-verified doctor profiles, qualifications, and confirmed consultation
          schedules are published here.
        </p>
      </div>

      {doctors.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doc) => (
            <article
              key={doc.id}
              className="flex flex-col justify-between rounded-2xl border border-[#dce6eb] bg-white p-6 shadow-sm"
            >
              <div>
                <h2 className="text-lg font-bold text-[#092238]">{doc.name}</h2>
                <p className="mt-1 text-xs font-semibold text-[#176b87]">
                  {doc.qualifications}
                </p>
                <p className="mt-2 text-sm font-medium text-[#172b3a]">
                  {doc.specialisation}
                </p>
                {doc.experienceText && (
                  <p className="mt-2 text-xs text-[#5e7180]">{doc.experienceText}</p>
                )}
                {doc.availability && (
                  <p className="mt-2 rounded-lg bg-[#f4f8fa] px-3 py-1.5 text-xs text-[#415767]">
                    Availability: {doc.availability}
                  </p>
                )}
              </div>
              <Link
                href={`/appointment?doctor=${encodeURIComponent(doc.id)}`}
                className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#092238] px-4 py-2 text-xs font-semibold text-white hover:bg-[#12445c]"
              >
                Request Appointment
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#c7d6df] bg-white p-10 text-center">
          <UserRoundCheck className="mx-auto h-10 w-10 text-[#176b87]" />
          <h2 className="mt-3 text-lg font-bold text-[#092238]">
            Doctor Profiles Awaiting Hospital Verification
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#5e7180]">
            To ensure complete accuracy, doctor names, qualifications, and consultation hours
            are added and published by authorized hospital staff via the admin portal.
          </p>
          <Link
            href="/appointment"
            className="mt-6 inline-flex rounded-xl bg-[#092238] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#12445c]"
          >
            Request General Consultation
          </Link>
        </div>
      )}
    </div>
  );
}
