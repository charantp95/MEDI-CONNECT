"use client";

import React from "react";
import { CheckCircle2, FileCheck2, XCircle } from "lucide-react";
import { useMediConnect } from "@/lib/store/MediConnectStore";
import { AdminShell } from "@/components/admin/AdminShell";
import { GlassButton, GlassCard, VerifiedBadge } from "@/components/ui";

export default function AdminVerificationsPage() {
  const { doctors, clinics, verifyDoctor } = useMediConnect();

  const pending = doctors.filter((d) => d.verificationStatus === "pending");
  const reviewed = doctors.filter((d) => d.verificationStatus !== "pending");

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-teal-brand dark:text-[#3CCAD6]">
            Credential Audit
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
            Doctor Verification Queue
          </h1>
        </div>

        <div className="space-y-4">
          {pending.map((doc) => {
            const clinic = clinics.find((c) => c.id === doc.clinicId);
            return (
              <GlassCard key={doc.id} variant="strong" className="p-6 space-y-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h2 className="font-heading text-lg font-bold text-ink-primary">
                        {doc.fullName}
                      </h2>
                      <span className="rounded-full bg-amber-rating/15 px-2.5 py-0.5 text-xs font-semibold text-[#B45309] dark:text-amber-rating">
                        Pending Review
                      </span>
                    </div>
                    <p className="text-xs text-ink-secondary">
                      {doc.specialty} · Reg #{doc.registrationNo} · {doc.experienceYears}{" "}
                      yrs exp · {clinic?.name}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <GlassButton
                      variant="teal"
                      size="sm"
                      withHandle="check"
                      onClick={() => verifyDoctor(doc.id, "approved")}
                    >
                      Approve
                    </GlassButton>
                    <GlassButton
                      variant="glass"
                      size="sm"
                      onClick={() => verifyDoctor(doc.id, "rejected")}
                    >
                      <XCircle className="h-4 w-4 text-coral-brand" />
                      Reject
                    </GlassButton>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 text-xs">
                  <div className="glass-panel rounded-2xl p-3.5 space-y-1">
                    <p className="font-bold text-ink-primary flex items-center gap-1.5">
                      <FileCheck2 className="h-4 w-4 text-teal-brand dark:text-[#3CCAD6]" />
                      Qualifications
                    </p>
                    {doc.qualifications.map((q, i) => (
                      <p key={i} className="text-ink-secondary">
                        {q.degree} — {q.college} ({q.year})
                      </p>
                    ))}
                  </div>
                  <div className="glass-panel rounded-2xl p-3.5 space-y-1">
                    <p className="font-bold text-ink-primary">Bio &amp; Fee</p>
                    <p className="text-ink-secondary">{doc.bio}</p>
                    <p className="font-semibold text-ink-primary">
                      Fee: ₹{doc.consultationFee} · Hours: {doc.workingHours}
                    </p>
                  </div>
                </div>
              </GlassCard>
            );
          })}

          {pending.length === 0 && (
            <GlassCard className="p-8 text-center space-y-2">
              <CheckCircle2 className="mx-auto h-8 w-8 text-teal-brand" />
              <p className="font-heading text-base font-bold text-ink-primary">
                All pending doctor applications reviewed
              </p>
            </GlassCard>
          )}
        </div>

        <GlassCard className="p-6 space-y-3">
          <h2 className="font-heading text-base font-bold text-ink-primary">
            Recently Reviewed ({reviewed.length})
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {reviewed.slice(0, 6).map((doc) => (
              <div
                key={doc.id}
                className="glass-panel flex items-center justify-between rounded-2xl p-3 text-xs"
              >
                <div>
                  <p className="font-bold text-ink-primary">{doc.fullName}</p>
                  <p className="text-ink-secondary">{doc.specialty}</p>
                </div>
                {doc.verificationStatus === "approved" ? (
                  <VerifiedBadge />
                ) : (
                  <span className="rounded-full bg-coral-brand/15 px-2.5 py-0.5 font-semibold text-coral-brand">
                    Rejected
                  </span>
                )}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </AdminShell>
  );
}
