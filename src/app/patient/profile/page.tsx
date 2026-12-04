"use client";

import React, { useState } from "react";
import { Check, FileHeart, User } from "lucide-react";
import { useMediConnect } from "@/lib/store/MediConnectStore";
import { PatientShell } from "@/components/patient/PatientShell";
import { GlassButton, GlassCard } from "@/components/ui";

export default function PatientProfilePage() {
  const { patientProfile, updatePatientProfile } = useMediConnect();
  const [fullName, setFullName] = useState(patientProfile.fullName);
  const [age, setAge] = useState(String(patientProfile.age));
  const [gender, setGender] = useState(patientProfile.gender);
  const [bloodGroup, setBloodGroup] = useState(patientProfile.bloodGroup);
  const [phone, setPhone] = useState(patientProfile.phone);
  const [address, setAddress] = useState(patientProfile.address);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updatePatientProfile({
      fullName,
      age: Number(age) || patientProfile.age,
      gender,
      bloodGroup,
      phone,
      address,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <PatientShell>
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-teal-brand dark:text-[#3CCAD6]">
            Account &amp; Health Record
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
            Profile &amp; Medical History
          </h1>
        </div>

        <GlassCard variant="strong" radius="lg" className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-brand/15 text-teal-brand dark:text-[#3CCAD6]">
              <User className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-heading text-lg font-bold text-ink-primary">
                Personal Details
              </h2>
              <p className="text-xs text-ink-secondary">
                Pre-filled automatically when booking appointments
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-ink-secondary">Full Name</span>
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-ink-secondary">Phone</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-ink-secondary">Age</span>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-ink-secondary">Gender</span>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-ink-secondary">Blood Group</span>
                <input
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-ink-secondary">Address</span>
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
              />
            </label>

            <div className="flex items-center justify-between pt-2">
              {saved ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-brand dark:text-[#3CCAD6]">
                  <Check className="h-4 w-4" />
                  Profile saved
                </span>
              ) : (
                <span />
              )}
              <GlassButton type="submit" variant="coral" size="md">
                Save Profile
              </GlassButton>
            </div>
          </form>
        </GlassCard>

        <GlassCard className="p-6 space-y-3">
          <h2 className="flex items-center gap-2 font-heading text-base font-bold text-ink-primary">
            <FileHeart className="h-5 w-5 text-coral-brand" />
            Medical History
          </h2>
          <ul className="space-y-2 text-xs text-ink-secondary">
            {patientProfile.medicalHistory.map((item, idx) => (
              <li key={idx} className="glass-panel rounded-2xl px-4 py-2.5 text-ink-primary">
                {item}
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </PatientShell>
  );
}
