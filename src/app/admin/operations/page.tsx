"use client";

import React, { useState } from "react";
import { Building2, Check, MapPin, MessageSquareWarning, Pill, Plus, QrCode, Stethoscope, Trash2, Upload } from "lucide-react";
import { HASSAN_CENTER } from "@/data/seed-data";
import { useMediConnect } from "@/lib/store/MediConnectStore";
import { AdminShell } from "@/components/admin/AdminShell";
import { HassanPinPicker } from "@/components/admin/HassanPinPicker";
import { GlassButton, GlassCard } from "@/components/ui";

export default function AdminOperationsPage() {
  const {
    clinics,
    medicalStores,
    doctors,
    reviews,
    addClinic,
    updateClinicLocation,
    removeClinic,
    addMedicalStore,
    removeMedicalStore,
    addApprovedDoctor,
    removeDoctor,
    updateDoctorProfile,
    removeReview,
  } = useMediConnect();

  const [clinicName, setClinicName] = useState("");
  const [clinicAddress, setClinicAddress] = useState("");
  const [clinicPhone, setClinicPhone] = useState("");
  const [clinicLat, setClinicLat] = useState(HASSAN_CENTER.lat);
  const [clinicLng, setClinicLng] = useState(HASSAN_CENTER.lng);
  const [clinicError, setClinicError] = useState<string | null>(null);
  const [editingClinicId, setEditingClinicId] = useState<string | null>(null);
  const [editClinicLat, setEditClinicLat] = useState(HASSAN_CENTER.lat);
  const [editClinicLng, setEditClinicLng] = useState(HASSAN_CENTER.lng);
  const [editClinicAddress, setEditClinicAddress] = useState("");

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
  const [docUpiId, setDocUpiId] = useState("");
  const [docQrUrl, setDocQrUrl] = useState<string | undefined>(undefined);
  const [docError, setDocError] = useState<string | null>(null);
  const [editingDocId, setEditingDocId] = useState<string | null>(null);
  const [editUpiId, setEditUpiId] = useState("");
  const [editQrUrl, setEditQrUrl] = useState<string | undefined>(undefined);
  const [savedDocId, setSavedDocId] = useState<string | null>(null);

  const readQrFile = (
    file: File | undefined,
    onLoad: (dataUrl: string) => void
  ) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") onLoad(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleAddClinic = (e: React.FormEvent) => {
    e.preventDefault();
    setClinicError(null);
    if (!clinicName.trim()) {
      setClinicError("Please enter a clinic name.");
      return;
    }
    const created = addClinic({
      name: clinicName.trim(),
      address: clinicAddress.trim() || "Hassan, Karnataka, India",
      city: "Hassan",
      lat: clinicLat,
      lng: clinicLng,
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
      upiId: docUpiId.trim() || undefined,
      upiQrUrl: docQrUrl,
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
    setDocUpiId("");
    setDocQrUrl(undefined);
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
                  placeholder="Address in Hassan, Karnataka"
                  className="glass-panel flex-1 rounded-2xl px-3.5 py-2 text-xs text-ink-primary focus:outline-none"
                />
                <GlassButton type="submit" variant="teal" size="sm">
                  <Plus className="h-4 w-4" />
                  Add Clinic
                </GlassButton>
              </div>
              <HassanPinPicker
                lat={clinicLat}
                lng={clinicLng}
                onChange={(nextLat, nextLng) => {
                  setClinicLat(nextLat);
                  setClinicLng(nextLng);
                }}
              />
              {clinicError && (
                <p className="text-xs font-semibold text-coral-brand">{clinicError}</p>
              )}
            </form>

            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {clinics.map((c) => {
                const isEditingLoc = editingClinicId === c.id;
                return (
                  <div
                    key={c.id}
                    className="glass-panel rounded-2xl px-3.5 py-2.5 text-xs space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="font-bold text-ink-primary">{c.name}</p>
                        <p className="text-ink-secondary">
                          {c.address} · {c.phone} ({c.lat.toFixed(4)}, {c.lng.toFixed(4)})
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <GlassButton
                          type="button"
                          variant="glass"
                          size="sm"
                          onClick={() => {
                            if (isEditingLoc) {
                              setEditingClinicId(null);
                            } else {
                              setEditingClinicId(c.id);
                              setEditClinicLat(c.lat);
                              setEditClinicLng(c.lng);
                              setEditClinicAddress(c.address);
                            }
                          }}
                        >
                          <MapPin className="h-3.5 w-3.5" />
                          {isEditingLoc ? "Close" : "Pin"}
                        </GlassButton>
                        <button
                          type="button"
                          onClick={() => removeClinic(c.id)}
                          aria-label={`Remove ${c.name}`}
                          className="text-coral-brand hover:scale-110 transition-transform"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    {isEditingLoc && (
                      <div className="space-y-2 border-t border-black/5 pt-2 dark:border-white/10">
                        <input
                          value={editClinicAddress}
                          onChange={(e) => setEditClinicAddress(e.target.value)}
                          placeholder="Updated address"
                          className="glass-panel w-full rounded-xl px-3 py-1.5 text-xs text-ink-primary focus:outline-none"
                        />
                        <HassanPinPicker
                          lat={editClinicLat}
                          lng={editClinicLng}
                          onChange={(la, ln) => {
                            setEditClinicLat(la);
                            setEditClinicLng(ln);
                          }}
                        />
                        <div className="flex justify-end">
                          <GlassButton
                            type="button"
                            variant="coral"
                            size="sm"
                            onClick={() => {
                              updateClinicLocation(
                                c.id,
                                editClinicLat,
                                editClinicLng,
                                editClinicAddress
                              );
                              setEditingClinicId(null);
                            }}
                          >
                            Save Location
                          </GlassButton>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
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
                placeholder="What they do / clinical expertise"
                className="glass-panel rounded-2xl px-3.5 py-2 text-xs text-ink-primary sm:col-span-8 focus:outline-none"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-12 items-center">
              <input
                value={docUpiId}
                onChange={(e) => setDocUpiId(e.target.value)}
                placeholder="Doctor UPI ID (e.g. dr.kavya@okaxis)"
                className="glass-panel rounded-2xl px-3.5 py-2 text-xs text-ink-primary sm:col-span-5 focus:outline-none"
              />
              <label className="glass-panel flex cursor-pointer items-center justify-between rounded-2xl px-3.5 py-2 text-xs sm:col-span-5">
                <span className="flex items-center gap-2 truncate text-ink-primary">
                  <Upload className="h-3.5 w-3.5 shrink-0 text-teal-brand dark:text-[#3CCAD6]" />
                  {docQrUrl ? "QR Scanner Image Attached" : "Upload Doctor UPI QR Image"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => readQrFile(e.target.files?.[0], setDocQrUrl)}
                  className="hidden"
                />
                <span className="ml-2 text-[11px] font-bold text-teal-brand dark:text-[#3CCAD6]">
                  Browse
                </span>
              </label>
              <GlassButton type="submit" variant="teal" size="sm" className="sm:col-span-2">
                <Plus className="h-4 w-4" />
                Add Doctor
              </GlassButton>
            </div>
            {docError && (
              <p className="text-xs font-semibold text-coral-brand">{docError}</p>
            )}
          </form>

          {/* Manage Existing Doctors' UPI ID & QR Scanner */}
          <div className="border-t border-black/5 pt-4 dark:border-white/10 space-y-3">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-secondary">
              <QrCode className="h-4 w-4 text-teal-brand dark:text-[#3CCAD6]" />
              Doctor UPI ID &amp; QR Scanner Directory
            </h3>
            <div className="grid gap-2.5 md:grid-cols-2 max-h-72 overflow-y-auto pr-1">
              {doctors.map((d) => {
                const isEditing = editingDocId === d.id;
                return (
                  <div
                    key={d.id}
                    className="glass-panel rounded-2xl p-3.5 text-xs space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="font-bold text-ink-primary">{d.fullName}</p>
                        <p className="text-[11px] text-ink-secondary">
                          {d.specialty} · UPI:{" "}
                          <strong className="text-ink-primary">
                            {d.upiId || "Not set"}
                          </strong>
                          {d.upiQrUrl ? " · QR Uploaded" : ""}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {savedDocId === d.id && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-brand dark:text-[#3CCAD6]">
                            <Check className="h-3.5 w-3.5" />
                            Saved
                          </span>
                        )}
                        <GlassButton
                          type="button"
                          variant="glass"
                          size="sm"
                          onClick={() => {
                            if (isEditing) {
                              setEditingDocId(null);
                            } else {
                              setEditingDocId(d.id);
                              setEditUpiId(d.upiId || "");
                              setEditQrUrl(d.upiQrUrl);
                            }
                          }}
                        >
                          {isEditing ? "Close" : "Edit UPI/QR"}
                        </GlassButton>
                        <button
                          type="button"
                          onClick={() => removeDoctor(d.id)}
                          aria-label={`Remove ${d.fullName}`}
                          className="p-1.5 text-coral-brand hover:scale-110 transition-transform"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {isEditing && (
                      <div className="space-y-2 border-t border-black/5 pt-2.5 dark:border-white/10">
                        <input
                          value={editUpiId}
                          onChange={(e) => setEditUpiId(e.target.value)}
                          placeholder="Enter Doctor UPI ID (e.g. doctor@okicici)"
                          className="glass-panel w-full rounded-xl px-3 py-2 text-xs text-ink-primary focus:outline-none"
                        />
                        <div className="flex items-center justify-between gap-2">
                          <label className="glass-panel flex flex-1 cursor-pointer items-center justify-between rounded-xl px-3 py-2">
                            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-ink-primary">
                              <Upload className="h-3.5 w-3.5 text-teal-brand dark:text-[#3CCAD6]" />
                              {editQrUrl ? "QR Image Ready" : "Upload QR Image"}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) =>
                                readQrFile(e.target.files?.[0], setEditQrUrl)
                              }
                              className="hidden"
                            />
                          </label>
                          <GlassButton
                            type="button"
                            variant="coral"
                            size="sm"
                            onClick={() => {
                              updateDoctorProfile(d.id, {
                                upiId: editUpiId.trim() || undefined,
                                upiQrUrl: editQrUrl,
                              });
                              setEditingDocId(null);
                              setSavedDocId(d.id);
                              setTimeout(() => setSavedDocId(null), 2000);
                            }}
                          >
                            Save
                          </GlassButton>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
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
