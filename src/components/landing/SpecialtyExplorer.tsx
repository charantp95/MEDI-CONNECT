"use client";

import React from "react";
import { cn } from "@/lib/utils";

export type SpecialtyKey = "Cardiology" | "Neurology" | "Nephrology" | "Nutrition";

interface SpecialtyVisual {
  key: SpecialtyKey;
  badge: string;
  title: string;
  desc: string;
  specialist: string;
  ctaLabel: string;
  focusAreas: string[];
  imageSrc: string;
  imageAlt: string;
}

const SPECIALTY_DATA: Record<SpecialtyKey, SpecialtyVisual> = {
  Cardiology: {
    key: "Cardiology",
    badge: "Cardiology Explorer",
    title: "Heart & Vascular Care",
    desc: "Comprehensive cardiovascular evaluation covering coronary arteries, heart valves, rhythm diagnostics, and preventive heart health.",
    specialist: "Cardiologist",
    ctaLabel: "Book Cardiologist",
    focusAreas: ["Aorta & Valves", "Coronary Care", "ECG & Echo"],
    imageSrc: "/images/specialty-cardiology.jpg",
    imageAlt: "Human Heart Anatomy",
  },
  Neurology: {
    key: "Neurology",
    badge: "Neurology Explorer",
    title: "Brain, Spine & Neurons",
    desc: "Targeted neurological care for migraine, nerve conduction, stroke recovery, epilepsy, and central nervous system diagnostics.",
    specialist: "Neurologist",
    ctaLabel: "Book Neurologist",
    focusAreas: ["Neural Pathways", "Migraine & Stroke", "EEG & Nerve Care"],
    imageSrc: "/images/specialty-neurology.jpg",
    imageAlt: "Human Neurons and Synaptic Network",
  },
  Nephrology: {
    key: "Nephrology",
    badge: "Nephrology Explorer",
    title: "Kidney & Renal Health",
    desc: "Specialized renal function care including filtration monitoring, electrolyte balance, hypertension control, and dialysis support.",
    specialist: "Nephrologist",
    ctaLabel: "Book Nephrologist",
    focusAreas: ["Renal Filtration", "Electrolyte Balance", "Dialysis Care"],
    imageSrc: "/images/specialty-nephrology.jpg",
    imageAlt: "Human Kidney Anatomy",
  },
  Nutrition: {
    key: "Nutrition",
    badge: "Nutrition Explorer",
    title: "Clinical Diet & Wellness",
    desc: "Evidence-based dietary planning for metabolic health, diabetes management, cardiac recovery, and sustainable daily nutrition.",
    specialist: "Nutritionist",
    ctaLabel: "Book Nutritionist",
    focusAreas: ["Balanced Macros", "Metabolic Diet", "Preventive Plan"],
    imageSrc: "/images/specialty-nutrition.jpg",
    imageAlt: "Balanced Dietary Food Bowl",
  },
};

const KEYS: SpecialtyKey[] = ["Cardiology", "Neurology", "Nephrology", "Nutrition"];

export function SpecialtyExplorer({
  activeSpecialty,
  onSelectSpecialty,
  onBookSpecialist,
}: {
  activeSpecialty: SpecialtyKey;
  onSelectSpecialty: (spec: SpecialtyKey) => void;
  onBookSpecialist: (spec: SpecialtyKey) => void;
}) {
  const current = SPECIALTY_DATA[activeSpecialty] ?? SPECIALTY_DATA.Cardiology;

  return (
    <section
      aria-label={current.badge}
      className="w-full overflow-hidden rounded-[28px] border border-[#1f2937] bg-[#111827] text-[#f8fafc] shadow-[0_24px_54px_rgba(0,0,0,0.45)]"
    >
      <div className="flex flex-col lg:flex-row">
        {/* Left Side: Dedicated Specialty Visual */}
        <div className="relative flex flex-1 items-center justify-center bg-[#0b0f17] p-6 sm:p-8 min-h-[320px] sm:min-h-[400px]">
          <div className="relative w-full max-w-[420px] overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.imageSrc}
              alt={current.imageAlt}
              className="block h-auto w-full rounded-2xl object-contain transition-opacity duration-300 select-none"
              draggable={false}
            />
          </div>
        </div>

        {/* Right Side: Streamlined Specialty Details & Booking CTA */}
        <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-9 lg:max-w-[440px]">
          <div>
            <span className="inline-block rounded-full bg-[#38bdf8]/15 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#38bdf8]">
              {current.badge}
            </span>
            <h2 className="mt-3 font-heading text-2xl sm:text-[28px] font-bold text-white">
              {current.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#9ca3af]">
              {current.desc}
            </p>

            {/* Specialty switcher pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => onSelectSpecialty(key)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                    key === activeSpecialty
                      ? "bg-[#0E7C86] text-white"
                      : "bg-[#1f2937] text-[#cbd5e1] hover:bg-[#374151]"
                  )}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {current.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-xl bg-[#1f2937] px-3 py-1.5 text-xs font-medium text-[#cbd5e1]"
                >
                  {area}
                </span>
              ))}
            </div>

            <div className="rounded-xl bg-[#1f2937] px-4 py-3 flex items-center justify-between">
              <span className="text-xs text-[#9ca3af]">Recommended Specialist</span>
              <span className="text-sm font-bold text-[#38bdf8]">
                {current.specialist}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onBookSpecialist(current.key)}
            className="w-full rounded-[12px] bg-[#FF7A59] px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:brightness-105"
          >
            {current.ctaLabel}
          </button>
        </div>
      </div>
    </section>
  );
}
