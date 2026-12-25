"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Building2, Compass, RotateCcw, Sparkles } from "lucide-react";
import { CONCEPTUAL_HOTSPOTS, type FacilityHotspot } from "./asset-manifest";

const LazyHospitalScene = dynamic(() => import("./HospitalScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#eef5f8] text-[#172b3a]">
      <Building2 className="mb-3 h-10 w-10 animate-pulse text-[#176b87]" />
      <p className="text-sm font-medium">Loading interactive 3D hospital exterior...</p>
    </div>
  ),
});

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export default function Hospital3DViewer() {
  const [webglSupported, setWebglSupported] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<FacilityHotspot | null>(null);
  const [viewMode, setViewMode] = useState<"3d" | "photo">("3d");

  useEffect(() => {
    setWebglSupported(detectWebGLSupport());
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  const showPhotoFallback = !webglSupported || viewMode === "photo";

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#dce6eb] bg-[#eef5f8] shadow-lg">
      {/* Top Status & Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dce6eb] bg-white/90 px-4 py-2.5 backdrop-blur">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#092238]">
          <Sparkles className="h-4 w-4 text-[#29a9a1]" />
          <span>Shiv Plaza Exterior — Interactive 3D &amp; Real Photo View</span>
        </div>
        <div className="flex items-center gap-2">
          {activeHotspot && (
            <button
              type="button"
              onClick={() => setActiveHotspot(null)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#dce6eb] bg-white px-2.5 py-1 text-xs font-medium text-[#172b3a] hover:bg-[#f4f8fa]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset View
            </button>
          )}
          {webglSupported && (
            <button
              type="button"
              onClick={() => setViewMode(viewMode === "3d" ? "photo" : "3d")}
              className="inline-flex items-center gap-1 rounded-lg border border-[#dce6eb] bg-white px-2.5 py-1 text-xs font-medium text-[#172b3a] hover:bg-[#f4f8fa]"
            >
              <Compass className="h-3.5 w-3.5" />
              {viewMode === "3d" ? "Real Photo" : "3D Model"}
            </button>
          )}
        </div>
      </div>

      {/* 3D Viewport or Real Exterior Photo */}
      <div className="relative h-[380px] w-full sm:h-[440px]">
        {showPhotoFallback ? (
          <div className="relative h-full w-full bg-[#092238]">
            <Image
              src="/images/hospital/hospital-exterior.jpg"
              alt="Dr. Sonagra Medical & Surgical Centre exterior at Shiv Plaza, Ghatkopar West"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#092238]/90 via-[#092238]/50 to-transparent p-4 text-white">
              <p className="text-xs font-semibold text-[#a9e4df]">
                Actual Hospital Exterior Photograph
              </p>
              <p className="text-sm font-bold">
                Shiv Plaza, 2nd Floor, L.B.S. Marg, Ghatkopar (W)
              </p>
            </div>
          </div>
        ) : (
          <LazyHospitalScene
            activeHotspot={activeHotspot}
            onSelectHotspot={setActiveHotspot}
            reducedMotion={reducedMotion}
          />
        )}

        {/* Active Hotspot Info Card */}
        {activeHotspot && (
          <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-[#dce6eb] bg-white/95 p-3.5 shadow-lg backdrop-blur sm:left-4 sm:right-auto sm:max-w-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#176b87]">
                  Hospital Zone
                </p>
                <h4 className="text-sm font-bold text-[#092238]">{activeHotspot.label}</h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveHotspot(null)}
                className="text-xs font-semibold text-[#5e7180] hover:text-[#092238]"
              >
                Close
              </button>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#415767]">
              {activeHotspot.summary}
            </p>
          </div>
        )}
      </div>

      {/* Quick Zone Selector */}
      <div className="flex flex-wrap items-center gap-2 border-t border-[#dce6eb] bg-white px-4 py-2.5">
        <span className="text-xs font-semibold text-[#5e7180]">Explore zones:</span>
        {CONCEPTUAL_HOTSPOTS.map((spot) => (
          <button
            key={spot.id}
            type="button"
            onClick={() => {
              setViewMode("3d");
              setActiveHotspot(spot);
            }}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              activeHotspot?.id === spot.id
                ? "bg-[#092238] text-white"
                : "bg-[#f4f8fa] text-[#172b3a] hover:bg-[#dce6eb]"
            }`}
          >
            {spot.label}
          </button>
        ))}
      </div>
    </div>
  );
}
