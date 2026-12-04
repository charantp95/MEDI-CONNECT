"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Building2, Calendar, Star, Video } from "lucide-react";
import { useMediConnect } from "@/lib/store/MediConnectStore";
import { PatientShell } from "@/components/patient/PatientShell";
import { StatusTimeline } from "@/components/patient/StatusTimeline";
import { GlassButton, GlassCard } from "@/components/ui";

export default function PatientAppointmentsPage() {
  const {
    appointments,
    doctors,
    clinics,
    updateAppointmentStatus,
    addReview,
    patientProfile,
  } = useMediConnect();

  const [ratingTargetId, setRatingTargetId] = useState<string | null>(null);
  const [stars, setStars] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmitReview = (appointmentId: string, doctorId: string) => {
    if (!comment.trim()) return;
    addReview(
      {
        doctorId,
        patientName: patientProfile.fullName,
        rating: stars,
        comment: comment.trim(),
      },
      appointmentId
    );
    setRatingTargetId(null);
    setComment("");
    setStars(5);
  };

  return (
    <PatientShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-brand dark:text-[#3CCAD6]">
              Live Status Tracker
            </p>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
              My Appointments
            </h1>
          </div>
          <Link href="/patient/discover">
            <GlassButton variant="coral" size="md" withHandle="arrow">
              Book New Visit
            </GlassButton>
          </Link>
        </div>

        <div className="space-y-4">
          {appointments.map((apt) => {
            const doc = doctors.find((d) => d.id === apt.doctorId);
            const clinic = clinics.find((c) => c.id === apt.clinicId);
            const canCancel = apt.status === "pending" || apt.status === "scheduled";
            const canRate = apt.status === "completed" && !apt.rated;

            return (
              <GlassCard key={apt.id} variant="strong" className="p-5 sm:p-6 space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-heading text-lg font-bold text-ink-primary">
                        {doc?.fullName ?? "Doctor"}
                      </h2>
                      <span className="rounded-full bg-teal-brand/12 px-2.5 py-0.5 text-xs font-semibold text-teal-brand dark:text-[#3CCAD6]">
                        {doc?.specialty}
                      </span>
                      <span className="glass-panel inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary">
                        {apt.visitType === "virtual" ? (
                          <Video className="h-3 w-3" />
                        ) : (
                          <Building2 className="h-3 w-3" />
                        )}
                        {apt.visitType === "virtual" ? "Virtual" : "In-Clinic"}
                      </span>
                    </div>
                    <p className="text-xs text-ink-secondary">
                      {clinic?.name} · Preferred Date:{" "}
                      <strong className="text-ink-primary">{apt.preferredDate}</strong> · Fee: ₹
                      {apt.fee}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {canCancel && (
                      <GlassButton
                        variant="glass"
                        size="sm"
                        onClick={() => updateAppointmentStatus(apt.id, "cancelled")}
                      >
                        Cancel
                      </GlassButton>
                    )}
                    {canRate && (
                      <GlassButton
                        variant="coral"
                        size="sm"
                        onClick={() => setRatingTargetId(apt.id)}
                      >
                        Rate Visit
                      </GlassButton>
                    )}
                    {apt.rated && (
                      <span className="rounded-full bg-mint-verified px-3 py-1 text-xs font-semibold text-[#0A5C64]">
                        Rated ★
                      </span>
                    )}
                  </div>
                </div>

                <p className="glass-panel rounded-2xl px-4 py-2.5 text-xs text-ink-secondary">
                  <strong className="text-ink-primary">Symptoms:</strong> {apt.symptoms}
                  {apt.reportName ? ` · Report: ${apt.reportName}` : ""}
                </p>

                <StatusTimeline
                  status={apt.status}
                  scheduledAt={apt.scheduledAt}
                  rejectionReason={apt.rejectionReason}
                />

                {/* Post-visit rating form */}
                {ratingTargetId === apt.id && doc && (
                  <div className="glass-panel rounded-2xl p-4 space-y-3 border border-amber-rating/30">
                    <p className="text-xs font-bold text-ink-primary">
                      Rate your experience with {doc.fullName}
                    </p>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setStars(n)}
                          aria-label={`Rate ${n} stars`}
                          className="p-1"
                        >
                          <Star
                            className={`h-6 w-6 ${
                              n <= stars
                                ? "fill-amber-rating text-amber-rating"
                                : "text-ink-secondary/40"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <textarea
                      rows={2}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Share helpful feedback for other patients..."
                      className="glass-panel w-full rounded-xl p-2.5 text-xs text-ink-primary focus:outline-none"
                    />
                    <div className="flex justify-end gap-2">
                      <GlassButton
                        variant="ghost"
                        size="sm"
                        onClick={() => setRatingTargetId(null)}
                      >
                        Cancel
                      </GlassButton>
                      <GlassButton
                        variant="teal"
                        size="sm"
                        onClick={() => handleSubmitReview(apt.id, doc.id)}
                      >
                        Submit Review
                      </GlassButton>
                    </div>
                  </div>
                )}
              </GlassCard>
            );
          })}

          {appointments.length === 0 && (
            <GlassCard className="p-10 text-center space-y-2">
              <Calendar className="mx-auto h-8 w-8 text-teal-brand" />
              <p className="font-heading text-lg font-bold text-ink-primary">
                No appointments yet
              </p>
            </GlassCard>
          )}
        </div>
      </div>
    </PatientShell>
  );
}
