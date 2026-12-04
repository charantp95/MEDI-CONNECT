"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { useMediConnect } from "@/lib/store/MediConnectStore";
import { DoctorShell } from "@/components/doctor/DoctorShell";
import { GlassButton, GlassCard, OnlineBadge } from "@/components/ui";

export default function DoctorProfileEditPage() {
  const { doctors, updateDoctorProfile } = useMediConnect();
  const doc = doctors[0];

  const [fee, setFee] = useState(String(doc.consultationFee));
  const [hours, setHours] = useState(doc.workingHours);
  const [isOnline, setIsOnline] = useState(doc.isOnline);
  const [bio, setBio] = useState(doc.bio);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateDoctorProfile(doc.id, {
      consultationFee: Number(fee) || doc.consultationFee,
      workingHours: hours,
      isOnline,
      bio,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <DoctorShell>
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-brand dark:text-[#3CCAD6]">
              Availability &amp; Details
            </p>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
              Edit Doctor Profile
            </h1>
          </div>
          {isOnline && <OnlineBadge />}
        </div>

        <GlassCard variant="strong" radius="lg" className="p-6 sm:p-8">
          <form onSubmit={handleSave} className="space-y-5">
            <div className="glass-panel flex items-center justify-between rounded-2xl p-4">
              <div>
                <p className="text-sm font-bold text-ink-primary">
                  Online Consultation Status
                </p>
                <p className="text-xs text-ink-secondary">
                  Show green Online badge to patients searching nearby
                </p>
              </div>
              <input
                type="checkbox"
                checked={isOnline}
                onChange={(e) => setIsOnline(e.target.checked)}
                className="h-5 w-5 accent-[#0E7C86]"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-ink-secondary">
                  Consultation Fee (₹)
                </span>
                <input
                  type="number"
                  value={fee}
                  onChange={(e) => setFee(e.target.value)}
                  className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-ink-secondary">
                  Working Hours
                </span>
                <input
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-ink-secondary">Bio</span>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="glass-panel w-full rounded-2xl p-3.5 text-sm text-ink-primary focus:outline-none"
              />
            </label>

            <div className="flex items-center justify-between">
              {saved ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-brand dark:text-[#3CCAD6]">
                  <Check className="h-4 w-4" />
                  Profile updated
                </span>
              ) : (
                <span />
              )}
              <GlassButton type="submit" variant="coral" size="md">
                Save Changes
              </GlassButton>
            </div>
          </form>
        </GlassCard>
      </div>
    </DoctorShell>
  );
}
