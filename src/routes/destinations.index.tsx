import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { useLanguage } from "@/contexts/language-context";
import { DESTINATIONS } from "@/constants/destinations";

export const Route = createFileRoute("/destinations/")({
  head: () => ({
    meta: [
      { title: "Destinations | Velvana Escapes" },
      { name: "description", content: "Explore destinations across Africa, Europe and beyond, hand-picked by Velvana Escapes." },
      { property: "og:title", content: "Destinations | Velvana Escapes" },
      { property: "og:description", content: "Explore destinations across Africa, Europe and beyond, hand-picked by Velvana Escapes." },
    ],
  }),
  component: DestinationsPage,
});


function DestinationsPage() {
  const { t } = useLanguage();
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
        </div>
      </section>

      <Footer />
    </main>
  );
}