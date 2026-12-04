"use client";

import React, { useRef } from "react";
import {
  Award,
  BookOpen,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Quote,
  Search,
  Stethoscope,
} from "lucide-react";
import { MediConnectLogo } from "@/components/brand/MediConnectLogo";
import {
  GlassButton,
  GlassCard,
  OnlineBadge,
  RatingBadge,
  VerifiedBadge,
} from "@/components/ui";
import {
  SPECIALTIES_GRID,
  TESTIMONIALS,
  TOP_DOCTORS,
  WELLNESS_TIPS,
} from "@/data/landing-data";

export function LandingSections({ onGetStarted }: { onGetStarted: () => void }) {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (dir: "left" | "right") => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({
      left: dir === "left" ? -340 : 340,
      behavior: "smooth",
    });
  };

  return (
    <div className="space-y-16 pt-8">
      {/* How It Works */}
      <section id="how-it-works" className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-brand dark:text-[#3CCAD6]">
              Simple 3-Step Care
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
              How MediConnect Works
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink-secondary">
            From discovering verified specialists near Hassan to real-time appointment confirmation.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "Search & Filter Nearby",
              desc: "Filter verified doctors by specialty, distance radius, consultation fee, and patient ratings on an interactive map.",
              icon: <Search className="h-5 w-5" />,
            },
            {
              step: "02",
              title: "Submit Symptoms & Book",
              desc: "Choose In-clinic or Virtual care, attach optional reports, and see transparent fees before confirming.",
              icon: <CalendarCheck className="h-5 w-5" />,
            },
            {
              step: "03",
              title: "Live Slot Confirmation",
              desc: "Doctors review your request and assign an exact date & time slot with instant realtime notifications.",
              icon: <Award className="h-5 w-5" />,
            },
          ].map((item) => (
            <GlassCard key={item.step} tilt className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-brand/15 text-teal-brand dark:text-[#3CCAD6]">
                  {item.icon}
                </span>
                <span className="font-heading text-2xl font-extrabold text-ink-secondary/35">
                  {item.step}
                </span>
              </div>
              <h3 className="font-heading text-lg font-bold text-ink-primary">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {item.desc}
              </p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Top Doctors Carousel */}
      <section id="top-doctors" className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-brand dark:text-[#3CCAD6]">
              Ranked by Outcomes &amp; Reviews
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
              Top Doctors Near You
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel("left")}
              aria-label="Scroll doctors left"
              className="glass-panel focus-ring flex h-10 w-10 items-center justify-center rounded-full text-ink-primary hover:scale-105 transition-transform"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel("right")}
              aria-label="Scroll doctors right"
              className="glass-panel focus-ring flex h-10 w-10 items-center justify-center rounded-full text-ink-primary hover:scale-105 transition-transform"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="flex gap-5 overflow-x-auto pb-3 snap-x snap-mandatory scrollbar-none"
        >
          {TOP_DOCTORS.map((doc) => (
            <GlassCard
              key={doc.id}
              tilt
              className="min-w-[290px] sm:min-w-[320px] snap-start p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0E7C86] to-[#0A5C64] font-heading text-sm font-bold text-white shadow-md">
                      {doc.initials}
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-ink-primary">
                        {doc.name}
                      </h3>
                      <p className="text-xs font-semibold text-teal-brand dark:text-[#3CCAD6]">
                        {doc.specialty}
                      </p>
                    </div>
                  </div>
                  <RatingBadge rating={doc.rating} />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {doc.verified && <VerifiedBadge />}
                  {doc.online && <OnlineBadge />}
                </div>

                <div className="space-y-1 text-xs text-ink-secondary">
                  <p className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-teal-brand dark:text-[#3CCAD6]" />
                    {doc.clinic}
                  </p>
                  <p>
                    {doc.experienceYears} yrs exp · {doc.surgeriesCount} surgeries ·{" "}
                    {doc.reviews} reviews
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-black/5 pt-3 dark:border-white/10">
                <div>
                  <span className="text-[11px] text-ink-secondary">Consult Fee</span>
                  <p className="font-heading text-base font-bold text-ink-primary">
                    ₹{doc.fee}
                  </p>
                </div>
                <GlassButton variant="coral" size="sm" onClick={onGetStarted}>
                  Book
                </GlassButton>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Specialties Grid */}
      <section id="specialties" className="space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-teal-brand dark:text-[#3CCAD6]">
            Comprehensive Departments
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
            Explore Medical Specialties
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SPECIALTIES_GRID.map((spec) => (
            <GlassCard
              key={spec.name}
              tilt
              className="p-5 flex flex-col justify-between gap-3 cursor-pointer"
              onClick={onGetStarted}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-brand/12 text-teal-brand dark:text-[#3CCAD6]">
                  <Stethoscope className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-white/60 px-2.5 py-0.5 text-[11px] font-semibold text-ink-secondary dark:bg-white/10">
                  {spec.doctors} doctors
                </span>
              </div>
              <div>
                <h3 className="font-heading text-base font-bold text-ink-primary">
                  {spec.name}
                </h3>
                <p className="mt-0.5 text-xs text-ink-secondary">{spec.desc}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Patient Testimonials (Peach Glass Cards) */}
      <section id="testimonials" className="space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-coral-brand">
            Patient Stories
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
            Trusted Across Hassan &amp; Beyond
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <GlassCard key={t.id} variant="peach" tilt className="p-6 space-y-4">
              <Quote className="h-6 w-6 text-coral-brand" />
              <p className="text-sm leading-relaxed text-ink-primary">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="border-t border-coral-brand/20 pt-3 text-xs">
                <p className="font-bold text-ink-primary">
                  {t.patient} · {t.city}
                </p>
                <p className="text-ink-secondary">Consulted {t.doctor}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Wellness Tips */}
      <section id="wellness" className="space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-teal-brand dark:text-[#3CCAD6]">
            Preventive Care
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
            Daily Wellness Tips
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {WELLNESS_TIPS.map((tip) => (
            <GlassCard key={tip.id} tilt className="p-6 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full bg-teal-brand/12 px-2.5 py-1 font-semibold text-teal-brand dark:text-[#3CCAD6]">
                  {tip.tag}
                </span>
                <span className="inline-flex items-center gap-1 text-ink-secondary">
                  <BookOpen className="h-3.5 w-3.5" />
                  {tip.readTime}
                </span>
              </div>
              <h3 className="font-heading text-base font-bold text-ink-primary">
                {tip.title}
              </h3>
              <p className="text-xs leading-relaxed text-ink-secondary">
                {tip.summary}
              </p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Midnight Navy Footer */}
      <footer className="rounded-[32px] bg-[#0B1220] p-8 text-white shadow-2xl border border-white/10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3 max-w-md">
            <MediConnectLogo variant="mono-white" size="md" />
            <p className="text-xs leading-relaxed text-white/70">
              Connecting patients with verified doctors, clinics, and nearby medical
              stores through spatial, human-centered healthcare software.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-xs text-white/75">
            <a href="#how-it-works" className="hover:text-white transition-colors">
              How it works
            </a>
            <a href="#top-doctors" className="hover:text-white transition-colors">
              Top Doctors
            </a>
            <a href="#specialties" className="hover:text-white transition-colors">
              Specialties
            </a>
            <a href="#testimonials" className="hover:text-white transition-colors">
              Testimonials
            </a>
            <a href="#wellness" className="hover:text-white transition-colors">
              Wellness
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-white/65">
          <p className="font-medium text-white/85">
            MediConnect is a booking platform and does not provide emergency services
            or medical diagnosis.
          </p>
          <p>© {new Date().getFullYear()} MediConnect</p>
        </div>
      </footer>
    </div>
  );
}
