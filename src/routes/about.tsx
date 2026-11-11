import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Velvana Escapes" },
      { name: "description", content: "The story behind Velvana Escapes and how we curate premium, cinematic travel experiences." },
      { property: "og:title", content: "About Us | Velvana Escapes" },
      { property: "og:description", content: "The story behind Velvana Escapes and how we curate premium, cinematic travel experiences." },
    ],
  }),
  component: AboutPage,
});


function AboutPage() {

  return (
    <main id="main-content">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[60vh] overflow-hidden bg-velvana-charcoal text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/IMG-20260810-WA0002.jpg"
            alt="About Velvana Escapes"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-velvana-charcoal/60" />
        <div className="relative z-10 mx-auto flex min-h-[60vh] max-w-7xl items-end px-6 pb-20 lg:px-8 lg:pb-24">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
              About Velvana Escapes
            </p>
            <h1 className="text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              We believe the
              <br />
              <span className="text-white/60">journey matters.</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <p className="text-base leading-relaxed text-velvana-muted">
              Velvana Escapes curated premium travel experiences around the world,
              connecting travellers with remarkable destinations, authentic cultures
              and extraordinary moments. Every journey is thoughtfully shaped around
              discovery, connection and the feeling of experiencing the world more deeply.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
              Our Story
            </h2>
            <div className="mt-10 space-y-6 text-base leading-relaxed text-velvana-muted">
              <p>
                Velvana Escapes was born from a single belief: travel should be more
                than checking destinations off a list. It should broaden perspectives,
                bring people closer to the world around them and create memories that
                last a lifetime.
              </p>
              <p>
                Founded in Kenya, Velvana began with a vision to curate meaningful
                travel experiences shaped by discovery, connection and thoughtful planning.
              </p>
              <p>
                Today, our ambition reaches across the world. We are building a travel
                brand that brings together remarkable destinations, enriching experiences
                and carefully considered journeys — from encounters with nature and culture
                to extraordinary island retreats and adventures beyond the familiar.
              </p>
              <p>
                Every detail should have a purpose. Every experience should add meaning.
                Because we don&apos;t simply help people decide where to go; we aspire to shape
                journeys that stay with them long after they return home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Purpose, Mission, Vision */}
      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-3">
            <div>
              <span className="text-5xl font-medium text-velvana-gold">01</span>
              <h3 className="mt-5 text-xl font-medium">Purpose</h3>
              <p className="mt-3 text-sm leading-relaxed text-velvana-muted">
                To inspire people to discover the world through meaningful journeys that
                create lasting memories, broaden perspective and celebrate the beauty of
                humanity and the natural world.
              </p>
            </div>
            <div>
              <span className="text-5xl font-medium text-velvana-gold">02</span>
              <h3 className="mt-5 text-xl font-medium">Mission</h3>
              <p className="mt-3 text-sm leading-relaxed text-velvana-muted">
                To curate seamless, meaningful travel experiences that connect people
                with the world&apos;s remarkable destinations, cultures, communities and
                natural wonders.
              </p>
            </div>
            <div>
              <span className="text-5xl font-medium text-velvana-gold">03</span>
              <h3 className="mt-5 text-xl font-medium">Vision</h3>
              <p className="mt-3 text-sm leading-relaxed text-velvana-muted">
                To become the world&apos;s most trusted curator of premium travel experiences,
                inspiring people to discover, connect with and appreciate the beauty,
                cultures and wonders of the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-24 text-velvana-charcoal sm:py-32">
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
              { icon: "⭐", title: "Excellence", description: "Thoughtful detail. Trustworthy standards." },
              { icon: "🤝", title: "Integrity", description: "Honest guidance. Trustworthy service." },
              { icon: "🌿", title: "Stewardship", description: "Respect for places and people." },
              { icon: "🔍", title: "Curiosity", description: "A world beyond the familiar." },
              { icon: "✨", title: "Meaningful experiences", description: "Journeys with lasting value." },
              { icon: "🌍", title: "Togetherness", description: "Connection through discovery." },
            ].map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-velvana-charcoal/5 bg-velvana-ivory p-8"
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

      {/* CTA */}
      <section className="bg-velvana-green py-24 text-white sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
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
                className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-medium text-velvana-green transition-all duration-300 hover:bg-white/90"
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
    </main>
  );
}