"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Clock, XCircle } from "lucide-react";
import type { AppointmentStatus } from "@/types/database";
import { cn } from "@/lib/utils";

const STEPS: { key: AppointmentStatus; label: string }[] = [
  { key: "pending", label: "Pending" },
  { key: "accepted", label: "Accepted" },
  { key: "scheduled", label: "Scheduled" },
  { key: "completed", label: "Completed" },
];

const ORDER: Record<AppointmentStatus, number> = {
  pending: 0,
  accepted: 1,
  scheduled: 2,
  completed: 3,
  rejected: -1,
  cancelled: -1,
};

export function StatusTimeline({
  status,
  scheduledAt,
  rejectionReason,
}: {
  status: AppointmentStatus;
  scheduledAt?: string;
  rejectionReason?: string;
}) {
  if (status === "rejected" || status === "cancelled") {
    return (
      <div className="flex items-center gap-2 rounded-2xl bg-coral-brand/12 px-3.5 py-2.5 text-xs font-semibold text-coral-brand">
        <XCircle className="h-4 w-4 shrink-0" />
        <span>
          Appointment {status}
          {rejectionReason ? ` — ${rejectionReason}` : ""}
        </span>
      </div>
    );
  }

  const currentIdx = ORDER[status];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        {STEPS.map((step, idx) => {
          const done = idx <= currentIdx;
          const active = idx === currentIdx;
          return (
            <React.Fragment key={step.key}>
              <div className="flex flex-col items-center gap-1 text-center">
                <div
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-colors",
                    done
                      ? "bg-teal-brand text-white shadow-[0_0_12px_rgba(14,124,134,0.4)]"
                      : "glass-panel text-ink-secondary"
                  )}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                </div>
                <span
                  className={cn(
                    "text-[11px] font-semibold",
                    active
                      ? "text-teal-brand dark:text-[#3CCAD6]"
                      : done
                        ? "text-ink-primary"
                        : "text-ink-secondary"
                  )}
                >
                  {step.label}
                </span>
              </div>
              {idx < STEPS.length - 1 && (
                <div className="h-0.5 flex-1 rounded-full bg-ink-secondary/20 overflow-hidden">
                  <div
                    className={cn(
                      "h-full bg-teal-brand transition-all duration-500",
                      idx < currentIdx ? "w-full" : "w-0"
                    )}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {status === "pending" && (
        <motion.div
          animate={{ opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          className="inline-flex items-center gap-2 rounded-full bg-amber-rating/15 px-3 py-1 text-xs font-semibold text-[#B45309] dark:text-amber-rating"
        >
          <Clock className="h-3.5 w-3.5" />
          Waiting for doctor to confirm
        </motion.div>
      )}

      {status === "scheduled" && scheduledAt && (
        <div className="inline-flex items-center gap-2 rounded-full bg-mint-verified px-3 py-1 text-xs font-semibold text-[#0A5C64]">
          <Check className="h-3.5 w-3.5" />
          Confirmed Slot: {scheduledAt}
        </div>
      )}
    </div>
  );
}
