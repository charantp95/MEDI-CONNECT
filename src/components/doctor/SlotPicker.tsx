"use client";

import React, { useState } from "react";
import { Calendar, Clock } from "lucide-react";
import { GlassButton, GlassCard } from "@/components/ui";
import { cn } from "@/lib/utils";

const DATES = [
  { label: "Dec 6", value: "2026-12-06" },
  { label: "Dec 7", value: "2026-12-07" },
  { label: "Dec 8", value: "2026-12-08" },
  { label: "Dec 9", value: "2026-12-09" },
  { label: "Dec 10", value: "2026-12-10" },
];

const SLOTS = [
  "09:30 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:30 PM",
  "04:30 PM",
  "05:30 PM",
];

export function SlotPicker({
  defaultDate = "2026-12-08",
  onConfirm,
  onCancel,
}: {
  defaultDate?: string;
  onConfirm: (scheduledAt: string) => void;
  onCancel: () => void;
}) {
  const [date, setDate] = useState(defaultDate);
  const [slot, setSlot] = useState("10:00 AM");

  return (
    <GlassCard variant="strong" radius="sm" className="p-4 sm:p-5 space-y-4 border border-teal-brand/30">
      <div className="flex items-center gap-2 text-xs font-bold text-ink-primary">
        <Calendar className="h-4 w-4 text-teal-brand dark:text-[#3CCAD6]" />
        Assign Date &amp; Time Slot
      </div>

      <div className="flex flex-wrap gap-2">
        {DATES.map((d) => (
          <button
            key={d.value}
            type="button"
            onClick={() => setDate(d.value)}
            className={cn(
              "focus-ring rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all",
              date === d.value
                ? "bg-teal-brand text-white shadow"
                : "glass-panel text-ink-secondary hover:text-ink-primary"
            )}
          >
            {d.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 text-xs font-semibold text-ink-secondary">
        <Clock className="h-3.5 w-3.5" />
        Select Time Slot
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {SLOTS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSlot(s)}
            className={cn(
              "focus-ring rounded-full py-2 text-xs font-semibold transition-all",
              slot === s
                ? "bg-coral-brand text-white shadow-md"
                : "glass-panel text-ink-primary hover:bg-white/75 dark:hover:bg-white/15"
            )}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="flex justify-end gap-2 pt-1">
        <GlassButton variant="ghost" size="sm" onClick={onCancel}>
          Cancel
        </GlassButton>
        <GlassButton
          variant="coral"
          size="sm"
          withHandle="check"
          onClick={() => onConfirm(`${date} ${slot}`)}
        >
          Confirm Slot
        </GlassButton>
      </div>
    </GlassCard>
  );
}
