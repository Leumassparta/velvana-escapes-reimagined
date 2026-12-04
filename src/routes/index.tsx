import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/media/image";
import { resolveMedia } from "@/lib/media";
import { AppLink as Link } from "@/components/app-link";
import { ArrowRight, ArrowDown, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { useLanguage } from "@/contexts/language-context";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Velvana Escapes \u2014 Escape. Explore. Experience." },
      {
        name: "description",
        content:
          "Curating premium travel experiences around the world: safaris, coastal escapes, highlands and cultural journeys.",
      },
      { property: "og:title", content: "Velvana Escapes \u2014 Escape. Explore. Experience." },
      {
        property: "og:description",
        content:
          "Curating premium travel experiences around the world: safaris, coastal escapes, highlands and cultural journeys.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const { t } = useLanguage();

  return (
    <main id="main-content">
      <Navbar />

      {/* Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-velvana-ink text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/IMG-20260810-WA0000.jpg"
            alt="Velvana Escapes"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-velvana-ink/70" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-velvana-ink via-velvana-ink/40 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-32 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.4em] text-white/60">
              Curated journeys &middot; Kenya &amp; beyond
            </p>
            <h1 className="font-heading text-[clamp(2.75rem,9vw,7.5rem)] font-medium leading-[0.9]">
              <span className="italic tracking-[-0.01em] text-velvana-gold-light">Escape.</span>
              <br />
              <span className="tracking-[0.02em]">EXPLORE.</span>
              <br />
              <span className="tracking-[0.02em]">EXPERIENCE.</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              {t("hero.subtitle")}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/escapes"
                className="group inline-flex items-center gap-3 rounded-full bg-velvana-gold px-7 py-4 text-sm font-medium text-velvana-forest transition-all duration-300 hover:bg-velvana-gold-light"
              >
                {t("hero.exploreEscapes")}
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/experiences"
                className="rounded-full border border-white/30 px-7 py-4 text-sm text-white transition-all duration-300 hover:border-white hover:bg-white/10"
              >
                {t("hero.discoverExperiences")}
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-white/50 sm:flex">
          <span className="text-[9px] uppercase tracking-[0.35em]">Discover</span>
          <ArrowDown size={16} className="animate-bounce" />
        </div>
      </section>

      {/* Welcome to Velvana */}
      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
              {t("home.companyIntro.title")}
            </p>
            <h2 className="mt-5 text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
              Curating extraordinary journeys
            </h2>
            <p className="mt-6 text-base leading-relaxed text-velvana-muted">
              Velvana Escapes curated premium travel experiences around the world, connecting
              travellers with remarkable destinations, authentic cultures and extraordinary moments.
              Every journey is thoughtfully shaped around discovery, connection and the feeling of
              experiencing the world more deeply.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-3 rounded-full bg-velvana-forest px-8 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-velvana-forest-dark"
              >
                {t("home.companyIntro.ourStory")}
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/booking"
                className="rounded-full border border-velvana-charcoal/20 px-8 py-4 text-sm text-velvana-charcoal transition-all duration-300 hover:border-velvana-charcoal"
              >
                {t("home.companyIntro.startPlanning")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="bg-card py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
                {t("destinations.featured")}
              </p>
              <h2 className="mt-5 text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
                {t("destinations.title")}
              </h2>
            </div>
            <Link
              href="/destinations"
              className="group inline-flex items-center gap-3 border-b border-velvana-charcoal/30 pb-2 text-sm transition-colors hover:border-velvana-charcoal"
            >
              {t("destinations.viewAll")}
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                name: "Masai Mara",
                region: "Kenya",
                image: "/images/IMG-20260810-WA0002.jpg",
                href: "/destinations/masai-mara",
              },
              {
                name: "Diani Beach",
                region: "Kenya",
                image: "/images/IMG-20260810-WA0008.jpg",
                href: "/destinations/diani-beach",
              },
              {
                name: "Mount Kenya",
                region: "Kenya",
                image: "/images/IMG-20260810-WA0009.jpg",
                href: "/destinations/mount-kenya",
              },
              {
                name: "Lamu Old Town",
                region: "Kenya",
                image: "/images/IMG-20260810-WA0010.jpg",
                href: "/destinations/lamu-old-town",
              },
            ].map((dest) => (
              <Link
                key={dest.name}
                href={dest.href}
                className="group relative block overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-velvana-ink/80 via-velvana-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-[10px] uppercase tracking-[0.35em] text-velvana-gold">
                    {dest.region}
                  </p>
                  <h3 className="mt-1 text-2xl font-medium tracking-tight group-hover:text-velvana-gold">
                    {dest.name}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm text-white/70">
                    {t("common.explore")} <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-card py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
            {t("home.values.title")}
          </p>
          <h2 className="mt-5 text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
            {t("home.values.title")}
          </h2>

          <div className="mt-16 grid gap-12 md:grid-cols-3">
            <div className="rounded-2xl border border-velvana-charcoal/5 p-8">
              <span className="text-5xl font-medium text-velvana-gold">01</span>
              <h3 className="mt-5 text-xl font-medium">{t("home.values.purpose")}</h3>
              <p className="mt-3 text-sm leading-relaxed text-velvana-muted">
                To inspire people to discover the world through meaningful journeys that create
                lasting memories, broaden perspective and celebrate the beauty of humanity and the
                natural world.
              </p>
            </div>
            <div className="rounded-2xl border border-velvana-charcoal/5 p-8">
              <span className="text-5xl font-medium text-velvana-gold">02</span>
              <h3 className="mt-5 text-xl font-medium">{t("home.values.mission")}</h3>
              <p className="mt-3 text-sm leading-relaxed text-velvana-muted">
                To curate seamless, meaningful travel experiences that connect people with the
                world&apos;s remarkable destinations, cultures, communities and natural wonders.
              </p>
            </div>
            <div className="rounded-2xl border border-velvana-charcoal/5 p-8">
              <span className="text-5xl font-medium text-velvana-gold">03</span>
              <h3 className="mt-5 text-xl font-medium">{t("home.values.vision")}</h3>
              <p className="mt-3 text-sm leading-relaxed text-velvana-muted">
                To become the world&apos;s most trusted curator of premium travel experiences,
                inspiring people to discover, connect with and appreciate the beauty cultures
                wonders of the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
              What we stand for
            </p>
            <h2 className="mt-5 text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
              Core Values
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: "⭐",
                title: "Excellence",
                description: "Thoughtful detail. Trustworthy standards.",
              },
              {
                icon: "🤝",
                title: "Integrity",
                description: "Honest guidance. Trustworthy service.",
              },
              {
                icon: "🌿",
                title: "Stewardship",
                description: "Respect for places and people.",
              },
              {
                icon: "🔍",
                title: "Curiosity",
                description: "A world beyond the familiar.",
              },
              {
                icon: "✨",
                title: "Meaningful experiences",
                description: "Journeys with lasting value.",
              },
              {
                icon: "🌍",
                title: "Togetherness",
                description: "Connection through discovery.",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-velvana-charcoal/5 bg-card p-8"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{value.icon}</span>
                  <h3 className="text-xl font-medium">{value.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-velvana-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-card py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
              Complete travel ecosystem
            </p>
            <h2 className="mt-5 text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
              Everything you need, in one place.
            </h2>
            <p className="mt-4 text-base text-velvana-muted">
              From flights to loyalty rewards — we&apos;ve built a complete travel experience around
              you.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Flight Booking", href: "/flights", icon: "✈" },
              { title: "Hotel Booking", href: "/hotels", icon: "🏨" },
              { title: "Visa Assistance", href: "/visa-assistance", icon: "📋" },
              { title: "Travel Insurance", href: "/travel-insurance", icon: "🛡" },
              { title: "Loyalty Programme", href: "/loyalty", icon: "👑" },
              { title: "Traveller Reviews", href: "/reviews", icon: "⭐" },
              { title: "Travel Journal", href: "/journal", icon: "📖" },
              { title: "AI Assistant", href: "#ai-assistant", icon: "🤖" },
            ].map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group flex flex-col items-center rounded-2xl border border-velvana-charcoal/5 bg-velvana-ivory p-6 text-center transition-all duration-300 hover:border-velvana-green/20 hover:shadow-lg"
              >
                <span className="text-4xl">{service.icon}</span>
                <h3 className="mt-4 text-lg font-medium group-hover:text-velvana-green">
                  {service.title}
                </h3>
                <span className="mt-2 inline-flex items-center gap-1 text-sm text-velvana-green opacity-0 transition-opacity group-hover:opacity-100">
                  Explore <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NATURE IMMERSIONS, LOCAL EXPERIENCES, HANDPICKED DESTINATIONS, MADE WITH Purpose */}
      <section className="bg-velvana-ink py-24 text-white sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-white/10 p-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-velvana-green/20">
                <span className="text-3xl">🌿</span>
              </div>
              <h3 className="mt-5 text-xl font-medium text-velvana-gold">NATURE IMMERSIONS</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">Reconnect with nature.</p>
            </div>
            <div className="rounded-2xl border border-white/10 p-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-velvana-green/20">
                <span className="text-3xl">🎭</span>
              </div>
              <h3 className="mt-5 text-xl font-medium text-velvana-gold">LOCAL EXPERIENCES</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                Culture. People. Stories.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 p-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-velvana-green/20">
                <span className="text-3xl">🗺️</span>
              </div>
              <h3 className="mt-5 text-xl font-medium text-velvana-gold">
                HANDPICKED DESTINATIONS
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                Thoughtful. Authentic. Distinctive.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 p-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-velvana-green/20">
                <span className="text-3xl">❤️</span>
              </div>
              <h3 className="mt-5 text-xl font-medium text-velvana-gold">MADE WITH PURPOSE</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">For memories that last.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-velvana-forest py-24 text-white sm:py-32">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${resolveMedia("/images/IMG-20260810-WA0008.jpg")})` }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
              Ready to experience the Velvana difference?
            </h2>
            <p className="mt-6 text-base leading-relaxed text-white/70">
              Let&apos;s design a journey that tells your story.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/booking"
                className="inline-flex items-center gap-3 rounded-full bg-card px-8 py-4 text-sm font-medium text-velvana-green transition-all duration-300 hover:bg-card/90"
              >
                Start planning
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/30 px-8 py-4 text-sm text-white transition-all duration-300 hover:border-white hover:bg-white/10"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <NewsletterSection />
    </main>
  );
}
