"use client";

import React, { useState } from "react";
import { z } from "zod";
import { CheckCircle2, FileUp, Plus, Trash2 } from "lucide-react";
import { HASSAN_CENTER } from "@/data/seed-data";
import { useMediConnect } from "@/lib/store/MediConnectStore";
import { DoctorShell } from "@/components/doctor/DoctorShell";
import { GlassButton, GlassCard } from "@/components/ui";

const SPECIALTIES = [
  "Cardiology",
  "Nephrology",
  "Neurosurgery",
  "Neurology",
  "Orthopedics",
  "Pediatrics",
  "Gynecology",
  "Dermatology",
  "ENT",
  "General Medicine",
  "Nutrition",
];

const doctorRegSchema = z.object({
  fullName: z.string().min(3, "Doctor name is required"),
  registrationNo: z.string().min(4, "Medical registration number is required"),
  specialty: z.string().min(2),
  experienceYears: z.number().min(0),
  consultationFee: z.number().min(100),
});

export default function DoctorRegisterPage() {
  const { clinics, submitDoctorApplication } = useMediConnect();

  const [fullName, setFullName] = useState("");
  const [specialty, setSpecialty] = useState("Cardiology");
  const [gender, setGender] = useState<"Male" | "Female">("Female");
  const [registrationNo, setRegistrationNo] = useState("");
  const [certificateName, setCertificateName] = useState<string>("");
  const [clinicMode, setClinicMode] = useState<"existing" | "new">("existing");
  const [clinicId, setClinicId] = useState(clinics[0]?.id ?? "clinic-1");
  const [newClinicName, setNewClinicName] = useState("");
  const [newClinicAddress, setNewClinicAddress] = useState("");
  const [experienceYears, setExperienceYears] = useState("8");
  const [surgeriesCount, setSurgeriesCount] = useState("150");
  const [consultationFee, setConsultationFee] = useState("600");
  const [upiId, setUpiId] = useState("");
  const [upiQrUrl, setUpiQrUrl] = useState<string | undefined>(undefined);
  const [workingHours, setWorkingHours] = useState("09:30 AM - 05:30 PM");
  const [languages, setLanguages] = useState("English, Kannada");
  const [bio, setBio] = useState("");

  const [qualifications, setQualifications] = useState([
    { degree: "MBBS", college: "Bangalore Medical College", year: 2014 },
  ]);
  const [achievements, setAchievements] = useState([
    { title: "Clinical Excellence Citation", year: 2023 },
  ]);

  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = doctorRegSchema.safeParse({
      fullName,
      registrationNo,
      specialty,
      experienceYears: Number(experienceYears),
      consultationFee: Number(consultationFee),
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Check required fields");
      return;
    }

    const initials = fullName
      .replace(/^Dr\.?\s*/i, "")
      .split(" ")
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    submitDoctorApplication(
      {
        clinicId,
        fullName: fullName.startsWith("Dr.") ? fullName : `Dr. ${fullName}`,
        initials: initials || "DR",
        specialty,
        gender,
        registrationNo,
        experienceYears: Number(experienceYears) || 0,
        surgeriesCount: Number(surgeriesCount) || 0,
        consultationFee: Number(consultationFee) || 500,
        upiId: upiId.trim() || undefined,
        upiQrUrl,
        languages: languages.split(",").map((s) => s.trim()).filter(Boolean),
        workingDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        workingHours,
        isOnline: true,
        bio: bio || `${specialty} specialist serving Hassan.`,
        qualifications,
        achievements,
      },
      clinicMode === "new" && newClinicName
        ? {
            name: newClinicName,
            address: newClinicAddress || "Hassan, Karnataka",
            city: "Hassan",
            lat: HASSAN_CENTER.lat + 0.004,
            lng: HASSAN_CENTER.lng - 0.003,
            phone: "+91 8172 250000",
            photos: ["Consultation Suite", "Clinic Lobby"],
          }
        : undefined
    );

    setSubmitted(true);
  };

  return (
    <DoctorShell>
      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-teal-brand dark:text-[#3CCAD6]">
            Admin Verification Submission
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
            Doctor Registration &amp; Credentials
          </h1>
          <p className="mt-1 text-xs text-ink-secondary">
            New applications enter <strong>Pending Verification</strong> until approved by
            an Admin.
          </p>
        </div>

        {submitted ? (
          <GlassCard variant="mint" radius="lg" className="p-8 text-center space-y-3">
            <CheckCircle2 className="mx-auto h-10 w-10 text-teal-brand" />
            <h2 className="font-heading text-xl font-bold text-[#0A5C64]">
              Application Submitted for Verification
            </h2>
            <p className="text-xs text-[#0A5C64]/80">
              Your credentials are now visible in the Admin Verification Queue.
            </p>
          </GlassCard>
        ) : (
          <GlassCard variant="strong" radius="lg" className="p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-ink-secondary">Full Name</span>
                  <input
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Dr. Kavya Rao"
                    className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-ink-secondary">Specialty</span>
                  <select
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                    className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                  >
                    {SPECIALTIES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-ink-secondary">Gender</span>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as "Male" | "Female")}
                    className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                  </select>
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-ink-secondary">
                    Medical Registration Number
                  </span>
                  <input
                    value={registrationNo}
                    onChange={(e) => setRegistrationNo(e.target.value)}
                    placeholder="KMC-92841"
                    className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                  />
                </label>

                <label className="glass-panel flex cursor-pointer items-center justify-between rounded-2xl px-4 py-2.5">
                  <span className="flex items-center gap-2 text-xs font-semibold text-ink-primary">
                    <FileUp className="h-4 w-4 text-teal-brand dark:text-[#3CCAD6]" />
                    {certificateName || "Upload Registration Certificate"}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.png,.jpg"
                    onChange={(e) => setCertificateName(e.target.files?.[0]?.name || "")}
                    className="hidden"
                  />
                  <span className="text-[11px] font-bold text-teal-brand dark:text-[#3CCAD6]">
                    Browse
                  </span>
                </label>
              </div>

              {/* Linked Clinic */}
              <div className="glass-panel rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-ink-primary">
                    Linked Hospital / Clinic
                  </span>
                  <div className="flex gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setClinicMode("existing")}
                      className={`rounded-full px-3 py-1 font-semibold ${
                        clinicMode === "existing"
                          ? "bg-teal-brand text-white"
                          : "glass-panel text-ink-secondary"
                      }`}
                    >
                      Select Existing
                    </button>
                    <button
                      type="button"
                      onClick={() => setClinicMode("new")}
                      className={`rounded-full px-3 py-1 font-semibold ${
                        clinicMode === "new"
                          ? "bg-teal-brand text-white"
                          : "glass-panel text-ink-secondary"
                      }`}
                    >
                      Create New
                    </button>
                  </div>
                </div>

                {clinicMode === "existing" ? (
                  <select
                    value={clinicId}
                    onChange={(e) => setClinicId(e.target.value)}
                    className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                  >
                    {clinics.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} — {c.address}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      value={newClinicName}
                      onChange={(e) => setNewClinicName(e.target.value)}
                      placeholder="New Clinic Name"
                      className="glass-panel rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                    />
                    <input
                      value={newClinicAddress}
                      onChange={(e) => setNewClinicAddress(e.target.value)}
                      placeholder="Clinic Address in Hassan"
                      className="glass-panel rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* Repeatable Qualifications */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-ink-primary">
                    Education &amp; Qualifications
                  </span>
                  <GlassButton
                    type="button"
                    variant="glass"
                    size="sm"
                    onClick={() =>
                      setQualifications((prev) => [
                        ...prev,
                        { degree: "", college: "", year: 2020 },
                      ])
                    }
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Degree
                  </GlassButton>
                </div>

                {qualifications.map((q, idx) => (
                  <div key={idx} className="grid gap-2 sm:grid-cols-12 items-center">
                    <input
                      value={q.degree}
                      onChange={(e) =>
                        setQualifications((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, degree: e.target.value } : item
                          )
                        )
                      }
                      placeholder="Degree (e.g. MD / DM)"
                      className="glass-panel rounded-2xl px-3 py-2 text-xs text-ink-primary sm:col-span-4 focus:outline-none"
                    />
                    <input
                      value={q.college}
                      onChange={(e) =>
                        setQualifications((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, college: e.target.value } : item
                          )
                        )
                      }
                      placeholder="College / Institute"
                      className="glass-panel rounded-2xl px-3 py-2 text-xs text-ink-primary sm:col-span-5 focus:outline-none"
                    />
                    <input
                      type="number"
                      value={q.year}
                      onChange={(e) =>
                        setQualifications((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, year: Number(e.target.value) } : item
                          )
                        )
                      }
                      className="glass-panel rounded-2xl px-3 py-2 text-xs text-ink-primary sm:col-span-2 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setQualifications((prev) => prev.filter((_, i) => i !== idx))
                      }
                      aria-label="Remove degree"
                      className="flex justify-center text-coral-brand sm:col-span-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Repeatable Achievements */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-ink-primary">
                    Achievements &amp; Awards
                  </span>
                  <GlassButton
                    type="button"
                    variant="glass"
                    size="sm"
                    onClick={() =>
                      setAchievements((prev) => [...prev, { title: "", year: 2024 }])
                    }
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Award
                  </GlassButton>
                </div>

                {achievements.map((a, idx) => (
                  <div key={idx} className="grid gap-2 sm:grid-cols-12 items-center">
                    <input
                      value={a.title}
                      onChange={(e) =>
                        setAchievements((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, title: e.target.value } : item
                          )
                        )
                      }
                      placeholder="Achievement title"
                      className="glass-panel rounded-2xl px-3 py-2 text-xs text-ink-primary sm:col-span-9 focus:outline-none"
                    />
                    <input
                      type="number"
                      value={a.year}
                      onChange={(e) =>
                        setAchievements((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, year: Number(e.target.value) } : item
                          )
                        )
                      }
                      className="glass-panel rounded-2xl px-3 py-2 text-xs text-ink-primary sm:col-span-2 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setAchievements((prev) => prev.filter((_, i) => i !== idx))
                      }
                      aria-label="Remove award"
                      className="flex justify-center text-coral-brand sm:col-span-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-4">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-ink-secondary">
                    Experience (yrs)
                  </span>
                  <input
                    type="number"
                    value={experienceYears}
                    onChange={(e) => setExperienceYears(e.target.value)}
                    className="glass-panel w-full rounded-2xl px-3 py-2 text-sm text-ink-primary focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-ink-secondary">
                    Surgeries Count
                  </span>
                  <input
                    type="number"
                    value={surgeriesCount}
                    onChange={(e) => setSurgeriesCount(e.target.value)}
                    className="glass-panel w-full rounded-2xl px-3 py-2 text-sm text-ink-primary focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-ink-secondary">
                    Consult Fee (₹)
                  </span>
                  <input
                    type="number"
                    value={consultationFee}
                    onChange={(e) => setConsultationFee(e.target.value)}
                    className="glass-panel w-full rounded-2xl px-3 py-2 text-sm text-ink-primary focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-ink-secondary">
                    Languages
                  </span>
                  <input
                    value={languages}
                    onChange={(e) => setLanguages(e.target.value)}
                    className="glass-panel w-full rounded-2xl px-3 py-2 text-sm text-ink-primary focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-ink-secondary">
                    Doctor UPI ID (Optional)
                  </span>
                  <input
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="e.g. dr.kavya@okaxis"
                    className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                  />
                </label>

                <label className="glass-panel flex cursor-pointer items-center justify-between rounded-2xl px-4 py-2.5 mt-5">
                  <span className="flex items-center gap-2 text-xs font-semibold text-ink-primary">
                    <FileUp className="h-4 w-4 text-teal-brand dark:text-[#3CCAD6]" />
                    {upiQrUrl ? "UPI QR Image Attached" : "Upload UPI QR Scanner"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = () => {
                        if (typeof reader.result === "string") setUpiQrUrl(reader.result);
                      };
                      reader.readAsDataURL(file);
                    }}
                    className="hidden"
                  />
                  <span className="text-[11px] font-bold text-teal-brand dark:text-[#3CCAD6]">
                    Browse
                  </span>
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-ink-secondary">
                    Working Hours
                  </span>
                  <input
                    value={workingHours}
                    onChange={(e) => setWorkingHours(e.target.value)}
                    className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-ink-secondary">
                    Short Bio
                  </span>
                  <input
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Clinical focus & patient philosophy"
                    className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                  />
                </label>
              </div>

              {error && (
                <p className="rounded-xl bg-coral-brand/15 px-3 py-2 text-xs font-medium text-coral-brand">
                  {error}
                </p>
              )}

              <div className="flex justify-end">
                <GlassButton type="submit" variant="coral" size="lg" withHandle="check">
                  Submit for Admin Verification
                </GlassButton>
              </div>
            </form>
          </GlassCard>
        )}
      </div>
    </DoctorShell>
  );
}
