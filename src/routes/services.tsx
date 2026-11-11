import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { ArrowRight, Plane, Hotel, Shield, FileText, Crown, Building2, BookOpen, Bot } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { ROUTES } from "@/constants/route";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | Velvana Escapes" },
      { name: "description", content: "Flights, hotels, visas, travel insurance and more \u2014 everything Velvana arranges for you." },
      { property: "og:title", content: "Services | Velvana Escapes" },
      { property: "og:description", content: "Flights, hotels, visas, travel insurance and more \u2014 everything Velvana arranges for you." },
    ],
  }),
  component: ServicesPage,
});


const services = [
  {
    title: "Flight Booking",
    description: "Seamless flight bookings to any destination in the world. Compare prices, choose your preferred airlines, and let us handle the rest.",
    icon: Plane,
    href: ROUTES.FLIGHTS,
    color: "bg-velvana-green",
  },
  {
    title: "Hotel Booking",
    description: "From luxury lodges to boutique hotels — we secure the best rates and exclusive perks at handpicked properties worldwide.",
    icon: Hotel,
    href: ROUTES.HOTELS,
    color: "bg-velvana-gold",
  },
  {
    title: "Visa Assistance",
    description: "Navigating visa requirements can be stressful. Our team guides you through the entire process with clear, step-by-step support.",
    icon: FileText,
    href: ROUTES.VISA,
    color: "bg-velvana-charcoal",
  },
  {
    title: "Travel Insurance",
    description: "Comprehensive travel insurance for peace of mind. Medical cover, trip cancellation, lost luggage — we&apos;ve got you protected.",
    icon: Shield,
    href: ROUTES.INSURANCE,
    color: "bg-velvana-green-dark",
  },
  {
    title: "Loyalty Programme",
    description: "The more you explore with Velvana, the more you earn. Exclusive rewards, upgrades, and VIP treatment for our returning Escapers.",
    icon: Crown,
    href: ROUTES.LOYALTY,
    color: "bg-velvana-gold",
  },
  {
    title: "Corporate Dashboard",
    description: "Streamlined travel management for businesses. Track bookings, manage budgets, and access detailed reports in one place.",
    icon: Building2,
    href: ROUTES.CORPORATE,
    color: "bg-velvana-charcoal",
  },
  {
    title: "Travel Journal",
    description: "Document your journeys with our built-in travel journal. Upload photos, write stories, and create a digital scrapbook of your adventures.",
    icon: BookOpen,
    href: ROUTES.JOURNAL,
    color: "bg-velvana-green",
  },
  {
    title: "AI Travel Assistant",
    description: "Meet Velvana AI — your personal travel concierge. Get instant recommendations, itineraries, and answers to all your travel questions.",
    icon: Bot,
    href: "#ai-assistant",
    color: "bg-velvana-green-dark",
  },
];

function ServicesPage() {
  return (
    <main id="main-content">
      <Navbar />

      <section className="relative min-h-[60vh] overflow-hidden bg-velvana-charcoal text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/IMG-20260810-WA0000.jpg"
            alt="Velvana Services"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-velvana-charcoal/60" />
        <div className="relative z-10 mx-auto flex min-h-[60vh] max-w-7xl items-end px-6 pb-20 lg:px-8 lg:pb-24">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
              Our Services
            </p>
            <h1 className="text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Everything you need,
              <br />
              <span className="text-white/60">in one place.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
              From flights to loyalty rewards — we&apos;ve built a complete travel ecosystem
              designed around you.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-velvana-charcoal/5 bg-white transition-all duration-300 hover:shadow-xl"
              >
                <div className={`flex h-48 items-center justify-center ${service.color}`}>
                  <service.icon size={48} className="text-white" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-medium tracking-tight">{service.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-velvana-muted">
                    {service.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-velvana-green transition-colors group-hover:text-velvana-green-dark">
                    {service.title === "AI Travel Assistant" ? "Try now" : "Learn more"}
                    <ArrowRight size={16} />
                  </span>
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
