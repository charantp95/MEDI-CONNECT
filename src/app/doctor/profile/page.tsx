"use client";

import React, { useState } from "react";
import { Check, QrCode, Upload } from "lucide-react";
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
  const [upiId, setUpiId] = useState(doc.upiId || "");
  const [upiQrUrl, setUpiQrUrl] = useState<string | undefined>(doc.upiQrUrl);
  const [saved, setSaved] = useState(false);

  const handleQrUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setUpiQrUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateDoctorProfile(doc.id, {
      consultationFee: Number(fee) || doc.consultationFee,
      workingHours: hours,
      isOnline,
      bio,
      upiId: upiId.trim() || undefined,
      upiQrUrl,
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
              Availability, UPI &amp; Details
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

            {/* Direct UPI & QR Scanner Settings */}
            <div className="glass-panel rounded-2xl p-4 space-y-3">
              <p className="flex items-center gap-2 text-xs font-bold text-ink-primary">
                <QrCode className="h-4 w-4 text-teal-brand dark:text-[#3CCAD6]" />
                Direct Patient Payment (UPI ID &amp; QR Scanner)
              </p>
              <div className="grid gap-3 sm:grid-cols-2 items-center">
                <input
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="Doctor UPI ID (e.g. dr.ananya@okicici)"
                  className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-xs text-ink-primary focus:outline-none"
                />
                <label className="glass-panel flex cursor-pointer items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs">
                  <span className="flex items-center gap-2 font-semibold text-ink-primary">
                    <Upload className="h-4 w-4 text-teal-brand dark:text-[#3CCAD6]" />
                    {upiQrUrl ? "QR Scanner Uploaded" : "Upload UPI QR Image"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleQrUpload}
                    className="hidden"
                  />
                  <span className="font-bold text-teal-brand dark:text-[#3CCAD6]">
                    Browse
                  </span>
                </label>
              </div>
              {upiQrUrl && (
                <div className="flex items-center gap-3 pt-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={upiQrUrl}
                    alt="Doctor UPI QR Preview"
                    className="h-16 w-16 rounded-xl bg-white p-1 object-contain"
                  />
                  <span className="text-[11px] text-ink-secondary">
                    Patients will see this QR scanner during virtual &amp; clinic payment.
                  </span>
                </div>
              )}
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
