import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-[#dce6eb] bg-white p-6 shadow-sm sm:p-10">
        <h1 className="text-3xl font-bold text-[#092238]">Terms of Use</h1>
        <p className="mt-4 text-sm leading-relaxed text-[#415767]">
          Information on this website is intended for general hospital discovery and
          appointment scheduling coordination. Online appointment submissions represent a
          request and are not confirmed until verified by hospital staff.
        </p>
      </div>
    </div>
  );
}
