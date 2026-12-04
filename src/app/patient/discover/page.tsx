"use client";

import React, { useMemo, useState } from "react";
import { Filter, Pill, Phone, Search } from "lucide-react";
import { HASSAN_CENTER } from "@/data/seed-data";
import { computeDoctorScore, haversineKm } from "@/lib/ranking";
import { useMediConnect } from "@/lib/store/MediConnectStore";
import { PatientShell } from "@/components/patient/PatientShell";
import { MapPanel } from "@/components/patient/MapPanel";
import { DoctorCard } from "@/components/patient/DoctorCard";
import { GlassCard, SpecialtyChip } from "@/components/ui";

const SPECIALTIES = [
  "All",
  "Cardiology",
  "Neurology",
  "Nephrology",
  "Neurosurgery",
  "Orthopedics",
  "Pediatrics",
  "Gynecology",
  "Dermatology",
  "ENT",
  "General Medicine",
  "Nutrition",
];

export default function DiscoverDoctorsPage() {
  const { doctors, clinics, medicalStores } = useMediConnect();
  const [userLocation, setUserLocation] = useState(HASSAN_CENTER);
  const [selectedClinicId, setSelectedClinicId] = useState<string | null>(
    clinics[0]?.id ?? null
  );

  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [maxDistance, setMaxDistance] = useState(50);
  const [maxFee, setMaxFee] = useState(1000);
  const [minRating, setMinRating] = useState(0);
  const [minExp, setMinExp] = useState(0);
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [gender, setGender] = useState("All");
  const [language, setLanguage] = useState("All");
  const [sortBy, setSortBy] = useState<
    "top_rated" | "nearest" | "lowest_fee" | "most_experienced"
  >("top_rated");

  const requestLocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        }),
      () => setUserLocation(HASSAN_CENTER)
    );
  };

  const maxReviews = Math.max(...doctors.map((d) => d.reviewCount), 1);
  const maxSurgeries = Math.max(...doctors.map((d) => d.surgeriesCount), 1);
  const maxExp = Math.max(...doctors.map((d) => d.experienceYears), 1);
  const maxAch = Math.max(...doctors.map((d) => d.achievements.length), 1);

  const enrichedDoctors = useMemo(() => {
    return doctors
      .filter((d) => d.verificationStatus === "approved")
      .map((doc) => {
        const clinic = clinics.find((c) => c.id === doc.clinicId);
        const distanceKm = clinic
          ? haversineKm(userLocation.lat, userLocation.lng, clinic.lat, clinic.lng)
          : 0;
        const rankScore = computeDoctorScore(
          doc,
          maxReviews,
          maxSurgeries,
          maxExp,
          maxAch
        );
        return { doc, clinic, distanceKm, rankScore };
      })
      .filter(({ doc, distanceKm }) => {
        if (specialty !== "All" && doc.specialty !== specialty) return false;
        if (distanceKm > maxDistance) return false;
        if (doc.consultationFee > maxFee) return false;
        if (doc.avgRating < minRating) return false;
        if (doc.experienceYears < minExp) return false;
        if (onlineOnly && !doc.isOnline) return false;
        if (gender !== "All" && doc.gender !== gender) return false;
        if (language !== "All" && !doc.languages.includes(language)) return false;
        if (query.trim()) {
          const q = query.toLowerCase();
          if (
            !doc.fullName.toLowerCase().includes(q) &&
            !doc.specialty.toLowerCase().includes(q)
          ) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "nearest") return a.distanceKm - b.distanceKm;
        if (sortBy === "lowest_fee")
          return a.doc.consultationFee - b.doc.consultationFee;
        if (sortBy === "most_experienced")
          return b.doc.experienceYears - a.doc.experienceYears;
        return b.rankScore - a.rankScore;
      });
  }, [
    clinics,
    doctors,
    gender,
    language,
    maxAch,
    maxDistance,
    maxExp,
    maxFee,
    maxReviews,
    maxSurgeries,
    minExp,
    minRating,
    onlineOnly,
    query,
    sortBy,
    specialty,
    userLocation,
  ]);

  const activeClinic = clinics.find((c) => c.id === selectedClinicId) ?? clinics[0];
  const linkedStores = medicalStores.filter(
    (s) => s.clinicId === activeClinic?.id
  );
  const nearbyStores =
    linkedStores.length > 0
      ? linkedStores
      : activeClinic
        ? [...medicalStores]
            .map((s) => ({
              ...s,
              distanceKm: haversineKm(activeClinic.lat, activeClinic.lng, s.lat, s.lng),
            }))
            .sort((a, b) => a.distanceKm - b.distanceKm)
            .slice(0, 3)
        : [];

  return (
    <PatientShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-brand dark:text-[#3CCAD6]">
              Hassan &amp; Nearby Clinics
            </p>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ink-primary">
              Nearby Doctors &amp; Clinics
            </h1>
          </div>
          <p className="text-xs text-ink-secondary">
            Showing {enrichedDoctors.length} verified specialists
          </p>
        </div>

        {/* Search & Specialty Chips */}
        <GlassCard className="p-4 sm:p-5 space-y-4">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="glass-panel flex items-center gap-2 rounded-2xl px-3.5 py-2.5 md:col-span-5">
              <Search className="h-4 w-4 text-ink-secondary" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search doctor name or specialty..."
                className="w-full bg-transparent text-sm text-ink-primary placeholder:text-ink-secondary/60 focus:outline-none"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort doctors"
              className="glass-panel rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-ink-primary focus:outline-none md:col-span-3"
            >
              <option value="top_rated">Sort: Top Ranked (Weighted)</option>
              <option value="nearest">Sort: Nearest</option>
              <option value="lowest_fee">Sort: Lowest Fee</option>
              <option value="most_experienced">Sort: Most Experienced</option>
            </select>

            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              aria-label="Filter by gender"
              className="glass-panel rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-ink-primary focus:outline-none md:col-span-2"
            >
              <option value="All">Any Gender</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
            </select>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label="Filter by language"
              className="glass-panel rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-ink-primary focus:outline-none md:col-span-2"
            >
              <option value="All">Any Language</option>
              <option value="Kannada">Kannada</option>
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            {SPECIALTIES.map((s) => (
              <SpecialtyChip
                key={s}
                label={s}
                active={specialty === s}
                onClick={() => setSpecialty(s)}
              />
            ))}
          </div>

          {/* Sliders */}
          <div className="grid gap-4 border-t border-black/5 pt-3 dark:border-white/10 sm:grid-cols-2 lg:grid-cols-4 text-xs">
            <label className="space-y-1">
              <span className="flex justify-between font-semibold text-ink-secondary">
                <span>Radius</span>
                <span className="text-ink-primary">{maxDistance} km</span>
              </span>
              <input
                type="range"
                min={1}
                max={50}
                value={maxDistance}
                onChange={(e) => setMaxDistance(Number(e.target.value))}
                className="w-full accent-[#0E7C86]"
              />
            </label>

            <label className="space-y-1">
              <span className="flex justify-between font-semibold text-ink-secondary">
                <span>Max Fee</span>
                <span className="text-ink-primary">₹{maxFee}</span>
              </span>
              <input
                type="range"
                min={300}
                max={1000}
                step={50}
                value={maxFee}
                onChange={(e) => setMaxFee(Number(e.target.value))}
                className="w-full accent-[#FF7A59]"
              />
            </label>

            <label className="space-y-1">
              <span className="flex justify-between font-semibold text-ink-secondary">
                <span>Min Experience</span>
                <span className="text-ink-primary">{minExp}+ yrs</span>
              </span>
              <input
                type="range"
                min={0}
                max={15}
                value={minExp}
                onChange={(e) => setMinExp(Number(e.target.value))}
                className="w-full accent-[#0E7C86]"
              />
            </label>

            <div className="flex items-center justify-between gap-3">
              <label className="inline-flex items-center gap-2 font-semibold text-ink-primary cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlineOnly}
                  onChange={(e) => setOnlineOnly(e.target.checked)}
                  className="h-4 w-4 accent-[#0E7C86]"
                />
                Online Now
              </label>

              <button
                type="button"
                onClick={() => setMinRating(minRating === 4.8 ? 0 : 4.8)}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-semibold ${
                  minRating === 4.8
                    ? "bg-amber-rating text-white"
                    : "glass-panel text-ink-secondary"
                }`}
              >
                <Filter className="h-3 w-3" />
                4.8★+
              </button>
            </div>
          </div>
        </GlassCard>

        {/* Synced Map + Doctor Cards */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <MapPanel
              clinics={clinics}
              selectedClinicId={selectedClinicId}
              onSelectClinic={setSelectedClinicId}
              userLocation={userLocation}
              onRequestLocation={requestLocation}
            />

            {/* Nearby Medical Stores (compact secondary section) */}
            <GlassCard className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-ink-primary">
                  <Pill className="h-4 w-4 text-teal-brand dark:text-[#3CCAD6]" />
                  Nearby Medical Stores · {activeClinic?.name}
                </div>
              </div>

              {nearbyStores.length === 0 ? (
                <p className="text-xs text-ink-secondary">
                  No partnered pharmacies listed for this clinic yet.
                </p>
              ) : (
                <div className="space-y-2">
                  {nearbyStores.map((store) => (
                    <div
                      key={store.id}
                      className="glass-panel flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-ink-primary">{store.name}</p>
                        <p className="text-[11px] text-ink-secondary">
                          {store.distanceKm} km away · {store.address}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 font-semibold text-teal-brand dark:text-[#3CCAD6]">
                        <Phone className="h-3 w-3" />
                        {store.phone}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </GlassCard>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 content-start">
            {enrichedDoctors.map(({ doc, clinic, distanceKm, rankScore }) => (
              <DoctorCard
                key={doc.id}
                doctor={doc}
                clinic={clinic}
                distanceKm={distanceKm}
                rankScore={rankScore}
                highlighted={selectedClinicId === doc.clinicId}
                onSelect={() => setSelectedClinicId(doc.clinicId)}
              />
            ))}
            {enrichedDoctors.length === 0 && (
              <GlassCard className="p-8 text-center sm:col-span-2">
                <p className="font-heading text-base font-bold text-ink-primary">
                  No doctors match those filters
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  Try increasing the distance radius or fee range.
                </p>
              </GlassCard>
            )}
          </div>
        </div>
      </div>
    </PatientShell>
  );
}
