import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import Hospital3DViewer from "@/three/Hospital3DViewer";
import { getPublishedFacilities } from "@/server/hospital-data";

export const metadata: Metadata = {
  title: "Facilities & 3D Exploration",
  description: "Explore hospital infrastructure and verified facilities at Dr. Sonagra Medical & Surgical Center.",
};

export default async function FacilitiesPage() {
  const facilities = await getPublishedFacilities();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-[#176b87]">
          Interactive Exploration
        </p>
        <h1 className="mt-1 text-3xl font-bold text-[#092238]">
          Hospital Facilities &amp; 3D Tour
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#415767]">
          Explore the interactive 3D hospital layout below. Photorealistic exterior and
          interior models will replace the conceptual preview once hospital photographs and
          approved 3D assets are supplied.
        </p>
      </div>

      <Hospital3DViewer />

      <div className="mt-12">
        <h2 className="text-2xl font-bold text-[#092238]">Verified Facilities</h2>
        {facilities.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#dce6eb] bg-white p-6 shadow-sm"
              >
                <span className="inline-block rounded-md bg-[#e7f4f3] px-2.5 py-0.5 text-xs font-semibold text-[#14756f]">
                  {item.category}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#092238]">{item.name}</h3>
                {item.description && (
                  <p className="mt-2 text-sm text-[#415767]">{item.description}</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-[#c7d6df] bg-white p-8 text-center">
            <Building2 className="mx-auto h-8 w-8 text-[#176b87]" />
            <p className="mt-3 text-sm font-medium text-[#092238]">
              Confirmed rooms, diagnostic units, and amenities will appear here once
              published from the admin dashboard.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
