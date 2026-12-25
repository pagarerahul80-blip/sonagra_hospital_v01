import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Building2, HeartHandshake, ShieldCheck } from "lucide-react";
import { getPublicHospitalSettings } from "@/server/hospital-data";

export const metadata: Metadata = {
  title: "About Hospital",
  description: "Learn about Dr. Sonagra Medical & Surgical Centre in Ghatkopar West, Mumbai.",
};

export default async function AboutPage() {
  const settings = await getPublicHospitalSettings();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-[#dce6eb] bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-bold uppercase tracking-widest text-[#176b87]">
          About Our Centre
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#092238] sm:text-4xl">
          {settings.hospitalName}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#415767]">
          Located at {settings.address}, {settings.hospitalName} provides multi-speciality
          medical and surgical care for patients in Ghatkopar West and neighbouring Mumbai
          communities.
        </p>

        {/* Official Hospital Photographs */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="overflow-hidden rounded-xl border border-[#dce6eb] bg-[#f4f8fa]">
            <div className="relative h-56 w-full">
              <Image
                src="/images/hospital/hospital-exterior.jpg"
                alt="Dr. Sonagra Medical & Surgical Centre exterior at Shiv Plaza"
                fill
                className="object-cover"
              />
            </div>
            <p className="p-3 text-xs font-semibold text-[#092238]">
              Hospital Exterior — Shiv Plaza, L.B.S. Marg
            </p>
          </div>
          <div className="overflow-hidden rounded-xl border border-[#dce6eb] bg-[#f4f8fa]">
            <div className="relative h-56 w-full">
              <Image
                src="/images/hospital/hospital-signboard.jpg"
                alt="Dr. Sonagra Medical & Surgical Centre official signboard"
                fill
                className="object-cover"
              />
            </div>
            <p className="p-3 text-xs font-semibold text-[#092238]">
              Official Hospital Signboard &amp; Emblem
            </p>
          </div>
          <div className="overflow-hidden rounded-xl border border-[#dce6eb] bg-[#f4f8fa]">
            <div className="relative h-56 w-full">
              <Image
                src="/images/hospital/doctors-board.jpg"
                alt="Consultant Specialists & OPD Timings Board"
                fill
                className="object-cover"
              />
            </div>
            <p className="p-3 text-xs font-semibold text-[#092238]">
              Consultant Specialists &amp; OPD Timings Board
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-[#dce6eb] bg-[#f4f8fa] p-6">
            <HeartHandshake className="h-6 w-6 text-[#176b87]" />
            <h2 className="mt-3 text-lg font-bold text-[#092238]">Patient-First Care</h2>
            <p className="mt-2 text-sm text-[#415767]">
              Clear communication, respectful patient support, and transparent appointment
              coordination across 16 clinical specialities.
            </p>
          </div>
          <div className="rounded-xl border border-[#dce6eb] bg-[#f4f8fa] p-6">
            <Building2 className="h-6 w-6 text-[#176b87]" />
            <h2 className="mt-3 text-lg font-bold text-[#092238]">Accessible Location</h2>
            <p className="mt-2 text-sm text-[#415767]">
              Conveniently situated on the 2nd Floor of Shiv Plaza, Opposite Ghatkopar
              Telephone Exchange, L.B.S. Marg.
            </p>
          </div>
          <div className="rounded-xl border border-[#dce6eb] bg-[#f4f8fa] p-6">
            <ShieldCheck className="h-6 w-6 text-[#176b87]" />
            <h2 className="mt-3 text-lg font-bold text-[#092238]">Clinical Governance</h2>
            <p className="mt-2 text-sm text-[#415767]">
              All doctor profiles, qualifications, and consultation timings are published
              directly from verified hospital records.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/doctors"
            className="rounded-xl bg-[#092238] px-5 py-3 text-sm font-semibold text-white hover:bg-[#12445c]"
          >
            View All 20 Specialists
          </Link>
          <Link
            href="/appointment"
            className="rounded-xl border border-[#dce6eb] px-5 py-3 text-sm font-semibold text-[#092238] hover:bg-[#f4f8fa]"
          >
            Request an Appointment
          </Link>
        </div>
      </div>
    </div>
  );
}
