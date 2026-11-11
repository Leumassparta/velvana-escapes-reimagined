import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { loyaltyProgress } from "@/lib/loyalty";
import { useState, useEffect } from "react";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { ArrowRight, Crown, Gift, Star, Plane, Loader2 } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";

export const Route = createFileRoute("/loyalty")({
  head: () => ({
    meta: [
      { title: "Loyalty Programme | Velvana Escapes" },
      { name: "description", content: "Earn points on every escape and unlock rewards with the Velvana Escapers Club." },
      { property: "og:title", content: "Loyalty Programme | Velvana Escapes" },
      { property: "og:description", content: "Earn points on every escape and unlock rewards with the Velvana Escapers Club." },
    ],
  }),
  component: LoyaltyPage,
});


interface LoyaltyData {
  points: number;
  tier: string;
  progress: number;
  nextTier: string | null;
  pointsToNextTier: number;
}

const tiers = [
  {
    name: "Explorer",
    points: "0 - 999",
    benefits: ["5% off all escapes", "Birthday surprise", "Newsletter exclusive offers"],
    color: "border-velvana-charcoal/10",
  },
  {
    name: "Adventurer",
    points: "1,000 - 4,999",
    benefits: ["10% off all escapes", "Free airport transfers", "Priority booking", "Room upgrades"],
    color: "border-velvana-gold",
    popular: true,
  },
  {
    name: "Voyager",
    points: "5,000 - 9,999",
    benefits: ["15% off all escapes", "Free airport transfers", "Priority booking", "Room upgrades", "Free travel insurance", "VIP experiences"],
    color: "border-velvana-green",
  },
  {
    name: "Legend",
    points: "10,000+",
    benefits: ["20% off all escapes", "All Voyager benefits", "Personal travel concierge", "Complimentary flights", "Private guide experiences"],
    color: "border-velvana-gold",
  },
];

