export interface ThreeDAssetEntry {
  id: string;
  title: string;
  section: "hero" | "exterior" | "interior" | "medical";
  glbPath: string | null;
  posterImage: string | null;
  status: "awaiting_asset" | "optimised" | "approved";
  licenseVerified: boolean;
  notes: string;
}

/**
 * Central 3D Asset Manifest.
 * Update glbPath and licenseVerified=true only after each downloaded model
 * is audited in docs/assets/asset-register.csv.
 */
export const THREE_D_ASSET_MANIFEST: Record<string, ThreeDAssetEntry> = {
  hospitalExterior: {
    id: "hospital-exterior",
    title: "Shiv Plaza — Hospital Exterior View",
    section: "hero",
    glbPath: null, // Set to "/models/hospital/exterior/hospital.glb" once a downloaded GLB is supplied & audited
    posterImage: "/images/hospital/hospital-exterior.jpg",
    status: "awaiting_asset",
    licenseVerified: false,
    notes: "Exterior 3D massing modeled after uploaded Shiv Plaza photograph; awaiting optional GLB.",
  },
  hospitalInterior: {
    id: "hospital-interior",
    title: "2nd Floor Reception & Consultation Wing",
    section: "interior",
    glbPath: null,
    posterImage: "/images/hospital/doctors-board.jpg",
    status: "awaiting_asset",
    licenseVerified: false,
    notes: "Awaiting interior reference photographs and approved GLB model.",
  },
};

export interface FacilityHotspot {
  id: string;
  label: string;
  summary: string;
  position: [number, number, number];
  cameraTarget: [number, number, number];
  cameraPosition: [number, number, number];
}

export const CONCEPTUAL_HOTSPOTS: FacilityHotspot[] = [
  {
    id: "signage",
    label: "2nd Floor — Dr. Sonagra Centre",
    summary:
      "Located on the 2nd Floor of Shiv Plaza, Opp. Ghatkopar Telephone Exchange, L.B.S. Marg, Ghatkopar (W), Mumbai - 400086.",
    position: [0.1, 2.25, 1.82],
    cameraTarget: [0.1, 1.8, 1.2],
    cameraPosition: [0.4, 2.5, 6.2],
  },
  {
    id: "opd",
    label: "Multi-Speciality OPD Wing",
    summary:
      "20 specialist consultants across Laparoscopic Surgery, Orthopaedics, Gynaecology, E.N.T. (24 Hrs Emergency), Urology, Neurology, Oncology, and more.",
    position: [-1.7, 1.65, 1.45],
    cameraTarget: [-1.4, 1.4, 0.5],
    cameraPosition: [-4.8, 2.6, 5.2],
  },
  {
    id: "access",
    label: "L.B.S. Marg Entrance",
    summary:
      "Direct street-level access off L.B.S. Marg, Opposite Ghatkopar Telephone Exchange. Reception helpline: 022-49746070 / 80 / 90.",
    position: [1.5, 0.5, 1.75],
    cameraTarget: [1.2, 0.5, 1.0],
    cameraPosition: [4.6, 1.8, 5.4],
  },
];
