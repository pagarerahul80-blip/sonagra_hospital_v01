import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import ContactForm from "@/features/enquiries/ContactForm";
import { getPublicHospitalSettings } from "@/server/hospital-data";

export const metadata: Metadata = {
  title: "Contact & Directions",
  description: "Address, phone number, directions, and enquiry form for Dr. Sonagra Medical & Surgical Center.",
};

export default async function ContactPage() {
  const settings = await getPublicHospitalSettings();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-[#176b87]">
          Get in Touch
        </p>
        <h1 className="mt-1 text-3xl font-bold text-[#092238]">
          Contact &amp; Directions
        </h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#dce6eb] bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#092238]">Hospital Details</h2>
            <div className="mt-4 space-y-4 text-sm text-[#415767]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#176b87]" />
                <div>
                  <p className="font-semibold text-[#092238]">Address</p>
                  <p className="mt-0.5">{settings.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#176b87]" />
                <div>
                  <p className="font-semibold text-[#092238]">Phone</p>
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                    className="mt-0.5 inline-block font-semibold text-[#176b87] hover:underline"
                  >
                    {settings.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#176b87]" />
                <div>
                  <p className="font-semibold text-[#092238]">Operating Hours</p>
                  <p className="mt-0.5">{settings.operatingHours.note}</p>
                </div>
              </div>
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${settings.mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center rounded-xl border border-[#dce6eb] bg-[#f4f8fa] px-4 py-2.5 text-sm font-semibold text-[#092238] hover:bg-[#e7f1f5]"
            >
              Open Directions in Google Maps
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#dce6eb] bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-[#092238]">Send an Enquiry</h2>
            <p className="mt-1 text-sm text-[#415767]">
              Have a question about consultations, visiting hours, or facilities? Send us a
              message below.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
