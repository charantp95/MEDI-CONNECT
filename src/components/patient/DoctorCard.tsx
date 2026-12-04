"use client";

import React from "react";
import Link from "next/link";
import { Award, MapPin } from "lucide-react";
import type { ClinicSeed, DoctorSeed } from "@/data/seed-data";
import {
  GlassButton,
  GlassCard,
  OnlineBadge,
  RatingBadge,
  VerifiedBadge,
} from "@/components/ui";
import { cn } from "@/lib/utils";

export function DoctorCard({
  doctor,
  clinic,
  distanceKm,
  rankScore,
  highlighted = false,
  onSelect,
}: {
  doctor: DoctorSeed;
  clinic?: ClinicSeed;
  distanceKm?: number;
  rankScore?: number;
  highlighted?: boolean;
  onSelect?: () => void;
}) {
  return (
    <GlassCard
      tilt
      onClick={onSelect}
      className={cn(
        "p-5 flex flex-col justify-between gap-4 transition-all",
        onSelect && "cursor-pointer",
        highlighted &&
          "ring-2 ring-teal-brand dark:ring-[#3CCAD6] shadow-[0_20px_50px_rgba(14,124,134,0.24)]"
      )}
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0E7C86] to-[#0A5C64] font-heading text-sm font-bold text-white shadow-md">
              {doctor.initials}
            </div>
            <div>
              <h3 className="font-heading text-base font-bold text-ink-primary">
                {doctor.fullName}
              </h3>
              <p className="text-xs font-semibold text-teal-brand dark:text-[#3CCAD6]">
                {doctor.specialty}
              </p>
            </div>
          </div>
          <RatingBadge rating={doctor.avgRating.toFixed(1)} />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {doctor.verificationStatus === "approved" && <VerifiedBadge />}
          {doctor.isOnline && <OnlineBadge />}
          {typeof rankScore === "number" && (
            <span className="inline-flex items-center gap-1 rounded-full bg-teal-brand/12 px-2.5 py-1 text-[11px] font-semibold text-teal-brand dark:text-[#3CCAD6]">
              <Award className="h-3 w-3" />
              Score {rankScore}
            </span>
          )}
        </div>

        <div className="space-y-1 text-xs text-ink-secondary">
          {clinic && (
            <p className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-brand dark:text-[#3CCAD6]" />
              <span className="truncate">{clinic.name}</span>
              {typeof distanceKm === "number" && (
                <span className="shrink-0 font-semibold text-ink-primary">
                  · {distanceKm} km
                </span>
              )}
            </p>
          )}
          <p>
            {doctor.experienceYears} yrs exp · {doctor.surgeriesCount} surgeries ·{" "}
            {doctor.reviewCount} reviews
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-black/5 pt-3 dark:border-white/10">
        <div>
          <span className="text-[11px] text-ink-secondary">Consult Fee</span>
          <p className="font-heading text-base font-bold text-ink-primary">
            ₹{doctor.consultationFee}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href={`/patient/doctors/${doctor.id}`}>
            <GlassButton variant="glass" size="sm">
              Profile
            </GlassButton>
          </Link>
          <Link href={`/patient/book/${doctor.id}`}>
            <GlassButton variant="coral" size="sm">
              Book
            </GlassButton>
          </Link>
        </div>
      </div>
    </GlassCard>
  );
}
