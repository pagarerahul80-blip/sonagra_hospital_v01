"use client";

import { useState } from "react";
import { CalendarCheck, CheckCircle2, AlertCircle } from "lucide-react";

interface OptionItem {
  id: string;
  name: string;
}

export default function AppointmentForm({
  departments,
  doctors,
  initialDepartmentId = "",
  initialDoctorId = "",
}: {
  departments: OptionItem[];
  doctors: OptionItem[];
  initialDepartmentId?: string;
  initialDoctorId?: string;
}) {
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [departmentId, setDepartmentId] = useState(initialDepartmentId);
  const [doctorId, setDoctorId] = useState(initialDoctorId);
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("Morning (10:00 AM - 1:00 PM)");
  const [reason, setReason] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    referenceCode: string;
    message: string;
  } | null>(null);

  const todayMin = new Date().toISOString().split("T")[0];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;

    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName,
          phone,
          email,
          departmentId,
          doctorId,
          preferredDate,
          preferredTime,
          reason,
          consentAccepted,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit appointment request. Please check your entries.");
      } else {
        setResult({
          referenceCode: data.referenceCode,
          message: data.message,
        });
      }
    } catch {
      setError("Network error while submitting request. Please call 022 4974 6070.");
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <div className="rounded-2xl border border-[#29a9a1]/40 bg-[#eef8f7] p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-[#14756f]" />
          <div>
            <h2 className="text-xl font-bold text-[#092238]">
              Appointment Request Received
            </h2>
            <p className="mt-2 text-sm text-[#172b3a]">{result.message}</p>
            <div className="mt-4 inline-block rounded-lg border border-[#29a9a1]/30 bg-white px-4 py-2">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#5e7180]">
                Request Reference ID
              </span>
              <span className="font-mono text-base font-bold text-[#092238]">
                {result.referenceCode}
              </span>
            </div>
            <p className="mt-4 text-xs text-[#415767]">
              Please note: This is a scheduling request, not a confirmed appointment. Our
              reception team will contact you to confirm your slot.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="patientName" className="block text-sm font-semibold text-[#092238]">
            Patient Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="patientName"
            type="text"
            required
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="e.g., Rajesh Sharma"
            className="mt-1.5 w-full rounded-xl border border-[#dce6eb] bg-white px-3.5 py-2.5 text-sm text-[#172b3a] focus:border-[#176b87] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-[#092238]">
            Contact Number <span className="text-red-600">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g., +91 98XXXXXXXX"
            className="mt-1.5 w-full rounded-xl border border-[#dce6eb] bg-white px-3.5 py-2.5 text-sm text-[#172b3a] focus:border-[#176b87] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-[#092238]">
            Email Address <span className="text-xs font-normal text-[#5e7180]">(Optional)</span>
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="mt-1.5 w-full rounded-xl border border-[#dce6eb] bg-white px-3.5 py-2.5 text-sm text-[#172b3a] focus:border-[#176b87] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="departmentId" className="block text-sm font-semibold text-[#092238]">
            Department <span className="text-xs font-normal text-[#5e7180]">(Optional)</span>
          </label>
          <select
            id="departmentId"
            value={departmentId}
            onChange={(e) => setDepartmentId(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#dce6eb] bg-white px-3.5 py-2.5 text-sm text-[#172b3a] focus:border-[#176b87] focus:outline-none"
          >
            <option value="">General Consultation / Reception Assist</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {doctors.length > 0 && (
        <div>
          <label htmlFor="doctorId" className="block text-sm font-semibold text-[#092238]">
            Preferred Doctor <span className="text-xs font-normal text-[#5e7180]">(Optional)</span>
          </label>
          <select
            id="doctorId"
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#dce6eb] bg-white px-3.5 py-2.5 text-sm text-[#172b3a] focus:border-[#176b87] focus:outline-none"
          >
            <option value="">Any Available Specialist</option>
            {doctors.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="preferredDate" className="block text-sm font-semibold text-[#092238]">
            Preferred Date <span className="text-red-600">*</span>
          </label>
          <input
            id="preferredDate"
            type="date"
            required
            min={todayMin}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#dce6eb] bg-white px-3.5 py-2.5 text-sm text-[#172b3a] focus:border-[#176b87] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="preferredTime" className="block text-sm font-semibold text-[#092238]">
            Preferred Time Window <span className="text-red-600">*</span>
          </label>
          <select
            id="preferredTime"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#dce6eb] bg-white px-3.5 py-2.5 text-sm text-[#172b3a] focus:border-[#176b87] focus:outline-none"
          >
            <option value="Morning (10:00 AM - 1:00 PM)">Morning (10:00 AM - 1:00 PM)</option>
            <option value="Afternoon (1:00 PM - 5:00 PM)">Afternoon (1:00 PM - 5:00 PM)</option>
            <option value="Evening (5:00 PM - 8:30 PM)">Evening (5:00 PM - 8:30 PM)</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="reason" className="block text-sm font-semibold text-[#092238]">
          Brief Reason for Visit <span className="text-xs font-normal text-[#5e7180]">(Optional — avoid sharing sensitive medical reports)</span>
        </label>
        <textarea
          id="reason"
          rows={3}
          maxLength={500}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="e.g., Routine consultation or follow-up"
          className="mt-1.5 w-full rounded-xl border border-[#dce6eb] bg-white px-3.5 py-2.5 text-sm text-[#172b3a] focus:border-[#176b87] focus:outline-none"
        />
      </div>

      <div className="rounded-xl border border-[#dce6eb] bg-[#f4f8fa] p-4">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-[#415767]">
          <input
            type="checkbox"
            checked={consentAccepted}
            onChange={(e) => setConsentAccepted(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-[#c7d6df] text-[#092238]"
          />
          <span>
            I consent to Dr. Sonagra Medical &amp; Surgical Center using my contact details to
            coordinate this appointment request. I understand that submitting this form does
            not confirm an appointment until hospital staff confirms the slot.
          </span>
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#092238] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#12445c] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        <CalendarCheck className="h-4 w-4 text-[#29a9a1]" />
        {submitting ? "Submitting Request..." : "Submit Appointment Request"}
      </button>
    </form>
  );
}
