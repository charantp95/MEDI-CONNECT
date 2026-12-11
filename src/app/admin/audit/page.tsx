"use client";

import React from "react";
import { Calendar, FileSearch } from "lucide-react";
import { useMediConnect } from "@/lib/store/MediConnectStore";
import { AdminShell } from "@/components/admin/AdminShell";
import { GlassCard } from "@/components/ui";

export default function AdminAuditPage() {
  const { auditLogs, appointments, doctors } = useMediConnect();

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-teal-brand dark:text-[#3CCAD6]">
            Compliance &amp; Investigation
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
            Admin Audit Log &amp; Retained Bookings
          </h1>
        </div>

        <GlassCard variant="strong" className="p-6 space-y-4">
          <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-ink-primary">
            <FileSearch className="h-5 w-5 text-teal-brand dark:text-[#3CCAD6]" />
            Action Audit Trail ({auditLogs.length})
          </h2>
          <div className="space-y-2.5">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="glass-panel flex flex-col gap-1 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between text-xs"
              >
                <div>
                  <span className="rounded-full bg-teal-brand/12 px-2.5 py-0.5 font-bold text-teal-brand dark:text-[#3CCAD6]">
                    {log.action}
                  </span>{" "}
                  <strong className="ml-1 text-ink-primary">{log.target}</strong>
                  <p className="mt-1 text-ink-secondary">{log.details}</p>
                </div>
                <span className="text-ink-secondary shrink-0">
                  {log.adminName} · {log.createdAt}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6 space-y-4">
          <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-ink-primary">
            <Calendar className="h-5 w-5 text-coral-brand" />
            Retained Booking Records ({appointments.length})
          </h2>
          <div className="space-y-2">
            {appointments.map((apt) => {
              const doc = doctors.find((d) => d.id === apt.doctorId);
              return (
                <div
                  key={apt.id}
                  className="glass-panel flex flex-wrap items-center justify-between gap-2 rounded-2xl px-4 py-3 text-xs"
                >
                  <div>
                    <p className="font-bold text-ink-primary">
                      {apt.patientName} ({apt.age}y) → {doc?.fullName}
                    </p>
                    <p className="text-ink-secondary">
                      {apt.preferredDate} · {apt.visitType} · ₹{apt.fee} ·{" "}
                      {apt.paymentStatus || "unpaid"}
                      {apt.transactionId ? ` (${apt.transactionId})` : ""} ·{" "}
                      {apt.symptoms}
                    </p>
                  </div>
                  <span className="rounded-full bg-white/60 px-2.5 py-0.5 font-semibold text-ink-primary dark:bg-white/10">
                    {apt.status}
                  </span>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>
    </AdminShell>
  );
}
