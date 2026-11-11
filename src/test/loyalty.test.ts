import { describe, expect, it } from "vitest";
import { loyaltyProgress } from "@/lib/loyalty";

describe("Escapers Club tiers", () => {
  it("starts new members at Explorer with 1,000 points to Adventurer", () => {
    expect(loyaltyProgress(0, "Explorer")).toMatchObject({ nextTier: "Adventurer", pointsToNextTier: 1000, progress: 0 });
  });

  it("puts 1,000 points at the start of Adventurer, 4,000 short of Voyager", () => {
    expect(loyaltyProgress(1000, "Adventurer")).toMatchObject({ nextTier: "Voyager", pointsToNextTier: 4000, progress: 0 });
  });

  it("shows Voyager progress halfway at 7,500 points", () => {
    expect(loyaltyProgress(7500, "Voyager")).toMatchObject({ nextTier: "Legend", pointsToNextTier: 2500, progress: 50 });
  });

  it("caps Legend (10,000+) at full progress with no next tier", () => {
    expect(loyaltyProgress(12000, "Legend")).toMatchObject({ nextTier: null, pointsToNextTier: 0, progress: 100 });
  });
});
