import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { listEscapesPage } from "@/lib/catalog.functions";
import { useState, useEffect } from "react";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { useLanguage } from "@/contexts/language-context";
import { PriceDisplay } from "@/components/ui/price-display";
import { CurrencyCode } from "@/lib/currency";

const escapesPageQuery = () => queryOptions({ queryKey: ["escapesPage"], queryFn: () => listEscapesPage() });

export const Route = createFileRoute("/escapes")({
  loader: ({ context }) => context.queryClient.ensureQueryData(escapesPageQuery()),
  head: () => ({
    meta: [
      { title: "Escapes | Velvana Escapes" },
      { name: "description", content: "Curated multi-day escapes across continents, with luxury stays and private guides." },
      { property: "og:title", content: "Escapes | Velvana Escapes" },
      { property: "og:description", content: "Curated multi-day escapes across continents, with luxury stays and private guides." },
    ],
  }),
  component: EscapesPage,
});





function EscapesPage() {
  const { t } = useLanguage();
  const {
    data: { escapes, continents, destinations },
  } = useSuspenseQuery(escapesPageQuery());
  const [activeContinent, setActiveContinent] = useState<string>("all");
  const [activeDestination, setActiveDestination] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const loading = false;

  // Links like /escapes?continent=africa preselect a filter.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const continent = params.get("continent");
    const destination = params.get("destination");
    if (continent) setActiveContinent(continent);
    if (destination) setActiveDestination(destination);
  }, []);

  const filtered = escapes.filter((e) => {
    const matchesContinent = activeContinent === "all" || e.continent?.slug === activeContinent;
    const matchesDestination = activeDestination === "all" || e.destination?.slug === activeDestination;
    const matchesSearch =
      !searchQuery ||
      e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.tagline?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.destination?.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesContinent && matchesDestination && matchesSearch;
  });

  return (
    <main id="main-content">
      <Navbar />

      <section className="relative min-h-[60vh] overflow-hidden bg-velvana-ink text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/IMG-20260810-WA0000.jpg"
            alt="Velvana Escapes"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-velvana-ink/60" />
        <div className="relative z-10 mx-auto flex min-h-[60vh] max-w-7xl items-end px-6 pb-20 lg:px-8 lg:pb-24">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
              {t("escapes.title")}
            </p>
            <h1 className="text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              {t("escapes.subtitle")}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
              {t("escapes.description")}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
                Discover
              </p>
              <h2 className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
                Explore our escapes
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("escapes.search")}
                className="h-11 w-full rounded-full border border-velvana-charcoal/10 bg-card px-5 text-sm outline-none transition-colors focus:border-velvana-green focus:ring-2 focus:ring-velvana-green/20 sm:w-72"
              />
              <select
                value={activeContinent}
                onChange={(e) => { setActiveContinent(e.target.value); setActiveDestination("all"); }}
                className="h-11 rounded-full border border-velvana-charcoal/10 bg-card px-4 text-sm outline-none transition-colors focus:border-velvana-green focus:ring-2 focus:ring-velvana-green/20"
              >
                <option value="all">All Continents</option>
                {continents.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name} ({c.count})
                  </option>
                ))}
              </select>
              <select
                value={activeDestination}
                onChange={(e) => setActiveDestination(e.target.value)}
                className="h-11 rounded-full border border-velvana-charcoal/10 bg-card px-4 text-sm outline-none transition-colors focus:border-velvana-green focus:ring-2 focus:ring-velvana-green/20"
              >
                <option value="all">All Destinations</option>
                {destinations.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name} ({d.count})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[4/5] rounded-2xl bg-velvana-charcoal/10" />
                  <div className="mt-4 space-y-3">
                    <div className="h-4 w-3/4 rounded bg-velvana-charcoal/10" />
                    <div className="h-3 w-1/2 rounded bg-velvana-charcoal/10" />
                    <div className="h-3 w-1/3 rounded bg-velvana-charcoal/10" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div>
              {filtered.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="text-base text-velvana-muted">{t("escapes.noResults")}</p>
                  <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-velvana-muted">
                    Tell us where you dream of going and we will shape a journey around you.
                  </p>
                  <Link
                    href="/booking"
                    className="mt-8 inline-flex items-center gap-3 rounded-full bg-velvana-forest px-8 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-velvana-forest-dark"
                  >
                    Plan a tailored trip
                    <ArrowRight size={16} />
                  </Link>
                </div>
              ) : (
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filtered.map((escape) => (
                    <Link
                      key={escape.id}
                      href={`/escape/${escape.slug}`}
                      className="group relative block overflow-hidden rounded-2xl"
                    >
                      <div className="relative aspect-[4/5]">
                        <Image
                          src={escape.image}
                          alt={escape.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-velvana-ink/80 via-velvana-ink/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                        <p className="text-[10px] uppercase tracking-[0.35em] text-velvana-gold">
                          {escape.duration} · <PriceDisplay amount={escape.priceFrom} currency={escape.priceCurrency as CurrencyCode} />
                        </p>
                        <h3 className="mt-1 text-2xl font-medium tracking-tight group-hover:text-velvana-gold">
                          {escape.name}
                        </h3>
                        {escape.tagline && (
                          <p className="mt-1 text-sm text-velvana-gold">{escape.tagline}</p>
                        )}
                        {escape.shortDescription && (
                          <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/70">
                            {escape.shortDescription}
                          </p>
                        )}
                        <div className="mt-4 flex items-center justify-between">
                          <span className="text-xs font-medium uppercase tracking-[0.2em] text-velvana-gold">
                            {escape.accommodationStandard}
                          </span>
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm transition-all duration-300 group-hover:bg-card group-hover:text-velvana-charcoal">
                            <ArrowRight size={17} />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}