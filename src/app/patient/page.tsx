"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  Droplets,
  Minus,
  Plus,
  Sparkles,
} from "lucide-react";
import { HASSAN_CENTER } from "@/data/seed-data";
import { computeDoctorScore, haversineKm } from "@/lib/ranking";
import { useMediConnect } from "@/lib/store/MediConnectStore";
import { PatientShell } from "@/components/patient/PatientShell";
import { DoctorCard } from "@/components/patient/DoctorCard";
import { StatusTimeline } from "@/components/patient/StatusTimeline";
import { GlassButton, GlassCard } from "@/components/ui";

const WEEK_DAYS = [
  { day: "Sun", num: 6 },
  { day: "Mon", num: 7 },
  { day: "Tue", num: 8 },
  { day: "Wed", num: 9 },
  { day: "Thu", num: 10 },
  { day: "Fri", num: 11 },
  { day: "Sat", num: 12 },
];

const INITIAL_GOALS = [
  { id: "g1", label: "Morning Hydration (500 ml)", done: true },
  { id: "g2", label: "30 min Brisk Walk", done: true },
  { id: "g3", label: "Evening Medication / Supplements", done: false },
  { id: "g4", label: "8h Sleep Window Prep", done: false },
];

const DAILY_TIPS = [
  "Keep your blood pressure log handy before your Cardiology visit.",
  "Carry previous lab PDFs in your profile or attach them during booking.",
  "Virtual follow-ups save travel time for prescription renewals.",
];

