"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Phone, X, CalendarCheck } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/doctors", label: "Doctors" },
  { href: "/departments", label: "Departments" },
  { href: "/facilities", label: "Facilities" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar({
  hospitalName,
  phone,
}: {
  hospitalName: string;
  phone: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#dce6eb] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#092238] text-white font-bold text-sm">
            DS
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-bold text-[#092238] sm:text-base">
              {hospitalName}
            </span>
            <span className="block text-[11px] font-medium text-[#5e7180]">
              Ghatkopar West, Mumbai
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#415767] transition-colors hover:text-[#092238]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#dce6eb] px-3 py-2 text-xs font-semibold text-[#092238] hover:bg-[#f4f8fa]"
          >
            <Phone className="h-3.5 w-3.5 text-[#176b87]" />
            {phone}
          </a>
          <Link
            href="/appointment"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#092238] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#12445c]"
          >
            <CalendarCheck className="h-3.5 w-3.5 text-[#29a9a1]" />
            Request Appointment
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="inline-flex items-center justify-center rounded-lg border border-[#dce6eb] p-2 text-[#092238] lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#dce6eb] bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#172b3a] hover:bg-[#f4f8fa]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#dce6eb] pt-3">
              <a
                href={`tel:${phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#dce6eb] px-4 py-2.5 text-sm font-semibold text-[#092238]"
              >
                <Phone className="h-4 w-4 text-[#176b87]" />
                Call {phone}
              </a>
              <Link
                href="/appointment"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#092238] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <CalendarCheck className="h-4 w-4 text-[#29a9a1]" />
                Request Appointment
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
