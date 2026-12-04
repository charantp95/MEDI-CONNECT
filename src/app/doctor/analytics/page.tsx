"use client";

import React from "react";
import { Activity, DollarSign, Star, Users } from "lucide-react";
import { useMediConnect } from "@/lib/store/MediConnectStore";
import { DoctorShell } from "@/components/doctor/DoctorShell";
import { GlassCard, StatCard } from "@/components/ui";

export default function DoctorAnalyticsPage() {
  const { doctors, reviews, appointments } = useMediConnect();
  const doc = doctors[0];
  const docReviews = reviews.filter((r) => r.doctorId === doc.id);
  const completedCount = appointments.filter((a) => a.status === "completed").length;

  return (
    <DoctorShell>
      <div className="space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-teal-brand dark:text-[#3CCAD6]">
            Performance &amp; Outcomes
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
            Practice Analytics
          </h1>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Patients Served"
            value={String(1280 + completedCount)}
            accent="teal"
            chartType="bars"
            icon={<Users className="h-4 w-4" />}
          />
          <StatCard
            label="Rating Trend"
            value={doc.avgRating.toFixed(1)}
            unit="/ 5"
            accent="coral"
            chartType="line"
            icon={<Star className="h-4 w-4" />}
          />
          <StatCard
            label="Monthly Earnings"
            value="₹84,500"
            accent="teal"
            chartType="bars"
            icon={<DollarSign className="h-4 w-4" />}
          />
          <StatCard
            label="Surgeries Logged"
            value={String(doc.surgeriesCount)}
            accent="coral"
            chartType="line"
            icon={<Activity className="h-4 w-4" />}
          />
        </div>

        <GlassCard variant="strong" className="p-6 space-y-4">
          <h2 className="font-heading text-lg font-bold text-ink-primary">
            Patient Review Feed
          </h2>
          <div className="space-y-3">
            {docReviews.map((rev) => (
              <div key={rev.id} className="glass-panel rounded-2xl p-4 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-ink-primary">{rev.patientName}</span>
                  <span className="font-semibold text-amber-rating">
                    {rev.rating}.0 ★ · {rev.createdAt}
                  </span>
                </div>
                <p className="text-xs text-ink-secondary">{rev.comment}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </DoctorShell>
  );
}
