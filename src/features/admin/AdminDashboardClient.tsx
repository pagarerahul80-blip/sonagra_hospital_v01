"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  CalendarClock,
  LogOut,
  MessageSquare,
  Stethoscope,
  UserPlus,
} from "lucide-react";

interface Props {
  user: { name: string; email: string; role: string };
  counts: {
    pendingAppointments: number;
    totalAppointments: number;
    openEnquiries: number;
    publishedDoctors: number;
    publishedDepartments: number;
  };
  appointments: Array<{
    id: string;
    referenceCode: string;
    patientName: string;
    phone: string;
    preferredDate: string;
    preferredTime: string;
    status: string;
    createdAt: string;
  }>;
  enquiries: Array<{
    id: string;
    referenceCode: string;
    name: string;
    phone: string;
    subject: string;
    status: string;
    createdAt: string;
  }>;
  logs: Array<{
    id: string;
    action: string;
    entityType: string;
    createdAt: string;
  }>;
  dbError: string | null;
}

export default function AdminDashboardClient({
  user,
  counts,
  appointments: initialAppointments,
  enquiries: initialEnquiries,
  logs,
  dbError,
}: Props) {
  const router = useRouter();
  const [tab, setTab] = useState<"appointments" | "enquiries" | "content" | "logs">(
    "appointments"
  );
  const [appointments, setAppointments] = useState(initialAppointments);
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [docName, setDocName] = useState("");
  const [docQuals, setDocQuals] = useState("");
  const [docSpec, setDocSpec] = useState("");
  const [docPublish, setDocPublish] = useState(false);

  async function updateAppointmentStatus(id: string, status: string) {
    const res = await fetch(`/api/admin/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status } : a))
      );
      setStatusMessage(`Appointment updated to ${status}.`);
    }
  }

  async function updateEnquiryStatus(id: string, status: string) {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
      setStatusMessage(`Enquiry updated to ${status}.`);
    }
  }

  async function createDoctor(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/doctors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: docName,
        qualifications: docQuals,
        specialisation: docSpec,
        isPublished: docPublish,
      }),
    });
    if (res.ok) {
      setDocName("");
      setDocQuals("");
      setDocSpec("");
      setDocPublish(false);
      setStatusMessage("Doctor profile saved.");
      router.refresh();
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#dce6eb] pb-5">
        <div>
          <h1 className="text-2xl font-bold text-[#092238]">
            Hospital Operations Dashboard
          </h1>
          <p className="text-xs text-[#5e7180]">
            Signed in as {user.name} ({user.role})
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-xl border border-[#dce6eb] bg-white px-4 py-2 text-xs font-semibold text-[#092238] hover:bg-[#f4f8fa]"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>

      {dbError && (
        <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          {dbError}
        </div>
      )}

      {statusMessage && (
        <div className="mt-4 rounded-xl border border-[#29a9a1]/40 bg-[#eef8f7] p-3 text-xs font-semibold text-[#092238]">
          {statusMessage}
        </div>
      )}

      {/* Summary Cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#dce6eb] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#5e7180]">
            <span>Pending Appointments</span>
            <CalendarClock className="h-4 w-4 text-[#176b87]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#092238]">
            {counts.pendingAppointments}
          </p>
          <p className="mt-1 text-xs text-[#5e7180]">Total: {counts.totalAppointments}</p>
        </div>

        <div className="rounded-2xl border border-[#dce6eb] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#5e7180]">
            <span>Open Enquiries</span>
            <MessageSquare className="h-4 w-4 text-[#176b87]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#092238]">{counts.openEnquiries}</p>
        </div>

        <div className="rounded-2xl border border-[#dce6eb] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#5e7180]">
            <span>Published Doctors</span>
            <UserPlus className="h-4 w-4 text-[#176b87]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#092238]">{counts.publishedDoctors}</p>
        </div>

        <div className="rounded-2xl border border-[#dce6eb] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#5e7180]">
            <span>Published Departments</span>
            <Stethoscope className="h-4 w-4 text-[#176b87]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#092238]">
            {counts.publishedDepartments}
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-[#dce6eb] pb-3">
        {(
          [
            ["appointments", "Appointment Requests"],
            ["enquiries", "Enquiries"],
            ["content", "Add Doctor Profile"],
            ["logs", "Activity Logs"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold ${
              tab === key
                ? "bg-[#092238] text-white"
                : "bg-white text-[#415767] hover:bg-[#eef5f8]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-6 rounded-2xl border border-[#dce6eb] bg-white p-6">
        {tab === "appointments" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#dce6eb] text-xs text-[#5e7180]">
                  <th className="py-2 pr-4">Reference</th>
                  <th className="py-2 pr-4">Patient</th>
                  <th className="py-2 pr-4">Phone</th>
                  <th className="py-2 pr-4">Preferred Slot</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {appointments.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-sm text-[#5e7180]">
                      No appointment requests recorded yet.
                    </td>
                  </tr>
                ) : (
                  appointments.map((apt) => (
                    <tr key={apt.id} className="border-b border-[#f0f4f7]">
                      <td className="py-3 pr-4 font-mono text-xs">{apt.referenceCode}</td>
                      <td className="py-3 pr-4 font-medium text-[#092238]">{apt.patientName}</td>
                      <td className="py-3 pr-4">{apt.phone}</td>
                      <td className="py-3 pr-4 text-xs">
                        {apt.preferredDate} · {apt.preferredTime}
                      </td>
                      <td className="py-3 pr-4 text-xs font-semibold">{apt.status}</td>
                      <td className="py-3">
                        <select
                          aria-label={`Update status for ${apt.referenceCode}`}
                          value={apt.status}
                          onChange={(e) => updateAppointmentStatus(apt.id, e.target.value)}
                          className="rounded-lg border border-[#dce6eb] px-2 py-1 text-xs"
                        >
                          <option value="PENDING">PENDING</option>
                          <option value="CONTACTED">CONTACTED</option>
                          <option value="CONFIRMED">CONFIRMED</option>
                          <option value="RESCHEDULED">RESCHEDULED</option>
                          <option value="CANCELLED">CANCELLED</option>
                          <option value="COMPLETED">COMPLETED</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {tab === "enquiries" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#dce6eb] text-xs text-[#5e7180]">
                  <th className="py-2 pr-4">Reference</th>
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Phone</th>
                  <th className="py-2 pr-4">Subject</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {enquiries.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-sm text-[#5e7180]">
                      No enquiries recorded yet.
                    </td>
                  </tr>
                ) : (
                  enquiries.map((enq) => (
                    <tr key={enq.id} className="border-b border-[#f0f4f7]">
                      <td className="py-3 pr-4 font-mono text-xs">{enq.referenceCode}</td>
                      <td className="py-3 pr-4 font-medium text-[#092238]">{enq.name}</td>
                      <td className="py-3 pr-4">{enq.phone}</td>
                      <td className="py-3 pr-4">{enq.subject}</td>
                      <td className="py-3 pr-4 text-xs font-semibold">{enq.status}</td>
                      <td className="py-3">
                        <select
                          aria-label={`Update enquiry ${enq.referenceCode}`}
                          value={enq.status}
                          onChange={(e) => updateEnquiryStatus(enq.id, e.target.value)}
                          className="rounded-lg border border-[#dce6eb] px-2 py-1 text-xs"
                        >
                          <option value="NEW">NEW</option>
                          <option value="IN_PROGRESS">IN_PROGRESS</option>
                          <option value="RESOLVED">RESOLVED</option>
                          <option value="CLOSED">CLOSED</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {tab === "content" && (
          <form onSubmit={createDoctor} className="max-w-lg space-y-4">
            <h2 className="text-base font-bold text-[#092238]">
              Add Verified Doctor Profile
            </h2>
            <div>
              <label className="block text-xs font-semibold text-[#092238]">Doctor Name</label>
              <input
                type="text"
                required
                value={docName}
                onChange={(e) => setDocName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#dce6eb] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#092238]">Qualifications</label>
              <input
                type="text"
                required
                value={docQuals}
                onChange={(e) => setDocQuals(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#dce6eb] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#092238]">Specialisation</label>
              <input
                type="text"
                required
                value={docSpec}
                onChange={(e) => setDocSpec(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#dce6eb] px-3 py-2 text-sm"
              />
            </div>
            <label className="flex items-center gap-2 text-xs text-[#415767]">
              <input
                type="checkbox"
                checked={docPublish}
                onChange={(e) => setDocPublish(e.target.checked)}
              />
              Publish immediately on public Doctors page
            </label>
            <button
              type="submit"
              className="rounded-xl bg-[#092238] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#12445c]"
            >
              Save Doctor Profile
            </button>
          </form>
        )}

        {tab === "logs" && (
          <div className="space-y-2">
            {logs.length === 0 ? (
              <p className="py-6 text-center text-sm text-[#5e7180]">
                No activity logs recorded yet.
              </p>
            ) : (
              logs.map((log) => (
                <div
                  key={log.id}
                  className="flex items-center justify-between rounded-lg border border-[#f0f4f7] px-3 py-2 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <Activity className="h-3.5 w-3.5 text-[#176b87]" />
                    <span className="font-semibold text-[#092238]">{log.action}</span>
                    <span className="text-[#5e7180]">({log.entityType})</span>
                  </div>
                  <span className="font-mono text-[#5e7180]">
                    {new Date(log.createdAt).toLocaleString()}
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