function LoyaltyPage() {
  const [loyalty, setLoyalty] = useState<LoyaltyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    if (authLoading) return;
    let cancelled = false;
    const load = async () => {
      if (!user) {
        // Signed-out visitors see the starting tier, as before.
        setLoyalty(loyaltyProgress(0, "Explorer"));
        setLoading(false);
        return;
      }
      const { data, error: queryError } = await supabase
        .from("loyalty_points")
        .select("points, tier")
        .eq("user_id", user.id)
        .maybeSingle();
      if (cancelled) return;
      if (queryError) {
        setError("Failed to load loyalty data");
      } else {
        setLoyalty(loyaltyProgress(data?.points ?? 0, data?.tier ?? "Explorer"));
      }
      setLoading(false);
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [user, authLoading]);

  const getCurrentTier = (points: number) => {
    if (points >= 10000) return "Legend";
    if (points >= 5000) return "Voyager";
    if (points >= 1000) return "Adventurer";
    return "Explorer";
  };

  const getTierInfo = (tierName: string) => {
    return tiers.find(t => t.name === tierName) || tiers[0];
  };

  const currentTier = loyalty ? getCurrentTier(loyalty.points) : "Explorer";
  const currentTierInfo = getTierInfo(currentTier);

  if (loading) {
    return (
      <main id="main-content">
        <Navbar />
        <section className="flex min-h-screen items-center justify-center bg-velvana-ivory">
          <Loader2 className="h-12 w-12 animate-spin text-velvana-green" />
        </section>
      </main>
    );
  }

  if (error) {
    return (
      <main id="main-content">
        <Navbar />
        <section className="flex min-h-screen items-center justify-center bg-velvana-ivory">
          <div className="text-center p-8">
            <p className="text-velvana-muted">{error}</p>
            <button onClick={() => window.location.reload()} className="mt-4 text-velvana-green underline">Retry</button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main id="main-content">
      <Navbar />

      <section className="relative min-h-[60vh] overflow-hidden bg-velvana-charcoal text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/IMG-20260810-WA0008.jpg"
            alt="Loyalty Programme"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-velvana-charcoal/60" />
        <div className="relative z-10 mx-auto flex min-h-[60vh] max-w-7xl items-end px-6 pb-20 lg:px-8 lg:pb-24">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
              Loyalty Programme
            </p>
            <h1 className="text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Return to
              <br />
              <span className="text-white/60">something special.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
              The more you explore with Velvana, the more you earn. Welcome to the Escapers Club — where loyalty is rewarded with extraordinary experiences.
            </p>
          </div>
        </div>
      </section>

      {loyalty && (
        <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Crown className="h-10 w-10 text-velvana-gold" />
                <div>
                  <p className="text-3xl font-medium text-velvana-charcoal">{loyalty.tier}</p>
                  <p className="text-sm text-velvana-gold">{loyalty.points.toLocaleString()} points</p>
                </div>
              </div>
              <div className="w-full bg-velvana-charcoal/10 rounded-full h-4 mt-6">
                <div
                  className="bg-velvana-gold h-4 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(loyalty.progress, 100)}%` }}
                />
              </div>
              {loyalty.nextTier && (
                <p className="mt-4 text-sm text-velvana-muted">
                  {loyalty.pointsToNextTier.toLocaleString()} points to {loyalty.nextTier}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
              How it works
            </p>
            <h2 className="mt-5 text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
              Earn points on every escape
            </h2>
            <p className="mt-4 text-base text-velvana-muted">
              Book flights, hotels, experiences, and escapes — earn points on every booking.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-velvana-green/10">
                <Plane size={28} className="text-velvana-green" />
              </div>
              <h3 className="mt-4 text-lg font-medium">Book</h3>
              <p className="mt-2 text-sm text-velvana-muted">
                Book any escape, experience, flight, or hotel through Velvana.
              </p>
            </div>
            <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-velvana-gold/10">
                <Star size={28} className="text-velvana-gold" />
              </div>
              <h3 className="mt-4 text-lg font-medium">Earn</h3>
              <p className="mt-2 text-sm text-velvana-muted">
                Earn 1 point per dollar spent. Bonus points for referrals and reviews.
              </p>
            </div>
            <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-velvana-green/10">
                <Gift size={28} className="text-velvana-green" />
              </div>
              <h3 className="mt-4 text-lg font-medium">Redeem</h3>
              <p className="mt-2 text-sm text-velvana-muted">
                Redeem points for discounts, free nights, upgrades, and VIP experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
              Membership tiers
            </p>
            <h2 className="mt-5 text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
              Your journey, rewarded
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl border-2 ${tier.color} bg-white p-6 ${tier.popular ? "shadow-xl" : ""} ${tier.name === (loyalty?.tier || "Explorer") ? "ring-2 ring-velvana-gold" : ""}`}
              >
                {tier.popular && (
                  <span className="inline-block rounded-full bg-velvana-gold px-3 py-1 text-xs font-medium text-white">
                    Popular
                  </span>
                )}
                <div className="mt-3 flex items-center gap-2">
                  <Crown size={20} className="text-velvana-gold" />
                  <h3 className="text-xl font-medium">{tier.name}</h3>
                </div>
                <p className="mt-1 text-sm text-velvana-muted">{tier.points} points</p>
                <ul className="mt-4 space-y-2">
                  {tier.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2 text-sm text-velvana-muted">
                      <Star size={14} className="mt-0.5 shrink-0 fill-velvana-gold text-velvana-gold" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-velvana-green py-24 text-white sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
              Start earning today
            </h2>
            <p className="mt-6 text-base leading-relaxed text-white/70">
              Create an account and your points journey begins immediately.
            </p>
            <div className="mt-10">
              <Link
                href="/account"
                className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-medium text-velvana-green transition-all duration-300 hover:bg-white/90"
              >
                Join the club
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}