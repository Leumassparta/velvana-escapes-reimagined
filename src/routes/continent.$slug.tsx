import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PriceDisplay } from "@/components/ui/price-display";
import { CurrencyCode } from "@/lib/currency";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getContinent } from "@/lib/catalog.functions";


const continentQuery = (slug: string) =>
  queryOptions({ queryKey: ["continent", slug], queryFn: () => getContinent({ data: { slug } }) });

export const Route = createFileRoute("/continent/$slug")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(continentQuery(params.slug)),
  head: ({ loaderData }) => {
    const item = loaderData;
    const fallbackTitle = "Continent | Velvana Escapes";
    const fallbackDesc = "Featured escapes and destinations on this continent.";
    const title = item ? `Discover ${item.name} with Velvana Escapes` : fallbackTitle;
    const description = item?.description || fallbackDesc;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: ContinentPage,
});



function ContinentPage() {
  const { slug } = Route.useParams();
  const { data: continent } = useSuspenseQuery(continentQuery(slug));

  if (!continent) {
    return (
      <main id="main-content">
        <Navbar />
        <section className="flex min-h-screen items-center justify-center bg-velvana-ivory">
          <div className="text-center p-8">
            <h1 className="text-4xl font-medium">Continent not found</h1>
            <Link href="/continents" className="mt-4 inline-flex items-center gap-2 text-velvana-green">
              Browse continents <ArrowRight size={16} />
            </Link>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main id="main-content">
      <Navbar />

      <section className="relative min-h-[60vh] overflow-hidden bg-velvana-charcoal text-white">
        <div className="absolute inset-0">
          <Image
            src={continent.image || "/images/IMG-20260810-WA0000.jpg"}
            alt={continent.name}
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-velvana-charcoal/60" />
        <div className="relative z-10 mx-auto flex min-h-[60vh] max-w-7xl items-end px-6 pb-20 lg:px-8 lg:pb-24">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
              {continent.name}
            </p>
            <h1 className="text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Discover {continent.name}
            </h1>
            {continent.description && (
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
                {continent.description}
              </p>
            )}
          </div>
        </div>
      </section>

      {continent.escapes.length > 0 && (
        <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end mb-16">
              <div className="max-w-2xl">
                <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
                  Featured Escapes
                </p>
                <h2 className="mt-5 text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
                  Curated journeys in {continent.name}
                </h2>
              </div>
              <Link
                href={`/escapes?continent=${continent.slug}`}
                className="group inline-flex items-center gap-3 border-b border-velvana-charcoal/30 pb-2 text-sm transition-colors hover:border-velvana-charcoal"
              >
                View all escapes
                <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {continent.escapes.map((escape) => (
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
                  <div className="absolute inset-0 bg-gradient-to-t from-velvana-charcoal/80 via-velvana-charcoal/20 to-transparent" />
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
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {continent.destinations.length > 0 && (
        <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end mb-16">
              <div className="max-w-2xl">
                <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
                  Destinations
                </p>
                <h2 className="mt-5 text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
                  Places to discover in {continent.name}
                </h2>
              </div>
              <Link
                href={`/destinations?continent=${continent.slug}`}
                className="group inline-flex items-center gap-3 border-b border-velvana-charcoal/30 pb-2 text-sm transition-colors hover:border-velvana-charcoal"
              >
                View all destinations
                <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {continent.destinations.map((destination) => (
                <Link
                  key={destination.id}
                  href={`/destination/${destination.slug}`}
                  className="group relative block overflow-hidden rounded-2xl"
                >
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={destination.image}
                      alt={destination.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-velvana-charcoal/80 via-velvana-charcoal/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                    <p className="text-[10px] uppercase tracking-[0.35em] text-velvana-gold">
                      {destination.region}, {destination.country}
                    </p>
                    <h3 className="mt-1 text-2xl font-medium tracking-tight group-hover:text-velvana-gold">
                      {destination.name}
                    </h3>
                    {destination.shortDescription && (
                      <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/70">
                        {destination.shortDescription}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}