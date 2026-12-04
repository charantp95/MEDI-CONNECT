"use client";

import React, { useState } from "react";
import { AlertTriangle, Ban, Search, ShieldAlert } from "lucide-react";
import { useMediConnect } from "@/lib/store/MediConnectStore";
import { AdminShell } from "@/components/admin/AdminShell";
import { GlassButton, GlassCard } from "@/components/ui";

export default function AdminUsersMalpracticePage() {
  const { platformUsers, complaints, moderateUser } = useMediConnect();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | "patient" | "doctor">("all");

  const filteredUsers = platformUsers.filter((u) => {
    if (roleFilter !== "all" && u.role !== roleFilter) return false;
    if (
      search.trim() &&
      !u.fullName.toLowerCase().includes(search.toLowerCase()) &&
      !u.email.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-coral-brand">
            Safety &amp; Enforcement
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
            User Management &amp; Malpractice Control
          </h1>
        </div>

        {/* Malpractice Complaints */}
        <GlassCard variant="strong" className="p-6 space-y-4">
          <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-ink-primary">
            <ShieldAlert className="h-5 w-5 text-coral-brand" />
            Malpractice &amp; Conduct Complaints ({complaints.length})
          </h2>

          <div className="space-y-3">
            {complaints.map((c) => (
              <div
                key={c.id}
                className="glass-panel flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-ink-primary">{c.targetName}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-semibold ${
                        c.status === "open"
                          ? "bg-coral-brand/15 text-coral-brand"
                          : "bg-mint-verified text-[#0A5C64]"
                      }`}
                    >
                      {c.status}
                    </span>
                  </div>
                  <p className="text-ink-secondary">
                    Reported by <strong>{c.reporterName}</strong> on {c.createdAt}:{" "}
                    {c.reason}
                  </p>
                  {c.adminAction && (
                    <p className="font-semibold text-teal-brand dark:text-[#3CCAD6]">
                      Action taken: {c.adminAction}
                    </p>
                  )}
                </div>

                {c.status === "open" && (
                  <div className="flex flex-wrap gap-2 shrink-0">
                    <GlassButton
                      variant="glass"
                      size="sm"
                      onClick={() => moderateUser(c.targetUserId, "warned", c.id)}
                    >
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-rating" />
                      Warn
                    </GlassButton>
                    <GlassButton
                      variant="glass"
                      size="sm"
                      onClick={() => moderateUser(c.targetUserId, "suspended", c.id)}
                    >
                      Suspend
                    </GlassButton>
                    <GlassButton
                      variant="coral"
                      size="sm"
                      onClick={() => moderateUser(c.targetUserId, "blocked", c.id)}
                    >
                      <Ban className="h-3.5 w-3.5" />
                      Block
                    </GlassButton>
                  </div>
                )}
              </div>
            ))}
          </div>
        </GlassCard>

        {/* All Users Directory */}
        <GlassCard className="p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-heading text-lg font-bold text-ink-primary">
              All Platform Users
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <div className="glass-panel flex items-center gap-2 rounded-full px-3.5 py-1.5">
                <Search className="h-3.5 w-3.5 text-ink-secondary" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search user..."
                  className="bg-transparent text-xs text-ink-primary focus:outline-none"
                />
              </div>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value as typeof roleFilter)}
                className="glass-panel rounded-full px-3 py-1.5 text-xs font-semibold text-ink-primary focus:outline-none"
              >
                <option value="all">All Roles</option>
                <option value="patient">Patients</option>
                <option value="doctor">Doctors</option>
              </select>
            </div>
          </div>

          <div className="space-y-2.5">
            {filteredUsers.map((u) => (
              <div
                key={u.id}
                className="glass-panel flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-ink-primary">{u.fullName}</span>
                    <span className="rounded-full bg-teal-brand/12 px-2 py-0.5 font-semibold text-teal-brand dark:text-[#3CCAD6]">
                      {u.role}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 font-semibold ${
                        u.status === "active"
                          ? "bg-mint-verified text-[#0A5C64]"
                          : "bg-coral-brand/15 text-coral-brand"
                      }`}
                    >
                      {u.status}
                    </span>
                  </div>
                  <p className="text-ink-secondary mt-0.5">
                    {u.email} · {u.phone}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {u.status !== "active" && (
                    <GlassButton
                      variant="teal"
                      size="sm"
                      onClick={() => moderateUser(u.id, "active")}
                    >
                      Restore Active
                    </GlassButton>
                  )}
                  <GlassButton
                    variant="glass"
                    size="sm"
                    onClick={() => moderateUser(u.id, "warned")}
                  >
                    Warn
                  </GlassButton>
                  <GlassButton
                    variant="glass"
                    size="sm"
                    onClick={() => moderateUser(u.id, "suspended")}
                  >
                    Suspend
                  </GlassButton>
                  <GlassButton
                    variant="coral"
                    size="sm"
                    onClick={() => moderateUser(u.id, "blocked")}
                  >
                    Block
                  </GlassButton>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </AdminShell>
  );
}
