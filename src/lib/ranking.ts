import type { DoctorSeed } from "@/data/seed-data";

/**
 * Weighted Top Doctors ranking algorithm:
 * 0.4 avg rating + 0.2 review count (normalized) + 0.2 successful surgeries (normalized)
 * + 0.1 experience years (normalized) + 0.1 achievements count (normalized)
 */
export function computeDoctorScore(
  doc: DoctorSeed,
  maxReviews: number,
  maxSurgeries: number,
  maxExperience: number,
  maxAchievements: number
): number {
  const normRating = doc.avgRating / 5;
  const normReviews = maxReviews > 0 ? doc.reviewCount / maxReviews : 0;
  const normSurgeries = maxSurgeries > 0 ? doc.surgeriesCount / maxSurgeries : 0;
  const normExp = maxExperience > 0 ? doc.experienceYears / maxExperience : 0;
  const normAch =
    maxAchievements > 0 ? doc.achievements.length / maxAchievements : 0;

  const score =
    0.4 * normRating +
    0.2 * normReviews +
    0.2 * normSurgeries +
    0.1 * normExp +
    0.1 * normAch;

  return Math.round(score * 100);
}

export function haversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}
