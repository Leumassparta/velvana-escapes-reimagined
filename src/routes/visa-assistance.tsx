import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { ServiceRequestForm } from "@/components/forms/service-request-form";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { ArrowRight, CheckCircle2, Clock, FileCheck, Globe } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";

export const Route = createFileRoute("/visa-assistance")({
  head: () => ({
    meta: [
      { title: "Visa Assistance | Velvana Escapes" },
      { name: "description", content: "Visa guidance and application support for your Velvana journey." },
      { property: "og:title", content: "Visa Assistance | Velvana Escapes" },
      { property: "og:description", content: "Visa guidance and application support for your Velvana journey." },
    ],
  }),
  component: VisaPage,
});


const visaServices = [
  {
    country: "Kenya",
    description: "Tourist visas, eVisa applications, and transit visas for Kenya.",
    processing: "3-5 business days",
    icon: Globe,
  },
  {
    country: "Tanzania",
    description: "Tanzania tourist visas, Zanzibar permits, and East African visas.",
    processing: "3-5 business days",
    icon: Globe,
  },
  {
    country: "Uganda",
    description: "Uganda tourist visas and East African Community visa processing.",
    processing: "2-4 business days",
    icon: Globe,
  },
  {
    country: "Rwanda",
    description: "Rwanda tourist visas, conference visas, and transit permits.",
    processing: "2-4 business days",
    icon: Globe,
  },
  {
    country: "South Africa",
    description: "South African tourist visas and business travel permits.",
    processing: "5-7 business days",
    icon: Globe,
  },
  {
    country: "Seychelles",
    description: "Seychelles tourist visas and entry permit assistance.",
    processing: "2-3 business days",
    icon: Globe,
  },
];

const processSteps = [
  {
    title: "Submit Documents",
    description: "Provide your passport copy, photos, and travel details through our secure portal.",
    icon: FileCheck,
  },
  {
    title: "We Process",
    description: "Our visa specialists handle the application with the respective embassy or online portal.",
    icon: Clock,
  },
  {
    title: "Receive Visa",
    description: "Get your approved visa delivered digitally or via courier, ready for travel.",
    icon: CheckCircle2,
  },
];

const fieldLabel = "block text-xs uppercase tracking-[0.2em] text-velvana-muted";

function VisaPage() {
  const [country, setCountry] = useState("");
  const [nationality, setNationality] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("1");
  return (
    <main id="main-content">
      <Navbar />

      <section className="relative min-h-[60vh] overflow-hidden bg-velvana-charcoal text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/IMG-20260810-WA0006.jpg"
            alt="Visa Assistance"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-velvana-charcoal/60" />
        <div className="relative z-10 mx-auto flex min-h-[60vh] max-w-7xl items-end px-6 pb-20 lg:px-8 lg:pb-24">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
              Visa Assistance
            </p>
            <h1 className="text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Travel without
              <br />
              <span className="text-white/60">the paperwork stress.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
              We handle your visa applications end-to-end so you can focus on the excitement of your upcoming journey.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
              How it works
            </p>
            <h2 className="mt-5 text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
              Three simple steps
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {processSteps.map((step, index) => (
              <div key={step.title} className="rounded-2xl border border-velvana-charcoal/5 bg-white p-8 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-velvana-green/10">
                  <step.icon size={28} className="text-velvana-green" />
                </div>
                <span className="mt-4 block text-xs font-medium uppercase tracking-[0.2em] text-velvana-gold">
                  Step {index + 1}
                </span>
                <h3 className="mt-2 text-xl font-medium">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-velvana-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
              Destinations
            </p>
            <h2 className="mt-5 text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
              Countries we cover
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visaServices.map((service) => (
              <div
                key={service.country}
                className="rounded-2xl border border-velvana-charcoal/5 bg-velvana-ivory p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-velvana-green/10">
                    <service.icon size={20} className="text-velvana-green" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium">{service.country}</h3>
                    <p className="text-xs text-velvana-muted">{service.processing}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-velvana-muted">
                  {service.description}
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-velvana-green transition-colors hover:text-velvana-green-dark"
                >
                  Inquire now
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-velvana-green py-24 text-white sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
              Ready to travel stress-free?
            </h2>
            <p className="mt-6 text-base leading-relaxed text-white/70">
              Let us handle your visa application while you plan the fun part.
            </p>
            <div className="mt-10">
              <Link
                href="#visa-request"
                className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-medium text-velvana-green transition-all duration-300 hover:bg-white/90"
              >
                Get started
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="visa-request" className="scroll-mt-24 bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">Visa request</p>
            <h2 className="mt-5 text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">Start your application</h2>
            <p className="mt-4 text-base text-velvana-muted">
              Tell us where you&apos;re going and our visa specialists will guide you through the next steps.
            </p>
          </div>
          <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-velvana-charcoal/5 bg-white p-8 shadow-sm">
            <div className="mb-6 grid gap-6 md:grid-cols-4">
              <div>
                <label htmlFor="visa-country" className={fieldLabel}>Destination country *</label>
                <Input id="visa-country" list="visa-countries" value={country} onChange={(e) => setCountry(e.target.value)} maxLength={80} className="mt-2 h-12" />
                <datalist id="visa-countries">
                  {visaServices.map((v) => (
                    <option key={v.country} value={v.country} />
                  ))}
                </datalist>
              </div>
              <div>
                <label htmlFor="visa-nationality" className={fieldLabel}>Your nationality *</label>
                <Input id="visa-nationality" value={nationality} onChange={(e) => setNationality(e.target.value)} maxLength={80} className="mt-2 h-12" />
              </div>
              <div>
                <label htmlFor="visa-date" className={fieldLabel}>Travel date</label>
                <Input id="visa-date" type="date" value={travelDate} onChange={(e) => setTravelDate(e.target.value)} className="mt-2 h-12" />
              </div>
              <div>
                <label htmlFor="visa-travellers" className={fieldLabel}>Travellers</label>
                <select
                  id="visa-travellers"
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                  className="mt-2 h-12 w-full rounded-lg border border-velvana-charcoal/10 bg-transparent px-4 text-sm outline-none focus:border-velvana-green focus:ring-2 focus:ring-velvana-green/20"
                >
                  {["1", "2", "3", "4", "5+"].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
            </div>
            <ServiceRequestForm
              service="visa"
              submitLabel="Request visa assistance"
              validate={() => (!country.trim() || !nationality.trim() ? "Please add the destination country and your nationality." : null)}
              fields={[
                ["Destination country", country],
                ["Nationality", nationality],
                ["Travel date", travelDate],
                ["Travellers", travellers],
              ]}
            />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
