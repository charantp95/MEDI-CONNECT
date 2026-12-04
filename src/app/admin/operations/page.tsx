"use client";

import React, { useState } from "react";
import { Building2, MessageSquareWarning, Pill, Plus, Stethoscope, Trash2 } from "lucide-react";
import { HASSAN_CENTER } from "@/data/seed-data";
import { useMediConnect } from "@/lib/store/MediConnectStore";
import { AdminShell } from "@/components/admin/AdminShell";
import { GlassButton, GlassCard } from "@/components/ui";

export default function AdminOperationsPage() {
  const {
    clinics,
    medicalStores,
    doctors,
    reviews,
    addClinic,
    removeClinic,
    addMedicalStore,
    removeMedicalStore,
    addApprovedDoctor,
    removeReview,
  } = useMediConnect();

  const [clinicName, setClinicName] = useState("");
  const [clinicAddress, setClinicAddress] = useState("");
  const [clinicPhone, setClinicPhone] = useState("");
  const [clinicError, setClinicError] = useState<string | null>(null);

  const [storeName, setStoreName] = useState("");
  const [storeAddress, setStoreAddress] = useState("");
  const [storePhone, setStorePhone] = useState("");
  const [storeClinicId, setStoreClinicId] = useState(clinics[0]?.id || "clinic-1");
  const [storeError, setStoreError] = useState<string | null>(null);

  const [docName, setDocName] = useState("");
  const [docSpecialty, setDocSpecialty] = useState("Cardiology");
  const [docClinicId, setDocClinicId] = useState(clinics[0]?.id || "clinic-1");
  const [docRegNo, setDocRegNo] = useState("");
  const [docFee, setDocFee] = useState("600");
  const [docExp, setDocExp] = useState("8");
  const [docBio, setDocBio] = useState("");
  const [docError, setDocError] = useState<string | null>(null);

  const handleAddClinic = (e: React.FormEvent) => {
    e.preventDefault();
    setClinicError(null);
    if (!clinicName.trim()) {
      setClinicError("Please enter a clinic name.");
      return;
    }
    const created = addClinic({
      name: clinicName.trim(),
      address: clinicAddress.trim() || "Hassan, Karnataka",
      city: "Hassan",
      lat: HASSAN_CENTER.lat + (Math.random() - 0.5) * 0.015,
      lng: HASSAN_CENTER.lng + (Math.random() - 0.5) * 0.015,
      phone: clinicPhone.trim() || "+91 8172 255111",
      photos: ["Main Wing"],
    });
    setStoreClinicId(created.id);
    setDocClinicId(created.id);
    setClinicName("");
    setClinicAddress("");
    setClinicPhone("");
  };

  const handleAddStore = (e: React.FormEvent) => {
    e.preventDefault();
    setStoreError(null);
    if (!storeName.trim()) {
      setStoreError("Please enter a pharmacy name.");
      return;
    }
    const targetClinic = clinics.find((c) => c.id === storeClinicId) ?? clinics[0];
    addMedicalStore({
      clinicId: targetClinic?.id || "clinic-1",
      name: storeName.trim(),
      address: storeAddress.trim() || targetClinic?.address || "Hassan City Center",
      phone: storePhone.trim() || "+91 98451 99000",
      lat: targetClinic?.lat ?? HASSAN_CENTER.lat,
      lng: targetClinic?.lng ?? HASSAN_CENTER.lng,
      distanceKm: 0.2,
    });
    setStoreName("");
    setStoreAddress("");
    setStorePhone("");
  };

  const handleAddDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    setDocError(null);
    if (!docName.trim()) {
      setDocError("Please enter the doctor's name.");
      return;
    }
    const cleanName = docName.trim().startsWith("Dr.")
      ? docName.trim()
      : `Dr. ${docName.trim()}`;
    const initials = cleanName
      .replace(/^Dr\.?\s*/i, "")
      .split(" ")
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    addApprovedDoctor({
      clinicId: docClinicId || clinics[0]?.id || "clinic-1",
      fullName: cleanName,
      initials: initials || "DR",
      specialty: docSpecialty,
      gender: "Female",
      registrationNo: docRegNo.trim() || `KMC-${Math.floor(10000 + Math.random() * 89999)}`,
      experienceYears: Number(docExp) || 5,
      surgeriesCount: 120,
      consultationFee: Number(docFee) || 500,
      languages: ["English", "Kannada"],
      workingDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      workingHours: "09:30 AM - 05:30 PM",
      isOnline: true,
      bio: docBio.trim() || `${docSpecialty} specialist providing consultations and procedures.`,
      qualifications: [{ degree: "MBBS, MD", college: "Medical Institute", year: 2016 }],
      achievements: [{ title: "Verified Hospital Specialist", year: 2024 }],
    });

    setDocName("");
    setDocRegNo("");
    setDocBio("");
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-teal-brand dark:text-[#3CCAD6]">
            Directory &amp; Content Moderation
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
            Clinics, Medical Stores &amp; Reviews
          </h1>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Clinics Management */}
          <GlassCard variant="strong" className="p-6 space-y-4">
            <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-ink-primary">
              <Building2 className="h-5 w-5 text-teal-brand dark:text-[#3CCAD6]" />
              Clinics ({clinics.length})
            </h2>

            <form onSubmit={handleAddClinic} className="space-y-2.5">
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  value={clinicName}
                  onChange={(e) => setClinicName(e.target.value)}
                  placeholder="Clinic / Hospital name *"
                  className="glass-panel rounded-2xl px-3.5 py-2 text-xs text-ink-primary focus:outline-none"
                />
                <input
                  value={clinicPhone}
                  onChange={(e) => setClinicPhone(e.target.value)}
                  placeholder="Phone (optional)"
                  className="glass-panel rounded-2xl px-3.5 py-2 text-xs text-ink-primary focus:outline-none"
                />
              </div>
              <div className="flex gap-2">
                <input
                  value={clinicAddress}
                  onChange={(e) => setClinicAddress(e.target.value)}
                  placeholder="Address in Hassan"
                  className="glass-panel flex-1 rounded-2xl px-3.5 py-2 text-xs text-ink-primary focus:outline-none"
                />
                <GlassButton type="submit" variant="teal" size="sm">
                  <Plus className="h-4 w-4" />
                  Add Clinic
                </GlassButton>
              </div>
              {clinicError && (
                <p className="text-xs font-semibold text-coral-brand">{clinicError}</p>
              )}
            </form>

            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {clinics.map((c) => (
                <div
                  key={c.id}
                  className="glass-panel flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-bold text-ink-primary">{c.name}</p>
                    <p className="text-ink-secondary">
                      {c.address} · {c.phone}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeClinic(c.id)}
                    aria-label={`Remove ${c.name}`}
                    className="text-coral-brand hover:scale-110 transition-transform"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Medical Stores Management */}
          <GlassCard variant="strong" className="p-6 space-y-4">
            <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-ink-primary">
              <Pill className="h-5 w-5 text-coral-brand" />
              Medical Stores ({medicalStores.length})
            </h2>

            <form onSubmit={handleAddStore} className="space-y-2.5">
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  placeholder="Pharmacy name *"
                  className="glass-panel rounded-2xl px-3.5 py-2 text-xs text-ink-primary focus:outline-none"
                />
                <input
                  value={storePhone}
                  onChange={(e) => setStorePhone(e.target.value)}
                  placeholder="Phone"
                  className="glass-panel rounded-2xl px-3.5 py-2 text-xs text-ink-primary focus:outline-none"
                />
              </div>
              <div className="grid gap-2 sm:grid-cols-12">
                <select
                  value={storeClinicId}
                  onChange={(e) => setStoreClinicId(e.target.value)}
                  aria-label="Linked clinic"
                  className="glass-panel rounded-2xl px-3 py-2 text-xs text-ink-primary sm:col-span-5 focus:outline-none"
                >
                  {clinics.map((c) => (
                    <option key={c.id} value={c.id}>
                      Near {c.name}
                    </option>
                  ))}
                </select>
                <input
                  value={storeAddress}
                  onChange={(e) => setStoreAddress(e.target.value)}
                  placeholder="Store address"
                  className="glass-panel rounded-2xl px-3 py-2 text-xs text-ink-primary sm:col-span-4 focus:outline-none"
                />
                <GlassButton type="submit" variant="coral" size="sm" className="sm:col-span-3">
                  <Plus className="h-4 w-4" />
                  Add Store
                </GlassButton>
              </div>
              {storeError && (
                <p className="text-xs font-semibold text-coral-brand">{storeError}</p>
              )}
            </form>

            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {medicalStores.map((s) => {
                const linkedClinic = clinics.find((c) => c.id === s.clinicId);
                return (
                  <div
                    key={s.id}
                    className="glass-panel flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs"
                  >
                    <div>
                      <p className="font-bold text-ink-primary">{s.name}</p>
                      <p className="text-ink-secondary">
                        {s.address} · {s.phone}
                        {linkedClinic ? ` · Near ${linkedClinic.name}` : ""}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeMedicalStore(s.id)}
                      aria-label={`Remove ${s.name}`}
                      className="text-coral-brand hover:scale-110 transition-transform"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>

        {/* Add & Link Doctor to Hospital */}
        <GlassCard variant="strong" className="p-6 space-y-4">
          <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-ink-primary">
            <Stethoscope className="h-5 w-5 text-teal-brand dark:text-[#3CCAD6]" />
            Add &amp; Link Doctor to Hospital ({doctors.filter((d) => d.verificationStatus === "approved").length} active)
          </h2>

          <form onSubmit={handleAddDoctor} className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <input
                value={docName}
                onChange={(e) => setDocName(e.target.value)}
                placeholder="Doctor name * (e.g. Dr. Kavya)"
                className="glass-panel rounded-2xl px-3.5 py-2 text-xs text-ink-primary focus:outline-none"
              />
              <select
                value={docClinicId}
                onChange={(e) => setDocClinicId(e.target.value)}
                aria-label="Hospital for doctor"
                className="glass-panel rounded-2xl px-3.5 py-2 text-xs text-ink-primary focus:outline-none"
              >
                {clinics.map((c) => (
                  <option key={c.id} value={c.id}>
                    Hospital: {c.name}
                  </option>
                ))}
              </select>
              <select
                value={docSpecialty}
                onChange={(e) => setDocSpecialty(e.target.value)}
                aria-label="Doctor specialty"
                className="glass-panel rounded-2xl px-3.5 py-2 text-xs text-ink-primary focus:outline-none"
              >
                {[
                  "Cardiology",
                  "Neurology",
                  "Nephrology",
                  "Neurosurgery",
                  "Orthopedics",
                  "Pediatrics",
                  "Gynecology",
                  "Dermatology",
                  "ENT",
                  "General Medicine",
                  "Nutrition",
                ].map((sp) => (
                  <option key={sp} value={sp}>
                    {sp}
                  </option>
                ))}
              </select>
              <input
                value={docRegNo}
                onChange={(e) => setDocRegNo(e.target.value)}
                placeholder="Reg # (e.g. KMC-90123)"
                className="glass-panel rounded-2xl px-3.5 py-2 text-xs text-ink-primary focus:outline-none"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-12">
              <input
                type="number"
                value={docFee}
                onChange={(e) => setDocFee(e.target.value)}
                placeholder="Fee (₹)"
                className="glass-panel rounded-2xl px-3.5 py-2 text-xs text-ink-primary sm:col-span-2 focus:outline-none"
              />
              <input
                type="number"
                value={docExp}
                onChange={(e) => setDocExp(e.target.value)}
                placeholder="Exp (yrs)"
                className="glass-panel rounded-2xl px-3.5 py-2 text-xs text-ink-primary sm:col-span-2 focus:outline-none"
              />
              <input
                value={docBio}
                onChange={(e) => setDocBio(e.target.value)}
                placeholder="What they do / clinical expertise (e.g. Echo, Angioplasty, Preventive care)"
                className="glass-panel rounded-2xl px-3.5 py-2 text-xs text-ink-primary sm:col-span-6 focus:outline-none"
              />
              <GlassButton type="submit" variant="teal" size="sm" className="sm:col-span-2">
                <Plus className="h-4 w-4" />
                Add Doctor
              </GlassButton>
            </div>
            {docError && (
              <p className="text-xs font-semibold text-coral-brand">{docError}</p>
            )}
          </form>
        </GlassCard>

        {/* Review Moderation */}
        <GlassCard className="p-6 space-y-4">
          <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-ink-primary">
            <MessageSquareWarning className="h-5 w-5 text-amber-rating" />
            Review Moderation ({reviews.length})
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="glass-panel flex items-start justify-between gap-3 rounded-2xl p-4 text-xs"
              >
                <div className="space-y-1">
                  <p className="font-bold text-ink-primary">
                    {rev.patientName} ·{" "}
                    <span className="text-amber-rating">{rev.rating}.0 ★</span>
                  </p>
                  <p className="text-ink-secondary">{rev.comment}</p>
                </div>
                <GlassButton
                  variant="glass"
                  size="sm"
                  onClick={() => removeReview(rev.id)}
                >
                  <Trash2 className="h-3.5 w-3.5 text-coral-brand" />
                </GlassButton>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </AdminShell>
  );
}
