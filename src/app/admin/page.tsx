"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Building2,
  Calendar,
  Check,
  CheckSquare,
  Megaphone,
  Stethoscope,
  Users,
} from "lucide-react";
import { useMediConnect } from "@/lib/store/MediConnectStore";
import { AdminShell } from "@/components/admin/AdminShell";
import { GlassButton, GlassCard, StatCard } from "@/components/ui";

export default function AdminOverviewPage() {
  const {
    doctors,
    clinics,
    appointments,
    platformUsers,
    complaints,
    broadcastAnnouncement,
  } = useMediConnect();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [sent, setSent] = useState(false);

  const pendingDocs = doctors.filter((d) => d.verificationStatus === "pending");
  const openComplaints = complaints.filter((c) => c.status === "open");

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    broadcastAnnouncement(title.trim(), body.trim());
    setTitle("");
    setBody("");
    setSent(true);
    setTimeout(() => setSent(false), 2500);
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-coral-brand">
              Full Platform Authority
            </p>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
              Admin Overview Dashboard
            </h1>
          </div>
          <div className="flex gap-2">
            <Link href="/admin/verifications">
              <GlassButton variant="teal" size="sm">
                Review Queue ({pendingDocs.length})
              </GlassButton>
            </Link>
            <Link href="/admin/users">
              <GlassButton variant="coral" size="sm">
                Complaints ({openComplaints.length})
              </GlassButton>
            </Link>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Doctors"
            value={String(doctors.length)}
            accent="teal"
            chartType="bars"
            icon={<Stethoscope className="h-4 w-4" />}
          />
          <StatCard
            label="Registered Users"
            value={String(platformUsers.length)}
            accent="teal"
            chartType="line"
            icon={<Users className="h-4 w-4" />}
          />
          <StatCard
            label="Clinics & Hospitals"
            value={String(clinics.length)}
            accent="coral"
            chartType="bars"
            icon={<Building2 className="h-4 w-4" />}
          />
          <StatCard
            label="Total Bookings"
            value={String(appointments.length)}
            accent="coral"
            chartType="line"
            icon={<Calendar className="h-4 w-4" />}
          />
        </div>

        {/* Queues & Broadcast */}
        <div className="grid gap-6 lg:grid-cols-12">
          <GlassCard variant="strong" className="p-6 space-y-4 lg:col-span-6">
            <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-ink-primary">
              <Megaphone className="h-5 w-5 text-coral-brand" />
              Broadcast Announcement
            </h2>
            <form onSubmit={handleBroadcast} className="space-y-3">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Announcement title (e.g., Monsoon Health Camp)"
                className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
              />
              <textarea
                rows={3}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Message to broadcast to all patients and doctors..."
                className="glass-panel w-full rounded-2xl p-3.5 text-sm text-ink-primary focus:outline-none"
              />
              <div className="flex items-center justify-between">
                {sent ? (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-brand dark:text-[#3CCAD6]">
                    <Check className="h-4 w-4" />
                    Broadcast sent &amp; logged
                  </span>
                ) : (
                  <span />
                )}
                <GlassButton type="submit" variant="coral" size="md">
                  Send Broadcast
                </GlassButton>
              </div>
            </form>
          </GlassCard>

          <GlassCard variant="strong" className="p-6 space-y-4 lg:col-span-6">
            <h2 className="font-heading text-lg font-bold text-ink-primary">
              Action Queues
            </h2>
            <div className="space-y-3">
              <Link
                href="/admin/verifications"
                className="glass-panel flex items-center justify-between rounded-2xl p-4 hover:scale-[1.01] transition-transform"
              >
                <div className="flex items-center gap-3">
                  <CheckSquare className="h-5 w-5 text-teal-brand dark:text-[#3CCAD6]" />
                  <div>
                    <p className="text-sm font-bold text-ink-primary">
                      Pending Doctor Verifications
                    </p>
                    <p className="text-xs text-ink-secondary">
                      Inspect KMC registration &amp; certificates
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-teal-brand px-3 py-1 text-xs font-bold text-white">
                  {pendingDocs.length}
                </span>
              </Link>

              <Link
                href="/admin/users"
                className="glass-panel flex items-center justify-between rounded-2xl p-4 hover:scale-[1.01] transition-transform"
              >
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-5 w-5 text-coral-brand" />
                  <div>
                    <p className="text-sm font-bold text-ink-primary">
                      Open Malpractice &amp; Conduct Flags
                    </p>
                    <p className="text-xs text-ink-secondary">
                      Warn, suspend, or permanently block accounts
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-coral-brand px-3 py-1 text-xs font-bold text-white">
                  {openComplaints.length}
                </span>
              </Link>
            </div>
          </GlassCard>
        </div>
      </div>
    </AdminShell>
  );
}
