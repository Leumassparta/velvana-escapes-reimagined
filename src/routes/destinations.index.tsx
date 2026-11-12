import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { useLanguage } from "@/contexts/language-context";
import { DESTINATIONS } from "@/constants/destinations";
import { z } from "zod";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { listDestinationsPage } from "@/lib/catalog.functions";

const destinationsQuery = () =>
  queryOptions({ queryKey: ["destinations-page"], queryFn: () => listDestinationsPage() });

export const Route = createFileRoute("/destinations/")({
  validateSearch: (search) => z.object({ continent: z.string().max(100).optional() }).parse(search),
  loader: ({ context }) => context.queryClient.ensureQueryData(destinationsQuery()),
  head: () => ({
    meta: [
      { title: "Destinations | Velvana Escapes" },
      { name: "description", content: "Explore destinations across Africa, Europe and beyond, hand-picked by Velvana Escapes." },
      { property: "og:title", content: "Destinations | Velvana Escapes" },
      { property: "og:description", content: "Explore destinations across Africa, Europe and beyond, hand-picked by Velvana Escapes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DestinationsPage,
});


function DestinationsPage() {
  const { t } = useLanguage();
  const { continent: continentSlug } = Route.useSearch();
  const { data } = useSuspenseQuery(destinationsQuery());
  const continentsWithDestinations = data.continents.filter((c) =>
    data.destinations.some((d) => d.continent?.slug === c.slug),
  );
  const selected = data.continents.find((c) => c.slug === continentSlug) ?? null;
  const shown = selected ? data.destinations.filter((d) => d.continent?.slug === selected.slug) : data.destinations;
  const chip = (active: boolean) =>
    `rounded-full px-5 py-2 text-sm font-medium transition-all ${
      active
        ? "bg-velvana-green text-white"
        : "border border-velvana-charcoal/10 bg-white text-velvana-charcoal/70 hover:border-velvana-green hover:text-velvana-green"
    }`;
  return (
    <main id="main-content">
      <Navbar />

      <section className="relative min-h-[60vh] overflow-hidden bg-velvana-charcoal text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/IMG-20260810-WA0000.jpg"
            alt="Destinations"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-velvana-charcoal/60" />
        <div className="relative z-10 mx-auto flex min-h-[60vh] max-w-7xl items-end px-6 pb-20 lg:px-8 lg:pb-24">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
              {t("destinations.title")}
            </p>
            <h1 className="text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              {t("destinations.title")}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
              {t("destinations.description")}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {continentsWithDestinations.length > 0 && (
            <div className="mb-12 flex flex-wrap gap-3" aria-label="Filter by continent">
              <Link href="/destinations" className={chip(!selected)}>
                All
              </Link>
              {continentsWithDestinations.map((c) => (
                <Link key={c.id} href={`/destinations?continent=${c.slug}`} className={chip(selected?.slug === c.slug)}>
                  {c.name}
                </Link>
              ))}
            </div>
          )}

          {selected && (
            <div className="mb-12 max-w-3xl">
              <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">{selected.name}</h2>
              {selected.description && (
                <p className="mt-4 text-base leading-relaxed text-velvana-muted">{selected.description}</p>
              )}
              <Link
                href={`/escapes?continent=${selected.slug}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-velvana-green hover:text-velvana-green-dark"
              >
                View escapes in {selected.name} <ArrowRight size={16} />
              </Link>
            </div>
          )}

          {data.destinations.length > 0 ? (
            shown.length > 0 ? (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {shown.map((destination) => (
                  <Link
                    key={destination.id}
                    href={`/destinations/${destination.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-velvana-charcoal/5 bg-white transition-all duration-300 hover:shadow-xl"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={destination.image}
                        alt={destination.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {destination.continent && (
                        <div className="absolute left-4 top-4">
                          <span className="rounded-full bg-velvana-green/90 px-3 py-1 text-xs font-medium text-white">
                            {destination.continent.name}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-2 text-xs text-velvana-muted">
                        <span>{destination.region}</span>
                        <span>·</span>
                        <span>{destination.country}</span>
                      </div>
                      <h3 className="mt-2 text-2xl font-medium tracking-tight group-hover:text-velvana-green">
                        {destination.name}
                      </h3>
                      {destination.shortDescription && (
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-velvana-muted">
                          {destination.shortDescription}
                        </p>
                      )}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {destination.highlights.slice(0, 3).map((highlight) => (
                          <span key={highlight} className="rounded-full bg-velvana-ivory px-3 py-1 text-xs text-velvana-charcoal/70">
                            {highlight}
                          </span>
                        ))}
                      </div>
                      <div className="mt-4 flex justify-end">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-velvana-green/5 text-velvana-green transition-all group-hover:bg-velvana-green group-hover:text-white">
                          <ArrowRight size={16} />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-base text-velvana-muted">No destinations in this region yet.</p>
            )
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {DESTINATIONS.map((destination) => (
                <Link
                  key={destination.name}
                  href={`/destinations/${destination.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-velvana-charcoal/5 bg-white transition-all duration-300 hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={destination.image}
                      alt={destination.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute left-4 top-4">
                      <span className="rounded-full bg-velvana-green/90 px-3 py-1 text-xs font-medium text-white">
                        {destination.category}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs text-velvana-muted">
                      <span>{destination.region}</span>
                      <span>·</span>
                      <span>{destination.country}</span>
                    </div>
                    <h3 className="mt-2 text-2xl font-medium tracking-tight group-hover:text-velvana-green">
                      {destination.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-velvana-muted">
                      {destination.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {destination.highlights.slice(0, 3).map((highlight) => (
                        <span
                          key={highlight}
                          className="rounded-full bg-velvana-ivory px-3 py-1 text-xs text-velvana-charcoal/70"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-velvana-green">{destination.duration}</p>
                        <p className="text-xs text-velvana-muted">{destination.price}</p>
                      </div>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-velvana-green/5 text-velvana-green transition-all group-hover:bg-velvana-green group-hover:text-white">
                        <ArrowRight size={16} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}