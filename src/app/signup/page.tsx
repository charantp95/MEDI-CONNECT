"use client";

import React, { useState } from "react";
import Link from "next/link";
import { z } from "zod";
import { Stethoscope, User } from "lucide-react";
import { MediConnectLogo } from "@/components/brand/MediConnectLogo";
import { GlassButton, GlassCard, ThemeToggle } from "@/components/ui";
import type { UserRole } from "@/types/database";

const signupSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function SignupPage() {
  const [role, setRole] = useState<Exclude<UserRole, "admin">>("patient");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("28");
  const [gender, setGender] = useState("Female");
  const [bloodGroup, setBloodGroup] = useState("O+");
  const [address, setAddress] = useState("Hassan, Karnataka");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const parsed = signupSchema.safeParse({ fullName, email, phone, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Please check your details");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          fullName,
          role,
          action: "signup",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Signup failed");
        return;
      }
      if (role === "patient") {
        try {
          window.localStorage.setItem(
            "mc_patient_profile",
            JSON.stringify({
              fullName,
              age: Number(age) || 28,
              gender,
              bloodGroup,
              phone,
              address,
              medicalHistory: ["No known drug allergies"],
            })
          );
        } catch {}
      }
      window.location.assign(role === "doctor" ? "/doctor" : "/patient");
    } catch {
      setError("Could not complete signup. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between p-4 sm:p-8">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between">
        <Link href="/">
          <MediConnectLogo variant="full" size="md" />
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/login">
            <GlassButton variant="glass" size="sm">
              Sign In
            </GlassButton>
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto my-8 w-full max-w-lg">
        <GlassCard variant="strong" radius="lg" className="p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-1">
            <h1 className="font-heading text-2xl font-bold text-ink-primary">
              Create Your MediConnect Account
            </h1>
            <p className="text-xs text-ink-secondary">
              Join as a Patient or register as a Doctor for verification
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 rounded-full glass-panel p-1">
            <button
              type="button"
              onClick={() => setRole("patient")}
              className={`focus-ring flex items-center justify-center gap-2 rounded-full py-2 text-xs font-semibold transition-all ${
                role === "patient"
                  ? "bg-teal-brand text-white shadow"
                  : "text-ink-secondary"
              }`}
            >
              <User className="h-3.5 w-3.5" />
              Patient
            </button>
            <button
              type="button"
              onClick={() => setRole("doctor")}
              className={`focus-ring flex items-center justify-center gap-2 rounded-full py-2 text-xs font-semibold transition-all ${
                role === "doctor"
                  ? "bg-teal-brand text-white shadow"
                  : "text-ink-secondary"
              }`}
            >
              <Stethoscope className="h-3.5 w-3.5" />
              Doctor
            </button>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-ink-secondary">Full Name</span>
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-ink-secondary">Phone</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                />
              </label>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-ink-secondary">Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-ink-secondary">Password</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                />
              </label>
            </div>

            {role === "patient" && (
              <div className="grid gap-3 sm:grid-cols-3">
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
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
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
            )}

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-ink-secondary">
                {role === "patient" ? "Address" : "Clinic City / Location"}
              </span>
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
              />
            </label>

            {error && (
              <p className="rounded-xl bg-coral-brand/15 px-3 py-2 text-xs font-medium text-coral-brand">
                {error}
              </p>
            )}

            <GlassButton
              type="submit"
              variant="coral"
              size="lg"
              withHandle="check"
              loading={loading}
              className="w-full justify-between"
            >
              {role === "doctor"
                ? "Continue to Doctor Portal"
                : "Create Patient Account"}
            </GlassButton>
          </form>
        </GlassCard>
      </main>

      <footer className="text-center text-xs text-ink-secondary">
        MediConnect is a booking platform and does not provide emergency services or
        medical diagnosis.
      </footer>
    </div>
  );
}
