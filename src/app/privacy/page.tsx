import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Notice",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-[#dce6eb] bg-white p-6 shadow-sm sm:p-10">
        <h1 className="text-3xl font-bold text-[#092238]">Privacy Notice</h1>
        <p className="mt-4 text-sm leading-relaxed text-[#415767]">
          Dr. Sonagra Medical &amp; Surgical Center collects only the minimum personal
          contact information required to process appointment requests and patient enquiries
          submitted through this website.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[#415767]">
          <li>Do not submit confidential clinical records or diagnostic reports via public web forms.</li>
          <li>Submitted requests are accessible only to authorized hospital staff.</li>
          <li>For data correction or deletion requests, please contact hospital administration at 022 4974 6070.</li>
        </ul>
      </div>
    </div>
  );
}
