"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Home,
  LayoutGrid,
  MapPin,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { MediConnectLogo } from "@/components/brand/MediConnectLogo";
import { OnboardingModal } from "@/components/landing/OnboardingModal";
import { LandingSections } from "@/components/landing/LandingSections";
import {
  SpecialtyExplorer,
  type SpecialtyKey,
} from "@/components/landing/SpecialtyExplorer";
import {
  CircularSidebar,
  GlassButton,
  GlassCard,
  OrnamentBar,
  SpecialtyChip,
  ThemeToggle,
  type NavItem,
} from "@/components/ui";

const HERO_CHIPS: SpecialtyKey[] = [
  "Cardiology",
  "Neurology",
  "Nephrology",
  "Nutrition",
];

export default function LandingPage() {
  const router = useRouter();
  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const [activeChip, setActiveChip] = useState<SpecialtyKey>("Cardiology");
  const [activeNav, setActiveNav] = useState("home");

  const navItems: NavItem[] = [
    {
      id: "home",
      label: "Overview",
      icon: <Home className="h-5 w-5" />,
      active: activeNav === "home",
      onClick: () => {
        setActiveNav("home");
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
    },
    {
      id: "doctors",
      label: "Doctors",
      icon: <Stethoscope className="h-5 w-5" />,
      active: activeNav === "doctors",
      onClick: () => {
        setActiveNav("doctors");
        document.getElementById("top-doctors")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "specialties",
      label: "Specialties",
      icon: <LayoutGrid className="h-5 w-5" />,
      active: activeNav === "specialties",
      onClick: () => {
        setActiveNav("specialties");
        document.getElementById("specialties")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "clinics",
      label: "Clinics",
      icon: <MapPin className="h-5 w-5" />,
      active: activeNav === "clinics",
      onClick: () => {
        setActiveNav("clinics");
        setOnboardingOpen(true);
      },
    },
  ];

  return (
    <div className="relative min-h-screen pb-28 lg:pb-12">
      {/* Top Floating Bar */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-4 pt-5 sm:px-8">
        <MediConnectLogo variant="full" size="md" />

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-ink-secondary">
          <a href="#how-it-works" className="hover:text-ink-primary transition-colors">
            How it works
          </a>
          <a href="#top-doctors" className="hover:text-ink-primary transition-colors">
            Top Doctors
          </a>
          <a href="#specialties" className="hover:text-ink-primary transition-colors">
            Specialties
          </a>
          <a href="#testimonials" className="hover:text-ink-primary transition-colors">
            Reviews
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <GlassButton
            variant="glass"
            size="sm"
            onClick={() => router.push("/login")}
          >
            Sign In
          </GlassButton>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content with Spatial Sidebar */}
      <div className="mx-auto mt-6 flex max-w-7xl items-start gap-6 px-4 sm:px-8">
        <div className="sticky top-8 hidden lg:block shrink-0">
          <CircularSidebar items={navItems} />
        </div>

        <main className="flex-1 space-y-10 min-w-0">
          {/* Clean Hero Ready for Reference Visual */}
          <GlassCard
            variant="strong"
            radius="lg"
            className="relative p-6 sm:p-10 lg:p-12"
          >
            <div className="max-w-2xl space-y-5">
              <div className="glass-panel inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-teal-brand dark:text-[#3CCAD6]">
                <Sparkles className="h-3.5 w-3.5" />
                Spatial Healthcare Platform · Hassan &amp; Beyond
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-tight text-ink-primary">
                <span className="block font-light">Your Health Journey</span>
                <span className="block font-extrabold text-teal-brand dark:text-[#3CCAD6]">
                  Starts Here
                </span>
              </h1>

              <p className="max-w-lg text-base sm:text-lg text-ink-secondary">
                Find verified doctors and nearby clinics, book in minutes.
              </p>

              {/* Floating Glass Chips */}
              <div className="flex flex-wrap gap-2">
                {HERO_CHIPS.map((chip) => (
                  <SpecialtyChip
                    key={chip}
                    label={chip}
                    active={activeChip === chip}
                    onClick={() => setActiveChip(chip)}
                  />
                ))}
              </div>

              {/* Primary Coral CTA */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <GlassButton
                  variant="coral"
                  size="lg"
                  withHandle="arrow"
                  onClick={() => setOnboardingOpen(true)}
                >
                  Get Started &gt;&gt;
                </GlassButton>
                <GlassButton
                  variant="glass"
                  size="lg"
                  onClick={() =>
                    document
                      .getElementById("top-doctors")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Browse Top Doctors
                </GlassButton>
              </div>
            </div>
          </GlassCard>

          {/* Dedicated Specialty Visuals Explorer (Cardiology, Neurology, Nephrology, Nutrition) */}
          <SpecialtyExplorer
            activeSpecialty={activeChip}
            onSelectSpecialty={setActiveChip}
            onBookSpecialist={() => router.push("/patient/discover")}
          />

          {/* Scrollable Landing Sections + Midnight Navy Footer */}
          <LandingSections onGetStarted={() => setOnboardingOpen(true)} />
        </main>
      </div>

      {/* Bottom Ornament Nav (Mobile/Tablet) */}
      <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 lg:hidden">
        <OrnamentBar items={navItems} />
      </div>

      {/* 3-Step Onboarding Modal */}
      <OnboardingModal
        open={onboardingOpen}
        onClose={() => setOnboardingOpen(false)}
        onComplete={() => {
          setOnboardingOpen(false);
          router.push("/login");
        }}
      />
    </div>
  );
}
