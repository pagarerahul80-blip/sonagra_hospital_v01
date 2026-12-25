import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import Hospital3DViewer from "@/three/Hospital3DViewer";
import {
  getPublicHospitalSettings,
  getPublishedDepartments,
  getPublishedFacilities,
} from "@/server/hospital-data";

export default async function HomePage() {
  const [settings, departments, facilities] = await Promise.all([
    getPublicHospitalSettings(),
    getPublishedDepartments(),
    getPublishedFacilities(),
  ]);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#071b2b] via-[#092238] to-[#12445c] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="relative flex min-h-[430px] flex-col justify-end overflow-hidden rounded-2xl border border-white/10 p-5 sm:min-h-[500px] sm:p-8 lg:col-span-6">
            {/* Solid, Prominent Doctors Team Visual Behind Hero Text */}
            <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-2xl">
              <Image
                src="/images/hospital/hero-doctors-team.jpg"
                alt="Doctors and surgical team at Dr. Sonagra Medical & Surgical Centre"
                fill
                priority
                className="scale-105 object-cover object-top opacity-100"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071b2b] via-[#071b2b]/75 via-45% to-transparent" />
            </div>

            <div className="relative z-10 pt-36 sm:pt-44">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#071b2b]/70 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#a9e4df] backdrop-blur-sm">
                <ShieldCheck className="h-3.5 w-3.5" />
                Ghatkopar West, Mumbai
              </span>
              <h1 className="mt-3 text-2xl font-bold tracking-tight text-white drop-shadow-md sm:text-3xl lg:text-4xl">
                {settings.hospitalName}
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#e5f2f7] sm:text-base">
                {settings.tagline}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/appointment"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#29a9a1] px-4 py-2.5 text-xs font-semibold text-[#071b2b] shadow-lg transition hover:bg-[#34bfb6] sm:text-sm"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Request Appointment
                </Link>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-[#071b2b]/75 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/15 sm:text-sm"
                >
                  <Phone className="h-4 w-4 text-[#a9e4df]" />
                  Call {settings.phone}
                </a>
              </div>

              <div className="mt-5 flex items-start gap-2 text-xs text-[#d3e4ec] sm:text-sm">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#29a9a1]" />
                <span>{settings.address}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Hospital3DViewer />
          </div>
        </div>
      </section>

      {/* Hospital Introduction */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-2xl border border-[#dce6eb] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#176b87]">
              About the Center
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#092238] sm:text-3xl">
              Accessible Medical &amp; Surgical Care in Ghatkopar West
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#415767] sm:text-base">
              {settings.hospitalName} serves patients and families in Ghatkopar West and
              surrounding Mumbai neighbourhoods. All public clinical profiles, department
              schedules, and facility details on this platform are published strictly after
              hospital administration verification.
            </p>
            <Link
              href="/about"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#176b87] hover:text-[#092238]"
            >
              Read more about our center
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="flex flex-col justify-between rounded-xl border border-[#dce6eb] bg-[#f4f8fa] p-5">
            <div>
              <h3 className="text-sm font-bold text-[#092238]">Patient Care Desk</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#415767]">
                {settings.emergencyNotice}
              </p>
            </div>
            <div className="mt-5 space-y-2">
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#092238] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#12445c]"
              >
                <Phone className="h-3.5 w-3.5 text-[#29a9a1]" />
                {settings.phone}
              </a>
              <Link
                href="/contact"
                className="flex w-full items-center justify-center rounded-lg border border-[#dce6eb] bg-white px-4 py-2.5 text-xs font-semibold text-[#092238] hover:bg-[#eef5f8]"
              >
                Directions &amp; Enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Departments & Services Overview */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#176b87]">
              Clinical Care
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#092238]">
              Departments &amp; Services
            </h2>
          </div>
          <Link
            href="/departments"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#176b87] hover:text-[#092238]"
          >
            View all departments <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {departments.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {departments.slice(0, 6).map((dept) => (
              <Link
                key={dept.id}
                href={`/departments`}
                className="group overflow-hidden rounded-2xl border border-[#dce6eb] bg-white shadow-sm transition hover:border-[#29a9a1]"
              >
                {dept.imageUrl ? (
                  <div className="relative h-44 w-full bg-[#eef5f8]">
                    <Image
                      src={dept.imageUrl}
                      alt={dept.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                ) : null}
                <div className="p-6">
                  <div className="flex items-center gap-2">
                    <Stethoscope className="h-5 w-5 text-[#176b87]" />
                    <h3 className="text-lg font-bold text-[#092238]">{dept.name}</h3>
                  </div>
                  {dept.summary && (
                    <p className="mt-2 text-sm text-[#415767]">{dept.summary}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-[#c7d6df] bg-white p-8 text-center">
            <Stethoscope className="mx-auto h-8 w-8 text-[#176b87]" />
            <h3 className="mt-3 text-base font-semibold text-[#092238]">
              Department Directory Awaiting Hospital Confirmation
            </h3>
            <p className="mx-auto mt-1 max-w-xl text-sm text-[#5e7180]">
              Verified departments and medical services will appear here once published by
              the hospital administrator in the staff dashboard.
            </p>
          </div>
        )}
      </section>

      {/* Facilities Overview */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#176b87]">
              Infrastructure
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#092238]">
              Hospital Facilities
            </h2>
          </div>
          <Link
            href="/facilities"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#176b87] hover:text-[#092238]"
          >
            Explore facilities &amp; 3D view <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {facilities.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.slice(0, 6).map((facility) => (
              <div
                key={facility.id}
                className="rounded-2xl border border-[#dce6eb] bg-white p-6 shadow-sm"
              >
                <span className="inline-block rounded-md bg-[#e7f4f3] px-2.5 py-0.5 text-xs font-semibold text-[#14756f]">
                  {facility.category}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#092238]">{facility.name}</h3>
                {facility.description && (
                  <p className="mt-2 text-sm text-[#415767]">{facility.description}</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-[#c7d6df] bg-white p-8 text-center">
            <Building2 className="mx-auto h-8 w-8 text-[#176b87]" />
            <h3 className="mt-3 text-base font-semibold text-[#092238]">
              Facility Details Awaiting Hospital Verification
            </h3>
            <p className="mx-auto mt-1 max-w-xl text-sm text-[#5e7180]">
              Rooms, diagnostic capabilities, and hospital photographs will be displayed here
              after official verification.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
