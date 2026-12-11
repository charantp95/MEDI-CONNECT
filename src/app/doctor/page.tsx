"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Camera,
  CheckCircle2,
  Clock,
  FileText,
  Star,
  Users,
  Video,
  XCircle,
} from "lucide-react";
import { useMediConnect } from "@/lib/store/MediConnectStore";
import { DoctorShell } from "@/components/doctor/DoctorShell";
import { SlotPicker } from "@/components/doctor/SlotPicker";
import { GlassButton, GlassCard, StatCard } from "@/components/ui";

export default function DoctorDashboardPage() {
  const {
    doctors,
    appointments,
    reviews,
    updateAppointmentStatus,
    updateDoctorProfile,
  } = useMediConnect();
  const activeDoctor = doctors[0];
  const docReviews = reviews.filter((r) => r.doctorId === activeDoctor.id);

  const [tab, setTab] = useState<"incoming" | "scheduled" | "completed">("incoming");
  const [acceptingId, setAcceptingId] = useState<string | null>(null);
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateDoctorProfile(activeDoctor.id, { photoUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  // Show incoming requests across demo + doctor's own queue so testing is effortless
  const incoming = appointments.filter((a) => a.status === "pending");
  const scheduled = appointments.filter(
    (a) => a.status === "scheduled" || a.status === "accepted"
  );
  const completed = appointments.filter(
    (a) => a.status === "completed" || a.status === "rejected"
  );

  const visibleList =
    tab === "incoming" ? incoming : tab === "scheduled" ? scheduled : completed;

  return (
    <DoctorShell>
      {/* Glass Bento Overview */}
      <div className="grid gap-6 lg:grid-cols-12">
        <GlassCard variant="strong" radius="lg" className="p-6 sm:p-8 lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {/* Doctor Photo Upload */}
              <label className="group relative flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-[20px] bg-gradient-to-br from-[#0E7C86] to-[#0A5C64] text-lg font-bold text-white shadow-md">
                {activeDoctor.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeDoctor.photoUrl}
                    alt={activeDoctor.fullName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span>{activeDoctor.initials}</span>
                )}
                <span className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity group-hover:opacity-100">
                  <Camera className="h-5 w-5 text-white" />
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  aria-label="Upload doctor photo"
                  className="hidden"
                />
              </label>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-teal-brand dark:text-[#3CCAD6]">
                  Doctor Command Center
                </p>
                <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
                  Welcome, {activeDoctor.fullName}
                </h1>
                <p className="mt-1 text-xs text-ink-secondary">
                  {activeDoctor.specialty} · {activeDoctor.workingHours} · Click photo
                  to update
                </p>
              </div>
            </div>

            <Link href="/doctor/register">
              <GlassButton variant="teal" size="sm">
                Submit / Update Credentials
              </GlassButton>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-1">
            <div className="glass-panel rounded-2xl p-3.5">
              <p className="text-[11px] text-ink-secondary">Pending Requests</p>
              <p className="font-heading text-2xl font-extrabold text-coral-brand">
                {incoming.length}
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-3.5">
              <p className="text-[11px] text-ink-secondary">Scheduled Visits</p>
              <p className="font-heading text-2xl font-extrabold text-teal-brand dark:text-[#3CCAD6]">
                {scheduled.length}
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-3.5">
              <p className="text-[11px] text-ink-secondary">Avg Rating</p>
              <p className="font-heading text-2xl font-extrabold text-amber-rating">
                {activeDoctor.avgRating}★
              </p>
            </div>
          </div>
        </GlassCard>

        <div className="grid grid-cols-2 gap-4 lg:col-span-5">
          <StatCard
            label="Patients Served"
            value="1,284"
            accent="teal"
            chartType="bars"
            icon={<Users className="h-4 w-4" />}
          />
          <StatCard
            label="Consult Earnings"
            value="₹84.5k"
            accent="coral"
            chartType="line"
            icon={<Calendar className="h-4 w-4" />}
          />
        </div>
      </div>

      {/* Appointment Queue Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "incoming", label: `Incoming Requests (${incoming.length})` },
            { id: "scheduled", label: `Today & Upcoming (${scheduled.length})` },
            { id: "completed", label: `Completed History (${completed.length})` },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`focus-ring rounded-full px-4 py-2 text-xs font-semibold transition-all ${
              tab === t.id
                ? "bg-teal-brand text-white shadow-md"
                : "glass-panel text-ink-secondary hover:text-ink-primary"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {visibleList.map((apt) => (
          <GlassCard key={apt.id} variant="strong" className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-heading text-lg font-bold text-ink-primary">
                    {apt.patientName}
                  </h2>
                  <span className="glass-panel rounded-full px-2.5 py-0.5 text-xs font-semibold text-ink-secondary">
                    {apt.age} yrs · {apt.gender}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-teal-brand/12 px-2.5 py-0.5 text-xs font-semibold text-teal-brand dark:text-[#3CCAD6]">
                    {apt.visitType === "virtual" && <Video className="h-3 w-3" />}
                    {apt.visitType === "virtual" ? "Virtual" : "In-Clinic"}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      apt.paymentStatus === "paid"
                        ? "bg-mint-verified text-[#0A5C64]"
                        : apt.paymentStatus === "pay_at_clinic"
                          ? "bg-amber-rating/15 text-[#B45309] dark:text-amber-rating"
                          : "bg-coral-brand/15 text-coral-brand"
                    }`}
                  >
                    {apt.paymentStatus === "paid"
                      ? `Paid ₹${apt.fee}`
                      : apt.paymentStatus === "pay_at_clinic"
                        ? "Pay in Clinic"
                        : "Unpaid"}
                  </span>
                </div>
                <p className="text-xs text-ink-secondary">
                  Preferred Date: <strong className="text-ink-primary">{apt.preferredDate}</strong>
                  {apt.scheduledAt && (
                    <>
                      {" "}
                      · Confirmed Slot:{" "}
                      <strong className="text-teal-brand dark:text-[#3CCAD6]">
                        {apt.scheduledAt}
                      </strong>
                    </>
                  )}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {apt.status === "pending" && (
                  <>
                    <GlassButton
                      variant="coral"
                      size="sm"
                      withHandle="check"
                      onClick={() => {
                        setRejectingId(null);
                        setAcceptingId(apt.id);
                      }}
                    >
                      Accept &amp; Pick Slot
                    </GlassButton>
                    <GlassButton
                      variant="glass"
                      size="sm"
                      onClick={() => {
                        setAcceptingId(null);
                        setRejectingId(apt.id);
                      }}
                    >
                      <XCircle className="h-4 w-4 text-coral-brand" />
                      Reject
                    </GlassButton>
                  </>
                )}

                {apt.status === "scheduled" && (
                  <GlassButton
                    variant="teal"
                    size="sm"
                    onClick={() => updateAppointmentStatus(apt.id, "completed")}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Mark Completed
                  </GlassButton>
                )}

                {apt.status === "completed" && (
                  <span className="rounded-full bg-mint-verified px-3 py-1 text-xs font-semibold text-[#0A5C64]">
                    Completed
                  </span>
                )}
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-3.5 text-xs text-ink-secondary space-y-1">
              <p>
                <strong className="text-ink-primary">Symptoms:</strong> {apt.symptoms}
              </p>
              {apt.existingConditions && (
                <p>
                  <strong className="text-ink-primary">Existing Conditions:</strong>{" "}
                  {apt.existingConditions}
                </p>
              )}
              {apt.reportName && (
                <p className="inline-flex items-center gap-1 font-semibold text-teal-brand dark:text-[#3CCAD6]">
                  <FileText className="h-3.5 w-3.5" />
                  Attached Report: {apt.reportName}
                </p>
              )}
            </div>

            {acceptingId === apt.id && (
              <SlotPicker
                defaultDate={apt.preferredDate}
                onCancel={() => setAcceptingId(null)}
                onConfirm={(scheduledAt) => {
                  updateAppointmentStatus(apt.id, "scheduled", scheduledAt);
                  setAcceptingId(null);
                }}
              />
            )}

            {rejectingId === apt.id && (
              <div className="glass-panel rounded-2xl p-4 space-y-3 border border-coral-brand/30">
                <p className="text-xs font-bold text-ink-primary">
                  Reason for declining (sent to patient)
                </p>
                <input
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="e.g., Unavailable on requested date — please reschedule"
                  className="glass-panel w-full rounded-xl px-3 py-2 text-xs text-ink-primary focus:outline-none"
                />
                <div className="flex justify-end gap-2">
                  <GlassButton
                    variant="ghost"
                    size="sm"
                    onClick={() => setRejectingId(null)}
                  >
                    Cancel
                  </GlassButton>
                  <GlassButton
                    variant="coral"
                    size="sm"
                    onClick={() => {
                      updateAppointmentStatus(
                        apt.id,
                        "rejected",
                        undefined,
                        rejectReason || "Slot unavailable"
                      );
                      setRejectingId(null);
                      setRejectReason("");
                    }}
                  >
                    Confirm Reject
                  </GlassButton>
                </div>
              </div>
            )}
          </GlassCard>
        ))}

        {visibleList.length === 0 && (
          <GlassCard className="p-10 text-center space-y-2">
            <Clock className="mx-auto h-8 w-8 text-teal-brand" />
            <p className="font-heading text-base font-bold text-ink-primary">
              No appointments in this tab
            </p>
          </GlassCard>
        )}
      </div>

      {/* Patient Review & Feedback Feed */}
      <GlassCard variant="strong" className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-ink-primary">
            <Star className="h-5 w-5 fill-amber-rating text-amber-rating" />
            Patient Review Feed
          </h2>
          <Link
            href="/doctor/analytics"
            className="text-xs font-semibold text-teal-brand dark:text-[#3CCAD6] hover:underline"
          >
            View Analytics
          </Link>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {docReviews.map((rev) => (
            <div key={rev.id} className="glass-panel rounded-2xl p-4 space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-ink-primary">{rev.patientName}</span>
                <span className="font-semibold text-amber-rating">
                  {rev.rating}.0 ★ · {rev.createdAt}
                </span>
              </div>
              <p className="text-xs text-ink-secondary">{rev.comment}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </DoctorShell>
  );
}
