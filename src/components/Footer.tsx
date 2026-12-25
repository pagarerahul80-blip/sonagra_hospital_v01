import Link from "next/link";
import { MapPin, Phone, ShieldCheck } from "lucide-react";

export default function Footer({
  hospitalName,
  address,
  phone,
}: {
  hospitalName: string;
  address: string;
  phone: string;
}) {
  return (
    <footer className="border-t border-[#dce6eb] bg-[#092238] text-[#e0edf2]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <h2 className="text-base font-bold text-white">{hospitalName}</h2>
          <p className="mt-3 flex items-start gap-2 text-sm text-[#b9d0dc]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#29a9a1]" />
            <span>{address}</span>
          </p>
          <p className="mt-2 flex items-center gap-2 text-sm text-[#b9d0dc]">
            <Phone className="h-4 w-4 shrink-0 text-[#29a9a1]" />
            <a href={`tel:${phone.replace(/\s+/g, "")}`} className="hover:text-white">
              {phone}
            </a>
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[#a9e4df]">
            Hospital Navigation
          </h3>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            <li><Link href="/about" className="hover:text-white">About Hospital</Link></li>
            <li><Link href="/doctors" className="hover:text-white">Doctors</Link></li>
            <li><Link href="/departments" className="hover:text-white">Departments</Link></li>
            <li><Link href="/facilities" className="hover:text-white">Facilities &amp; 3D</Link></li>
            <li><Link href="/appointment" className="hover:text-white">Appointments</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[#a9e4df]">
            Staff &amp; Governance
          </h3>
          <p className="mt-3 text-xs leading-relaxed text-[#b9d0dc]">
            Public details are managed and verified by hospital administration. Appointment
            requests submitted online are confirmed only after staff review.
          </p>
          <div className="mt-4 flex items-center gap-4 text-xs">
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3 py-1.5 font-semibold text-white hover:bg-white/10"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#29a9a1]" />
              Staff Portal
            </Link>
            <Link href="/privacy" className="text-[#b9d0dc] hover:text-white">
              Privacy Notice
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-[#9cb8c7]">
        &copy; {new Date().getFullYear()} {hospitalName}. All rights reserved.
      </div>
    </footer>
  );
}
