"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck2, ChevronLeft, MapPin, ShieldCheck, X } from "lucide-react";
import { GlassButton, GlassCard } from "@/components/ui";

const SLIDES = [
  {
    id: 1,
    badge: "Step 1 of 3 · Discovery",
    title: "Find nearby doctors",
    description:
      "Explore verified specialists and clinics around you with live Google Maps pins, distance filters, and transparent consultation fees.",
    icon: <MapPin className="h-8 w-8 text-teal-brand dark:text-[#3CCAD6]" />,
    highlight: "Hassan, Karnataka & nearby districts · 1–50 km radius",
  },
  {
    id: 2,
    badge: "Step 2 of 3 · Scheduling",
    title: "Book & track appointments",
    description:
      "Share symptoms, upload optional reports, pick In-clinic or Virtual care, and track your status live from Pending to Scheduled.",
    icon: <CalendarCheck2 className="h-8 w-8 text-coral-brand" />,
    highlight: "Instant doctor slot confirmation & realtime alerts",
  },
  {
    id: 3,
    badge: "Step 3 of 3 · Trust",
    title: "Verified care you can trust",
    description:
      "Every doctor's medical registration, qualifications, and clinic photos are audited by MediConnect admins before going live.",
    icon: <ShieldCheck className="h-8 w-8 text-teal-brand dark:text-[#3CCAD6]" />,
    highlight: "Mint-verified credentials & authentic patient reviews",
  },
];

export function OnboardingModal({
  open,
  onClose,
  onComplete,
}: {
  open: boolean;
  onClose: () => void;
  onComplete: () => void;
}) {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];
  const isLast = index === SLIDES.length - 1;

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="MediConnect Onboarding"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1220]/55 p-4 backdrop-blur-md"
    >
      <GlassCard variant="strong" radius="lg" className="relative w-full max-w-lg p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close onboarding"
          className="glass-panel focus-ring absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-ink-secondary hover:text-ink-primary"
        >
          <X className="h-4 w-4" />
        </button>

        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.25 }}
            className="space-y-5 pt-2"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-brand/12 px-3 py-1 text-xs font-semibold text-teal-brand dark:text-[#3CCAD6]">
              {slide.badge}
            </div>

            <div className="glass-panel flex h-16 w-16 items-center justify-center rounded-[22px]">
              {slide.icon}
            </div>

            <div>
              <h3 className="font-heading text-2xl font-bold text-ink-primary">
                {slide.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {slide.description}
              </p>
            </div>

            <div className="glass-panel rounded-[20px] px-4 py-3 text-xs font-medium text-ink-primary">
              {slide.highlight}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dot pagination & controls */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2" aria-label="Slide pagination">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === index
                    ? "w-7 bg-teal-brand dark:bg-[#3CCAD6]"
                    : "w-2.5 bg-ink-secondary/30 hover:bg-ink-secondary/50"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            {index > 0 && (
              <GlassButton
                variant="glass"
                size="md"
                onClick={() => setIndex((i) => Math.max(0, i - 1))}
              >
                <ChevronLeft className="h-4 w-4" />
                Back
              </GlassButton>
            )}
            {isLast ? (
              <GlassButton
                variant="coral"
                size="md"
                withHandle="check"
                onClick={onComplete}
              >
                Continue to Login
              </GlassButton>
            ) : (
              <GlassButton
                variant="coral"
                size="md"
                withHandle="arrow"
                onClick={() => setIndex((i) => Math.min(SLIDES.length - 1, i + 1))}
              >
                Next
              </GlassButton>
            )}
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
