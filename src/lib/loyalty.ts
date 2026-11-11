/** Escapers Club tiers and progress, as calculated by the original loyalty endpoint. */
export const LOYALTY_TIERS = [
  { name: "Explorer", min: 0, max: 999 },
  { name: "Adventurer", min: 1000, max: 4999 },
  { name: "Voyager", min: 5000, max: 9999 },
  { name: "Legend", min: 10000, max: Infinity },
] as const;

export function loyaltyProgress(points: number, tier: string) {
  const currentTier = LOYALTY_TIERS.find((t) => points >= t.min && points <= t.max) ?? LOYALTY_TIERS[0];
  const nextTier = LOYALTY_TIERS.find((t) => t.min > points);
  const progress = nextTier
    ? Math.round(((points - currentTier.min) / (nextTier.min - currentTier.min)) * 100)
    : 100;
  return {
    points,
    tier,
    progress,
    nextTier: nextTier?.name ?? null,
    pointsToNextTier: nextTier ? nextTier.min - points : 0,
  };
}
