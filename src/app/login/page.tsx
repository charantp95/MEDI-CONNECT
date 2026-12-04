"use client";

import React, { useState } from "react";
import Link from "next/link";
import { z } from "zod";
import {
  Lock,
  Mail,
  Phone,
  Shield,
  Stethoscope,
  User,
} from "lucide-react";
import { MediConnectLogo } from "@/components/brand/MediConnectLogo";
import { GlassButton, GlassCard, ThemeToggle } from "@/components/ui";
import { createClient } from "@/lib/supabase/client";
import type { UserRole } from "@/types/database";

const emailLoginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function LoginPage() {
  const [authMode, setAuthMode] = useState<"email" | "phone">("email");
  const [role, setRole] = useState<UserRole>("patient");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const goRoleHome = (targetRole: UserRole) => {
    const dest =
      targetRole === "doctor"
        ? "/doctor"
        : targetRole === "admin"
          ? "/admin"
          : "/patient";
    window.location.assign(dest);
  };

  const handleDemoLogin = async (targetRole: UserRole) => {
    setError(null);
    setLoading(true);
    try {
      const demoEmail =
        targetRole === "doctor"
          ? "dr.ananya@mediconnect.in"
          : targetRole === "admin"
            ? "admin@mediconnect.in"
            : "patient@mediconnect.in";

      const res = await fetch("/api/auth/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: demoEmail, role: targetRole, action: "demo" }),
      });
      if (!res.ok) throw new Error("Failed to sign in");
      goRoleHome(targetRole);
    } catch {
      setError("Could not start demo session. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (authMode === "phone") {
      if (!otpSent) {
        if (phone.trim().length < 10) {
          setError("Enter a valid 10-digit phone number.");
          return;
        }
        setOtpSent(true);
        return;
      }
      if (otp.trim().length < 4) {
        setError("Enter the 4–6 digit OTP (use 123456 in demo mode).");
        return;
      }
      await handleDemoLogin(role);
      return;
    }

    const parsed = emailLoginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Invalid input");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      if (supabase) {
        const { error: sbError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (sbError) {
          setError(sbError.message);
          setLoading(false);
          return;
        }
        goRoleHome(role);
        return;
      }

      // Fallback demo session when Supabase keys are missing
      const res = await fetch("/api/auth/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role, action: "login" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }
      goRoleHome(data.session?.role || role);
    } catch {
      setError("Unable to sign in right now.");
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
          <Link href="/signup">
            <GlassButton variant="glass" size="sm">
              Create Account
            </GlassButton>
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto my-8 w-full max-w-md space-y-5">
        <GlassCard variant="strong" radius="lg" className="p-6 sm:p-8 space-y-6">
          <div className="space-y-1 text-center">
            <h1 className="font-heading text-2xl font-bold text-ink-primary">
              Welcome Back
            </h1>
            <p className="text-xs text-ink-secondary">
              Sign in as a Patient, Doctor, or Admin
            </p>
          </div>

          {/* Role Selector */}
          <div className="grid grid-cols-3 gap-2 rounded-full glass-panel p-1">
            {(
              [
                { id: "patient", label: "Patient", icon: <User className="h-3.5 w-3.5" /> },
                { id: "doctor", label: "Doctor", icon: <Stethoscope className="h-3.5 w-3.5" /> },
                { id: "admin", label: "Admin", icon: <Shield className="h-3.5 w-3.5" /> },
              ] as const
            ).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRole(r.id)}
                className={`focus-ring flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-semibold transition-all ${
                  role === r.id
                    ? "bg-teal-brand text-white shadow-md"
                    : "text-ink-secondary hover:text-ink-primary"
                }`}
              >
                {r.icon}
                {r.label}
              </button>
            ))}
          </div>

          {/* Email vs Phone OTP Switch */}
          <div className="flex justify-center gap-4 text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                setAuthMode("email");
                setError(null);
              }}
              className={`pb-1 border-b-2 transition-colors ${
                authMode === "email"
                  ? "border-teal-brand text-teal-brand dark:text-[#3CCAD6]"
                  : "border-transparent text-ink-secondary"
              }`}
            >
              Email &amp; Password
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode("phone");
                setError(null);
              }}
              className={`pb-1 border-b-2 transition-colors ${
                authMode === "phone"
                  ? "border-teal-brand text-teal-brand dark:text-[#3CCAD6]"
                  : "border-transparent text-ink-secondary"
              }`}
            >
              Phone OTP (Optional)
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {authMode === "email" ? (
              <>
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-ink-secondary">
                    Email Address
                  </span>
                  <div className="glass-panel flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5">
                    <Mail className="h-4 w-4 text-ink-secondary" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-transparent text-sm text-ink-primary placeholder:text-ink-secondary/60 focus:outline-none"
                    />
                  </div>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-ink-secondary">
                    Password
                  </span>
                  <div className="glass-panel flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5">
                    <Lock className="h-4 w-4 text-ink-secondary" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-transparent text-sm text-ink-primary placeholder:text-ink-secondary/60 focus:outline-none"
                    />
                  </div>
                </label>
              </>
            ) : (
              <>
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-ink-secondary">
                    Mobile Number
                  </span>
                  <div className="glass-panel flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5">
                    <Phone className="h-4 w-4 text-ink-secondary" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full bg-transparent text-sm text-ink-primary placeholder:text-ink-secondary/60 focus:outline-none"
                    />
                  </div>
                </label>

                {otpSent && (
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-ink-secondary">
                      Enter OTP (Demo: 123456)
                    </span>
                    <div className="glass-panel flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5">
                      <input
                        type="text"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        placeholder="123456"
                        className="w-full bg-transparent text-sm text-ink-primary placeholder:text-ink-secondary/60 focus:outline-none"
                      />
                    </div>
                  </label>
                )}
              </>
            )}

            {error && (
              <p className="rounded-xl bg-coral-brand/15 px-3 py-2 text-xs font-medium text-coral-brand">
                {error}
              </p>
            )}

            <GlassButton
              type="submit"
              variant="coral"
              size="lg"
              withHandle="arrow"
              loading={loading}
              className="w-full justify-between"
            >
              {authMode === "phone" && !otpSent ? "Send OTP" : "Sign In"}
            </GlassButton>
          </form>

          {/* One-Click Demo Access */}
          <div className="border-t border-black/5 pt-4 dark:border-white/10 space-y-2.5">
            <p className="text-center text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
              Instant Demo Access (Seed Mode)
            </p>
            <div className="grid grid-cols-3 gap-2">
              <GlassButton
                variant="glass"
                size="sm"
                onClick={() => handleDemoLogin("patient")}
              >
                Patient
              </GlassButton>
              <GlassButton
                variant="glass"
                size="sm"
                onClick={() => handleDemoLogin("doctor")}
              >
                Doctor
              </GlassButton>
              <GlassButton
                variant="glass"
                size="sm"
                onClick={() => handleDemoLogin("admin")}
              >
                Admin
              </GlassButton>
            </div>
          </div>
        </GlassCard>
      </main>

      <footer className="text-center text-xs text-ink-secondary">
        MediConnect is a booking platform and does not provide emergency services or
        medical diagnosis.
      </footer>
    </div>
  );
}
