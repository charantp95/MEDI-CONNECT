"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { z } from "zod";
import { ArrowLeft, Building2, FileUp, ShieldCheck, Video } from "lucide-react";
import { useMediConnect } from "@/lib/store/MediConnectStore";
import { PatientShell } from "@/components/patient/PatientShell";
import { PaymentCheckoutModal } from "@/components/patient/PaymentCheckoutModal";
import { GlassButton, GlassCard, VerifiedBadge } from "@/components/ui";

const bookingSchema = z.object({
  patientName: z.string().min(2, "Patient name is required"),
  age: z.number().min(1, "Valid age required").max(120),
  gender: z.string().min(1),
  symptoms: z.string().min(8, "Please describe your symptoms (min 8 chars)"),
  preferredDate: z.string().min(1, "Select a preferred date"),
});

export default function BookAppointmentPage() {
  const params = useParams<{ doctorId: string }>();
  const router = useRouter();
  const { doctors, clinics, patientProfile, addAppointment, recordPayment } =
    useMediConnect();

  const doctor = doctors.find((d) => d.id === params.doctorId) ?? doctors[0];
  const clinic = clinics.find((c) => c.id === doctor.clinicId);

  const [patientName, setPatientName] = useState(patientProfile.fullName);
  const [age, setAge] = useState(String(patientProfile.age));
  const [gender, setGender] = useState(patientProfile.gender);
  const [symptoms, setSymptoms] = useState("");
  const [existingConditions, setExistingConditions] = useState("");
  const [preferredDate, setPreferredDate] = useState("2026-12-07");
  const [visitType, setVisitType] = useState<"in_clinic" | "virtual">("in_clinic");
  const [reportName, setReportName] = useState<string | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [createdAptId, setCreatedAptId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const parsed = bookingSchema.safeParse({
      patientName,
      age: Number(age),
      gender,
      symptoms,
      preferredDate,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Please check the form");
      return;
    }

    const created = addAppointment({
      patientId: "demo-patient-01",
      doctorId: doctor.id,
      clinicId: doctor.clinicId,
      patientName: parsed.data.patientName,
      age: parsed.data.age,
      gender: parsed.data.gender,
      symptoms: parsed.data.symptoms,
      existingConditions: existingConditions || undefined,
      reportName,
      preferredDate: parsed.data.preferredDate,
      visitType,
      fee: doctor.consultationFee,
    });

    setCreatedAptId(created.id);
  };

  return (
    <PatientShell>
      <div className="mx-auto max-w-3xl space-y-6">
        <Link
          href={`/patient/doctors/${doctor.id}`}
          className="inline-flex items-center gap-2 text-xs font-semibold text-ink-secondary hover:text-ink-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {doctor.fullName}
        </Link>

        <GlassCard variant="strong" radius="lg" className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/5 pb-5 dark:border-white/10">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="font-heading text-2xl font-bold text-ink-primary">
                  Make an Appointment
                </h1>
                <VerifiedBadge />
              </div>
              <p className="text-xs text-ink-secondary">
                {doctor.fullName} ({doctor.specialty}) · {clinic?.name}
              </p>
            </div>
            <div className="glass-panel rounded-2xl px-4 py-2 text-right">
              <span className="text-[11px] text-ink-secondary">Consultation Fee</span>
              <p className="font-heading text-xl font-extrabold text-teal-brand dark:text-[#3CCAD6]">
                ₹{doctor.consultationFee}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Visit Type Toggle */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setVisitType("in_clinic")}
                className={`focus-ring flex items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold transition-all ${
                  visitType === "in_clinic"
                    ? "bg-teal-brand text-white shadow-md"
                    : "glass-panel text-ink-secondary"
                }`}
              >
                <Building2 className="h-4 w-4" />
                In-Clinic Visit
              </button>
              <button
                type="button"
                onClick={() => setVisitType("virtual")}
                className={`focus-ring flex items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold transition-all ${
                  visitType === "virtual"
                    ? "bg-teal-brand text-white shadow-md"
                    : "glass-panel text-ink-secondary"
                }`}
              >
                <Video className="h-4 w-4" />
                Virtual Consult
              </button>
            </div>

            <div className="glass-panel flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs text-ink-secondary">
              <ShieldCheck className="h-4 w-4 shrink-0 text-teal-brand dark:text-[#3CCAD6]" />
              {visitType === "virtual"
                ? "Virtual consultations support instant on-spot payment via Doctor's UPI ID, QR Scanner, Card, or NetBanking."
                : "In-Clinic visits support UPI / QR Scanner payment now or Pay in Clinic at the reception desk."}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-ink-secondary">
                  Patient Name
                </span>
                <input
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                />
              </label>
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
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-ink-secondary">
                Symptoms / Diagnosis Details
              </span>
              <textarea
                rows={3}
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="Describe symptoms, duration, and severity..."
                className="glass-panel w-full rounded-2xl p-3.5 text-sm text-ink-primary focus:outline-none"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-ink-secondary">
                  Existing Conditions (Optional)
                </span>
                <input
                  value={existingConditions}
                  onChange={(e) => setExistingConditions(e.target.value)}
                  placeholder="e.g., Diabetes, Hypertension"
                  className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-ink-secondary">
                  Preferred Date
                </span>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                />
              </label>
            </div>

            {/* Optional Report Upload */}
            <label className="glass-panel flex cursor-pointer items-center justify-between rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <FileUp className="h-5 w-5 text-teal-brand dark:text-[#3CCAD6]" />
                <div>
                  <p className="text-xs font-semibold text-ink-primary">
                    {reportName
                      ? `Attached: ${reportName}`
                      : "Upload Lab Report / Prescription (Optional)"}
                  </p>
                  <p className="text-[11px] text-ink-secondary">
                    PDF, JPG, or PNG up to 10 MB
                  </p>
                </div>
              </div>
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={(e) => setReportName(e.target.files?.[0]?.name)}
                className="hidden"
              />
              <span className="rounded-full bg-teal-brand/12 px-3 py-1 text-xs font-semibold text-teal-brand dark:text-[#3CCAD6]">
                Choose File
              </span>
            </label>

            {error && (
              <p className="rounded-xl bg-coral-brand/15 px-3 py-2 text-xs font-medium text-coral-brand">
                {error}
              </p>
            )}

            <div className="flex items-center justify-between pt-2">
              <div className="text-xs text-ink-secondary">
                Consultation Fee:{" "}
                <strong className="text-base text-ink-primary">
                  ₹{doctor.consultationFee}
                </strong>
              </div>
              <GlassButton type="submit" variant="coral" size="lg" withHandle="check">
                Proceed to Payment
              </GlassButton>
            </div>
          </form>
        </GlassCard>
      </div>

      {createdAptId && (
        <PaymentCheckoutModal
          open={Boolean(createdAptId)}
          onClose={() => {
            setCreatedAptId(null);
            router.push("/patient/appointments");
          }}
          appointmentId={createdAptId}
          doctorName={doctor.fullName}
          specialty={doctor.specialty}
          clinicName={clinic?.name || "Hassan Clinic"}
          doctorUpiId={doctor.upiId}
          doctorQrUrl={doctor.upiQrUrl}
          visitType={visitType}
          amountInr={doctor.consultationFee}
          onSuccess={(method, status, txnId) => {
            recordPayment(createdAptId, method, status, txnId);
          }}
        />
      )}
    </PatientShell>
  );
}
