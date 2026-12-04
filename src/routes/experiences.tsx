import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { listExperiencesPage } from "@/lib/catalog.functions";
import { useState } from "react";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { ArrowRight, MapPin } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { useLanguage } from "@/contexts/language-context";
import { PriceDisplay } from "@/components/ui/price-display";
import { CurrencyCode } from "@/lib/currency";

const experiencesPageQuery = () => queryOptions({ queryKey: ["experiencesPage"], queryFn: () => listExperiencesPage() });

export const Route = createFileRoute("/experiences")({
  loader: ({ context }) => context.queryClient.ensureQueryData(experiencesPageQuery()),
  head: () => ({
    meta: [
      { title: "Experiences | Velvana Escapes" },
      { name: "description", content: "Safari, cultural, coastal and adventure experiences you can book on their own or as part of an escape." },
      { property: "og:title", content: "Experiences | Velvana Escapes" },
      { property: "og:description", content: "Safari, cultural, coastal and adventure experiences you can book on their own or as part of an escape." },
    ],
  }),
  component: ExperiencesPage,
});




function ExperiencesPage() {
  const { t } = useLanguage();
  const {
    data: { experiences, categories },
  } = useSuspenseQuery(experiencesPageQuery());
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const loading = false;

  const filtered = experiences.filter((e) => {
    const matchesCategory = activeCategory === "all" || e.category === activeCategory;
    const matchesSearch =
      !searchQuery ||
      e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main id="main-content">
      <Navbar />

      <section className="relative min-h-[60vh] overflow-hidden bg-velvana-ink text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/IMG-20260810-WA0004.jpg"
            alt="Experiences"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-velvana-ink/60" />
        <div className="relative z-10 mx-auto flex min-h-[60vh] max-w-7xl items-end px-6 pb-20 lg:px-8 lg:pb-24">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
              {t("experiences.title")}
            </p>
            <h1 className="text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              {t("experiences.subtitle")}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
              {t("experiences.description")}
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
                Experiences that move you
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("experiences.search")}
                className="h-11 w-full rounded-full border border-velvana-charcoal/10 bg-card px-5 text-sm outline-none transition-colors focus:border-velvana-green focus:ring-2 focus:ring-velvana-green/20 sm:w-72"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-10">
            <button
              onClick={() => setActiveCategory("all")}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                activeCategory === "all"
                  ? "bg-velvana-forest text-white shadow-lg"
                  : "border border-velvana-charcoal/10 text-velvana-charcoal/70 hover:border-velvana-charcoal/20"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.name
                    ? "bg-velvana-forest text-white shadow-lg"
                    : "border border-velvana-charcoal/10 text-velvana-charcoal/70 hover:border-velvana-charcoal/20"
                }`}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[4/3] rounded-2xl bg-velvana-charcoal/10" />
                  <div className="mt-4 space-y-3">
                    <div className="h-4 w-3/4 rounded bg-velvana-charcoal/10" />
                    <div className="h-3 w-1/2 rounded bg-velvana-charcoal/10" />
                    <div className="h-3 w-1/3 rounded bg-velvana-charcoal/10" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              {filtered.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="text-base text-velvana-muted">{t("experiences.noResults")}</p>
                  <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-velvana-muted">
                    Tell us the experience you have in mind and we will arrange it for you.
                  </p>
                  <Link
                    href="/booking"
                    className="mt-8 inline-flex items-center gap-3 rounded-full bg-velvana-forest px-8 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-velvana-forest-dark"
                  >
                    Request a tailored experience
                    <ArrowRight size={16} />
                  </Link>
                </div>
              ) : (
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filtered.map((experience) => (
                    <Link
                      key={experience.id}
                      href={`/experience/${experience.slug}`}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-velvana-charcoal/5 bg-card transition-all duration-300 hover:shadow-xl"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={experience.image}
                          alt={experience.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute left-4 top-4">
                          <span className="rounded-full bg-velvana-green/90 px-3 py-1 text-xs font-medium text-white">
                            {experience.category}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex items-center gap-2 text-xs text-velvana-muted">
                          <MapPin size={12} />
                          {experience.duration || "Flexible duration"}
                        </div>
                        <h3 className="mt-2 text-lg font-medium tracking-tight group-hover:text-velvana-green">
                          {experience.name}
                        </h3>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-velvana-muted">
                          {experience.shortDescription}
                        </p>
                        <div className="mt-4 flex items-center justify-between">
                          {experience.priceFrom && (
                            <span className="text-sm font-medium text-velvana-green">
                              From <PriceDisplay amount={experience.priceFrom} currency={experience.priceCurrency as CurrencyCode} />
                            </span>
                          )}
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-velvana-green/5 text-velvana-green transition-all group-hover:bg-velvana-forest group-hover:text-white">
                            <ArrowRight size={14} />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
          </div>
      </section>

      <Footer />
    </main>
  );
}