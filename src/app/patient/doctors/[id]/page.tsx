"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Award,
  Building2,
  Clock,
  GraduationCap,
  Languages,
  MapPin,
  Pill,
  Star,
} from "lucide-react";
import { HASSAN_CENTER } from "@/data/seed-data";
import { useMediConnect } from "@/lib/store/MediConnectStore";
import { PatientShell } from "@/components/patient/PatientShell";
import { MapPanel } from "@/components/patient/MapPanel";
import {
  GlassButton,
  GlassCard,
  OnlineBadge,
  RatingBadge,
  VerifiedBadge,
} from "@/components/ui";

export default function DoctorProfilePage() {
  const params = useParams<{ id: string }>();
  const { doctors, clinics, medicalStores, reviews } = useMediConnect();

  const doctor = doctors.find((d) => d.id === params.id) ?? doctors[0];
  const clinic = clinics.find((c) => c.id === doctor.clinicId);
  const docReviews = reviews.filter((r) => r.doctorId === doctor.id);
  const stores = medicalStores.filter((s) => s.clinicId === clinic?.id);

  return (
    <PatientShell>
      <div className="space-y-6">
        <Link
          href="/patient/discover"
          className="inline-flex items-center gap-2 text-xs font-semibold text-ink-secondary hover:text-ink-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Discovery
        </Link>

        {/* Doctor Hero Card */}
        <GlassCard variant="strong" radius="lg" className="p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[24px] bg-gradient-to-br from-[#0E7C86] to-[#0A5C64] font-heading text-2xl font-bold text-white shadow-lg">
                {doctor.initials}
              </div>
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  {doctor.verificationStatus === "approved" && <VerifiedBadge />}
                  {doctor.isOnline && <OnlineBadge />}
                  <RatingBadge rating={`${doctor.avgRating.toFixed(1)} (${doctor.reviewCount})`} />
                </div>
                <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
                  {doctor.fullName}
                </h1>
                <p className="text-sm font-semibold text-teal-brand dark:text-[#3CCAD6]">
                  {doctor.specialty} · Reg #{doctor.registrationNo}
                </p>
                <p className="max-w-2xl text-xs sm:text-sm text-ink-secondary">
                  {doctor.bio}
                </p>
              </div>
            </div>

            <div className="glass-panel flex flex-col items-start md:items-end gap-3 rounded-[24px] p-5 shrink-0">
              <div>
                <p className="text-xs text-ink-secondary">Consultation Fee</p>
                <p className="font-heading text-2xl font-extrabold text-ink-primary">
                  ₹{doctor.consultationFee}
                </p>
              </div>
              <Link href={`/patient/book/${doctor.id}`}>
                <GlassButton variant="coral" size="lg" withHandle="arrow">
                  Book Appointment
                </GlassButton>
              </Link>
            </div>
          </div>

          {/* Quick stats row */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="glass-panel rounded-2xl p-3.5">
              <p className="text-[11px] text-ink-secondary">Experience</p>
              <p className="font-heading text-lg font-bold text-ink-primary">
                {doctor.experienceYears} Years
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-3.5">
              <p className="text-[11px] text-ink-secondary">Successful Surgeries</p>
              <p className="font-heading text-lg font-bold text-ink-primary">
                {doctor.surgeriesCount}+
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-3.5">
              <p className="text-[11px] text-ink-secondary">Working Hours</p>
              <p className="text-xs font-bold text-ink-primary flex items-center gap-1 mt-1">
                <Clock className="h-3.5 w-3.5 text-teal-brand dark:text-[#3CCAD6]" />
                {doctor.workingHours}
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-3.5">
              <p className="text-[11px] text-ink-secondary">Languages</p>
              <p className="text-xs font-bold text-ink-primary flex items-center gap-1 mt-1">
                <Languages className="h-3.5 w-3.5 text-teal-brand dark:text-[#3CCAD6]" />
                {doctor.languages.join(", ")}
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Qualifications, Achievements & Clinic Gallery */}
        <div className="grid gap-6 lg:grid-cols-2">
          <GlassCard className="p-6 space-y-4">
            <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-ink-primary">
              <GraduationCap className="h-5 w-5 text-teal-brand dark:text-[#3CCAD6]" />
              Education &amp; Qualifications
            </h2>
            <div className="space-y-3">
              {doctor.qualifications.map((q, idx) => (
                <div
                  key={idx}
                  className="glass-panel flex items-center justify-between rounded-2xl p-3.5"
                >
                  <div>
                    <p className="text-sm font-bold text-ink-primary">{q.degree}</p>
                    <p className="text-xs text-ink-secondary">{q.college}</p>
                  </div>
                  <span className="rounded-full bg-teal-brand/12 px-2.5 py-1 text-xs font-semibold text-teal-brand dark:text-[#3CCAD6]">
                    {q.year}
                  </span>
                </div>
              ))}
            </div>

            <h3 className="flex items-center gap-2 pt-2 font-heading text-base font-bold text-ink-primary">
              <Award className="h-4 w-4 text-coral-brand" />
              Achievements
            </h3>
            <div className="space-y-2">
              {doctor.achievements.map((a, idx) => (
                <div
                  key={idx}
                  className="glass-panel flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs"
                >
                  <span className="font-semibold text-ink-primary">{a.title}</span>
                  <span className="text-ink-secondary">{a.year}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-6 space-y-4">
            <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-ink-primary">
              <Building2 className="h-5 w-5 text-teal-brand dark:text-[#3CCAD6]" />
              Clinic Photos &amp; Location
            </h2>
            {clinic && (
              <p className="flex items-center gap-1.5 text-xs text-ink-secondary">
                <MapPin className="h-3.5 w-3.5 text-coral-brand" />
                {clinic.name} — {clinic.address}
              </p>
            )}
            <div className="grid grid-cols-3 gap-2.5">
              {(clinic?.photos ?? ["Consultation Room", "Reception", "Lab"]).map(
                (label, idx) => (
                  <div
                    key={idx}
                    className="glass-panel flex h-24 items-end rounded-2xl bg-gradient-to-br from-[#0E7C86]/20 to-[#FF7A59]/15 p-2.5 text-[11px] font-semibold text-ink-primary"
                  >
                    {label}
                  </div>
                )
              )}
            </div>

            {clinic && (
              <MapPanel
                clinics={[clinic]}
                selectedClinicId={clinic.id}
                onSelectClinic={() => {}}
                userLocation={HASSAN_CENTER}
              />
            )}
          </GlassCard>
        </div>

        {/* Reviews & Nearby Medical Stores */}
        <div className="grid gap-6 lg:grid-cols-12">
          <GlassCard className="p-6 space-y-4 lg:col-span-7">
            <h2 className="font-heading text-lg font-bold text-ink-primary">
              Patient Reviews
            </h2>
            {docReviews.length === 0 ? (
              <p className="text-xs text-ink-secondary">
                Verified reviews will appear here after completed visits.
              </p>
            ) : (
              <div className="space-y-3">
                {docReviews.map((rev) => (
                  <div key={rev.id} className="glass-panel rounded-2xl p-4 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-ink-primary">
                        {rev.patientName}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-amber-rating">
                        <Star className="h-3.5 w-3.5 fill-amber-rating" />
                        {rev.rating}.0
                      </span>
                    </div>
                    <p className="text-xs text-ink-secondary">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>

          <GlassCard className="p-6 space-y-3 lg:col-span-5">
            <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-ink-primary">
              <Pill className="h-5 w-5 text-teal-brand dark:text-[#3CCAD6]" />
              Nearby Medical Stores
            </h2>
            {stores.map((s) => (
              <div key={s.id} className="glass-panel rounded-2xl p-3.5 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-ink-primary">{s.name}</span>
                  <span className="text-teal-brand dark:text-[#3CCAD6] font-semibold">
                    {s.distanceKm} km
                  </span>
                </div>
                <p className="text-ink-secondary">{s.address}</p>
                <p className="font-medium text-ink-primary">{s.phone}</p>
              </div>
            ))}
          </GlassCard>
        </div>
      </div>
    </PatientShell>
  );
}
