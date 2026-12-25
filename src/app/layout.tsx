import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getPublicHospitalSettings } from "@/server/hospital-data";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dr. Sonagra Medical & Surgical Center | Ghatkopar West, Mumbai",
    template: "%s | Dr. Sonagra Medical & Surgical Center",
  },
  description:
    "Official digital platform for Dr. Sonagra Medical & Surgical Center, Ghatkopar West, Mumbai. Explore hospital facilities, request appointments, and connect with our care desk.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getPublicHospitalSettings();

  return (
    <html lang="en" className={jakarta.variable}>
      <body className="min-h-screen flex flex-col font-sans antialiased bg-[#f4f8fa] text-[#172b3a]">
        <Navbar hospitalName={settings.hospitalName} phone={settings.phone} />
        <main className="flex-1">{children}</main>
        <Footer
          hospitalName={settings.hospitalName}
          address={settings.address}
          phone={settings.phone}
        />
      </body>
    </html>
  );
}
