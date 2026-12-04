"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { GlassCard } from "./GlassCard";
import { cn } from "@/lib/utils";

export interface StatCardProps {
  label: string;
  value: string;
  unit?: string;
  icon?: React.ReactNode;
  chartType?: "line" | "bars";
  accent?: "teal" | "coral";
  drift?: boolean;
  className?: string;
}

const barHeights = [38, 62, 48, 86, 54, 72, 92, 64, 78, 52];

export function StatCard({
  label,
  value,
  unit,
  icon,
  chartType = "line",
  accent = "teal",
  drift = false,
  className,
}: StatCardProps) {
  const prefersReduced = useReducedMotion();
  const strokeColor = accent === "coral" ? "#FF7A59" : "#0E7C86";

  return (
    <motion.div
      animate={
        drift && !prefersReduced
          ? { y: [0, -7, 0] }
          : undefined
      }
      transition={
        drift && !prefersReduced
          ? { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
          : undefined
      }
      className={className}
    >
      <GlassCard tilt className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {icon && (
              <div
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-2xl",
                  accent === "coral"
                    ? "bg-coral-brand/15 text-coral-brand"
                    : "bg-teal-brand/15 text-teal-brand dark:text-[#3CCAD6]"
                )}
              >
                {icon}
              </div>
            )}
            <div>
              <p className="text-xs font-medium text-ink-secondary">{label}</p>
              <div className="mt-0.5 flex items-baseline gap-1">
                <span className="font-heading text-xl font-bold text-ink-primary">
                  {value}
                </span>
                {unit && (
                  <span className="text-xs font-medium text-ink-secondary">
                    {unit}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3.5 h-10 w-full">
          {chartType === "line" ? (
            <svg viewBox="0 0 160 40" className="h-full w-full overflow-visible">
              <motion.path
                d="M 2 28 Q 20 12, 36 22 T 72 16 T 108 24 T 140 10 L 158 14"
                fill="none"
                stroke={strokeColor}
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0.2, opacity: 0.5 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
              <circle cx="158" cy="14" r="3.5" fill={strokeColor} />
            </svg>
          ) : (
            <div className="flex h-full items-end justify-between gap-1.5 px-0.5">
              {barHeights.map((h, idx) => (
                <motion.span
                  key={idx}
                  initial={{ height: "20%" }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 0.7, delay: idx * 0.04 }}
                  className={cn(
                    "w-full rounded-full",
                    idx === 6
                      ? accent === "coral"
                        ? "bg-coral-brand"
                        : "bg-teal-brand"
                      : "bg-ink-secondary/20 dark:bg-white/20"
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </GlassCard>
    </motion.div>
  );
}
