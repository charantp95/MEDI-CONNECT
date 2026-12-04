"use client";

import React from "react";
import { CheckCircle2, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function VerifiedBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-mint-verified px-2.5 py-1 text-xs font-semibold text-[#0A5C64] shadow-sm",
        className
      )}
    >
      <CheckCircle2 className="h-3.5 w-3.5 text-[#0E7C86]" />
      Verified
    </span>
  );
}

export function OnlineBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "glass-panel inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium text-ink-primary",
        className
      )}
    >
      <span className="h-2 w-2 rounded-full bg-[#16A34A] animate-pulse" />
      Online
    </span>
  );
}

export function RatingBadge({
  rating,
  className,
}: {
  rating: number | string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "glass-panel inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-ink-primary",
        className
      )}
    >
      <Star className="h-3.5 w-3.5 fill-amber-rating text-amber-rating" />
      {rating}
    </span>
  );
}

export function SpecialtyChip({
  label,
  active = false,
  onClick,
  className,
}: {
  label: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "focus-ring rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200",
        active
          ? "bg-teal-brand text-white shadow-[0_8px_20px_rgba(14,124,134,0.35)]"
          : "glass-panel text-ink-primary hover:bg-white/75 dark:hover:bg-white/15",
        className
      )}
    >
      {label}
    </button>
  );
}
