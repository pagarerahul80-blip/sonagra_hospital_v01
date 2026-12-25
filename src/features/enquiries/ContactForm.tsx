"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit enquiry. Please verify your inputs.");
      } else {
        setReferenceCode(data.referenceCode);
      }
    } catch {
      setError("Network error while sending enquiry. Please call 022 4974 6070.");
    } finally {
      setSubmitting(false);
    }
  }

  if (referenceCode) {
    return (
      <div className="rounded-2xl border border-[#29a9a1]/40 bg-[#eef8f7] p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#14756f]" />
          <div>
            <h3 className="text-lg font-bold text-[#092238]">Enquiry Submitted</h3>
            <p className="mt-1 text-sm text-[#415767]">
              Thank you for contacting Dr. Sonagra Medical &amp; Surgical Center. Our staff
              will review your message shortly.
            </p>
            <p className="mt-3 font-mono text-sm font-bold text-[#092238]">
              Reference: {referenceCode}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className="block text-sm font-semibold text-[#092238]">
            Your Name <span className="text-red-600">*</span>
          </label>
          <input
            id="enq-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#dce6eb] bg-white px-3.5 py-2.5 text-sm focus:border-[#176b87] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="enq-phone" className="block text-sm font-semibold text-[#092238]">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="enq-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#dce6eb] bg-white px-3.5 py-2.5 text-sm focus:border-[#176b87] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-email" className="block text-sm font-semibold text-[#092238]">
            Email <span className="text-xs font-normal text-[#5e7180]">(Optional)</span>
          </label>
          <input
            id="enq-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#dce6eb] bg-white px-3.5 py-2.5 text-sm focus:border-[#176b87] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="enq-subject" className="block text-sm font-semibold text-[#092238]">
            Subject <span className="text-red-600">*</span>
          </label>
          <input
            id="enq-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g., Consultation timing enquiry"
            className="mt-1 w-full rounded-xl border border-[#dce6eb] bg-white px-3.5 py-2.5 text-sm focus:border-[#176b87] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="enq-message" className="block text-sm font-semibold text-[#092238]">
          Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="enq-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1 w-full rounded-xl border border-[#dce6eb] bg-white px-3.5 py-2.5 text-sm focus:border-[#176b87] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 rounded-xl bg-[#092238] px-5 py-3 text-sm font-semibold text-white hover:bg-[#12445c] disabled:opacity-60"
      >
        <Send className="h-4 w-4 text-[#29a9a1]" />
        {submitting ? "Sending..." : "Send Enquiry"}
      </button>
    </form>
  );
}