export default function PatientDashboardPage() {
  const { doctors, clinics, appointments, patientProfile } = useMediConnect();
  const [selectedDay, setSelectedDay] = useState(6);
  const [waterGlasses, setWaterGlasses] = useState(5);
  const [goals, setGoals] = useState(INITIAL_GOALS);
  const [tipIndex, setTipIndex] = useState(0);

  const toggleGoal = (id: string) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, done: !g.done } : g))
    );
  };

  const completedGoals = goals.filter((g) => g.done).length;
  const readinessPct = Math.round(
    ((completedGoals / goals.length) * 0.6 + (Math.min(waterGlasses, 8) / 8) * 0.4) *
      100
  );

  const nextApt =
    appointments.find((a) => a.status === "scheduled" || a.status === "pending") ??
    appointments[0];
  const nextDoc = doctors.find((d) => d.id === nextApt?.doctorId);

  const maxReviews = Math.max(...doctors.map((d) => d.reviewCount), 1);
  const maxSurgeries = Math.max(...doctors.map((d) => d.surgeriesCount), 1);
  const maxExp = Math.max(...doctors.map((d) => d.experienceYears), 1);
  const maxAch = Math.max(...doctors.map((d) => d.achievements.length), 1);

  const topThree = [...doctors]
    .sort(
      (a, b) =>
        computeDoctorScore(b, maxReviews, maxSurgeries, maxExp, maxAch) -
        computeDoctorScore(a, maxReviews, maxSurgeries, maxExp, maxAch)
    )
    .slice(0, 3);

  return (
    <PatientShell>
      {/* Bento Header + Week Strip + Interactive Daily Care Hub */}
      <div className="grid gap-6 lg:grid-cols-12">
        <GlassCard variant="strong" radius="lg" className="p-6 sm:p-7 lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-teal-brand dark:text-[#3CCAD6]">
                Patient Dashboard
              </p>
              <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
                Hi, {patientProfile.fullName}
              </h1>
            </div>
            <Link href="/patient/discover">
              <GlassButton variant="coral" size="md" withHandle="arrow">
                Find Doctors
              </GlassButton>
            </Link>
          </div>

          {/* Week Date Strip */}
          <div className="grid grid-cols-7 gap-2">
            {WEEK_DAYS.map((d) => {
              const active = selectedDay === d.num;
              return (
                <button
                  key={d.num}
                  type="button"
                  onClick={() => setSelectedDay(d.num)}
                  className={`focus-ring flex flex-col items-center rounded-2xl py-2.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-teal-brand text-white shadow-md scale-105"
                      : "glass-panel text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  <span>{d.day}</span>
                  <span className="mt-0.5 font-heading text-sm font-bold">
                    {d.num}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Next Appointment Card */}
          {nextApt && nextDoc ? (
            <div className="glass-panel rounded-[24px] p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-ink-primary">
                  <Calendar className="h-4 w-4 text-coral-brand" />
                  Next Appointment · {nextDoc.fullName} ({nextDoc.specialty})
                </div>
                <Link
                  href="/patient/appointments"
                  className="text-xs font-semibold text-teal-brand dark:text-[#3CCAD6] hover:underline"
                >
                  View All
                </Link>
              </div>
              <StatusTimeline
                status={nextApt.status}
                scheduledAt={nextApt.scheduledAt}
                rejectionReason={nextApt.rejectionReason}
              />
            </div>
          ) : (
            <div className="glass-panel rounded-[24px] p-4 text-xs text-ink-secondary">
              No upcoming appointments. Explore doctors near Hassan to book.
            </div>
          )}
        </GlassCard>

        {/* Creative Interactive Daily Care & Wellness Hub */}
        <GlassCard variant="strong" radius="lg" className="p-6 lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-teal-brand dark:text-[#3CCAD6]">
                Interactive Care Hub
              </p>
              <h2 className="font-heading text-lg font-bold text-ink-primary">
                Daily Wellness Tracker
              </h2>
            </div>
            <div className="glass-panel rounded-full px-3 py-1 text-xs font-bold text-teal-brand dark:text-[#3CCAD6]">
              {readinessPct}% Ready
            </div>
          </div>

          {/* Interactive Hydration Counter */}
          <div className="glass-panel flex items-center justify-between rounded-2xl px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-brand/15 text-teal-brand dark:text-[#3CCAD6]">
                <Droplets className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-bold text-ink-primary">Water Intake</p>
                <p className="text-[11px] text-ink-secondary">
                  {waterGlasses} / 8 glasses today
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Decrease water glasses"
                onClick={() => setWaterGlasses((w) => Math.max(0, w - 1))}
                className="glass-panel focus-ring flex h-8 w-8 items-center justify-center rounded-full text-ink-primary hover:scale-105 transition-transform"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="Increase water glasses"
                onClick={() => setWaterGlasses((w) => Math.min(12, w + 1))}
                className="focus-ring flex h-8 w-8 items-center justify-center rounded-full bg-teal-brand text-white hover:scale-105 transition-transform"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive Daily Checklist */}
          <div className="space-y-2">
            {goals.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => toggleGoal(g.id)}
                className="glass-panel focus-ring flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left text-xs transition-all hover:scale-[1.01]"
              >
                <span
                  className={
                    g.done
                      ? "font-semibold text-ink-secondary line-through"
                      : "font-semibold text-ink-primary"
                  }
                >
                  {g.label}
                </span>
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                    g.done
                      ? "border-teal-brand bg-teal-brand text-white"
                      : "border-ink-secondary/40"
                  }`}
                >
                  {g.done && <Check className="h-3 w-3" />}
                </span>
              </button>
            ))}
          </div>

          {/* Interactive Care Tip Rotator */}
          <button
            type="button"
            onClick={() => setTipIndex((i) => (i + 1) % DAILY_TIPS.length)}
            className="glass-panel focus-ring flex w-full items-start gap-2.5 rounded-2xl px-3.5 py-2.5 text-left text-xs"
          >
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-coral-brand" />
            <span className="text-ink-secondary">
              <strong className="text-ink-primary">Care Tip:</strong>{" "}
              {DAILY_TIPS[tipIndex]}
            </span>
          </button>
        </GlassCard>
      </div>

      {/* Top Doctors Around Hassan */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-xl font-bold text-ink-primary">
            Top Ranked Doctors Near Hassan
          </h2>
          <Link
            href="/patient/discover"
            className="inline-flex items-center gap-1 text-xs font-semibold text-teal-brand dark:text-[#3CCAD6] hover:underline"
          >
            Open Map &amp; Filters
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {topThree.map((doc) => {
            const clinic = clinics.find((c) => c.id === doc.clinicId);
            const distanceKm = clinic
              ? haversineKm(
                  HASSAN_CENTER.lat,
                  HASSAN_CENTER.lng,
                  clinic.lat,
                  clinic.lng
                )
              : undefined;
            const score = computeDoctorScore(
              doc,
              maxReviews,
              maxSurgeries,
              maxExp,
              maxAch
            );
            return (
              <DoctorCard
                key={doc.id}
                doctor={doc}
                clinic={clinic}
                distanceKm={distanceKm}
                rankScore={score}
              />
            );
          })}
        </div>
      </section>
    </PatientShell>
  );
}
