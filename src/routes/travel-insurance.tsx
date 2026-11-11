import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { ArrowRight, Shield } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";

export const Route = createFileRoute("/travel-insurance")({
  head: () => ({
    meta: [
      { title: "Travel Insurance | Velvana Escapes" },
      { name: "description", content: "Travel with peace of mind: insurance options arranged by Velvana Escapes." },
      { property: "og:title", content: "Travel Insurance | Velvana Escapes" },
      { property: "og:description", content: "Travel with peace of mind: insurance options arranged by Velvana Escapes." },
    ],
  }),
  component: InsurancePage,
});


const plans = [
  {
    title: "Basic Cover",
    price: "$25",
    duration: "per trip",
    description: "Essential coverage for short getaways and domestic travel.",
    features: ["Medical emergencies up to $50,000", "Trip cancellation", "Lost luggage", "24/7 assistance"],
  },
  {
    title: "Premium Cover",
    price: "$65",
    duration: "per trip",
    description: "Comprehensive protection for international adventures.",
    features: ["Medical emergencies up to $200,000", "Trip cancellation & interruption", "Lost or delayed luggage", "Emergency evacuation", "Rental car damage"],
    popular: true,
  },
  {
    title: "Annual Cover",
    price: "$180",
    duration: "per year",
    description: "Unlimited trips throughout the year with full coverage.",
    features: ["Unlimited trips", "Medical emergencies up to $500,000", "Worldwide coverage", "Adventure activities included", "Pre-existing conditions"],
  },
];

function InsurancePage() {
  return (
    <main id="main-content">
      <Navbar />

      <section className="relative min-h-[60vh] overflow-hidden bg-velvana-charcoal text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/IMG-20260810-WA0005.jpg"
            alt="Travel Insurance"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-velvana-charcoal/60" />
        <div className="relative z-10 mx-auto flex min-h-[60vh] max-w-7xl items-end px-6 pb-20 lg:px-8 lg:pb-24">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
              Travel Insurance
            </p>
            <h1 className="text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Travel with
              <br />
              <span className="text-white/60">complete peace of mind.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
              Comprehensive travel insurance tailored for African adventures. Because the best journeys are the ones where you can relax.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
              Coverage plans
            </p>
            <h2 className="mt-5 text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
              Choose your protection
            </h2>
            <p className="mt-4 text-base text-velvana-muted">
              All plans include 24/7 emergency support and easy claims process.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.title}
                className={`relative flex flex-col rounded-2xl border ${
                  plan.popular
                    ? "border-velvana-gold shadow-xl"
                    : "border-velvana-charcoal/5"
                } bg-white p-8`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-velvana-gold px-4 py-1 text-xs font-medium text-white">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-medium">{plan.title}</h3>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-4xl font-medium text-velvana-green">{plan.price}</span>
                  <span className="text-sm text-velvana-muted">{plan.duration}</span>
                </div>
                <p className="mt-3 text-sm text-velvana-muted">{plan.description}</p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm">
                      <Shield size={16} className="text-velvana-green" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/booking"
                  className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all ${
                    plan.popular
                      ? "bg-velvana-green text-white hover:bg-velvana-green-dark"
                      : "border border-velvana-charcoal/20 text-velvana-charcoal hover:border-velvana-charcoal"
                  }`}
                >
                  Get insured
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
