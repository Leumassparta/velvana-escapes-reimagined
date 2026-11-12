import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Image } from "@/components/media/image";
import { Plane, Calendar, Users } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { Input } from "@/components/ui/input";
import { ServiceRequestForm } from "@/components/forms/service-request-form";

export const Route = createFileRoute("/flights")({
  head: () => ({
    meta: [
      { title: "Flight Booking | Velvana Escapes" },
      { name: "description", content: "Book flights to your next escape with help from the Velvana team." },
      { property: "og:title", content: "Flight Booking | Velvana Escapes" },
      { property: "og:description", content: "Book flights to your next escape with help from the Velvana team." },
    ],
  }),
  component: FlightsPage,
});


function FlightsPage() {
  const [tripType, setTripType] = useState("roundtrip");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [departure, setDeparture] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [cabin, setCabin] = useState("Economy");

  return (
    <main id="main-content">
      <Navbar />

      <section className="relative min-h-[60vh] overflow-hidden bg-velvana-charcoal text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/IMG-20260810-WA0000.jpg"
            alt="Flight Booking"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-velvana-charcoal/60" />
        <div className="relative z-10 mx-auto flex min-h-[60vh] max-w-7xl items-end px-6 pb-20 lg:px-8 lg:pb-24">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
              Flight Booking
            </p>
            <h1 className="text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Take off with
              <br />
              <span className="text-white/60">confidence.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
              Search and book flights to any destination worldwide. Best prices, flexible options, and seamless connections.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl rounded-2xl border border-velvana-charcoal/5 bg-white p-8 shadow-sm">
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => setTripType("roundtrip")}
                className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                  tripType === "roundtrip"
                    ? "bg-velvana-green text-white"
                    : "border border-velvana-charcoal/10 text-velvana-charcoal/70"
                }`}
              >
                Round Trip
              </button>
              <button
                type="button"
                onClick={() => setTripType("oneway")}
                className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                  tripType === "oneway"
                    ? "bg-velvana-green text-white"
                    : "border border-velvana-charcoal/10 text-velvana-charcoal/70"
                }`}
              >
                One Way
              </button>
            </div>

            <div className="mt-8 grid gap-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                    From
                  </label>
                  <div className="relative mt-2">
                    <Plane size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-velvana-muted" />
                    <Input
                      placeholder="Departure city or airport"
                      value={from}
                      onChange={(e) => setFrom(e.target.value)}
                      maxLength={120}
                      className="h-12 pl-11"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                    To
                  </label>
                  <div className="relative mt-2">
                    <Plane size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-velvana-muted rotate-45" />
                    <Input
                      placeholder="Destination city or airport"
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                      maxLength={120}
                      className="h-12 pl-11"
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                    Departure
                  </label>
                  <div className="relative mt-2">
                    <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-velvana-muted" />
                    <Input
                      type="date"
                      value={departure}
                      onChange={(e) => setDeparture(e.target.value)}
                      className="h-12 pl-11"
                    />
                  </div>
                </div>
                {tripType === "roundtrip" && (
                  <div>
                    <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                      Return
                    </label>
                    <div className="relative mt-2">
                      <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-velvana-muted" />
                      <Input
                        type="date"
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className="h-12 pl-11"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                    Passengers
                  </label>
                  <div className="relative mt-2">
                    <Users size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-velvana-muted" />
                    <select value={passengers} onChange={(e) => setPassengers(e.target.value)} className="h-12 w-full rounded-lg border border-velvana-charcoal/10 bg-transparent px-4 pl-11 text-sm outline-none focus:border-velvana-green focus:ring-2 focus:ring-velvana-green/20">
                      <option value="1">1 Passenger</option>
                      <option value="2">2 Passengers</option>
                      <option value="3">3 Passengers</option>
                      <option value="4">4 Passengers</option>
                      <option value="5+">5+ Passengers</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                    Class
                  </label>
                  <div className="relative mt-2">
                    <select value={cabin} onChange={(e) => setCabin(e.target.value)} className="h-12 w-full rounded-lg border border-velvana-charcoal/10 bg-transparent px-4 text-sm outline-none focus:border-velvana-green focus:ring-2 focus:ring-velvana-green/20">
                      <option value="Economy">Economy</option>
                      <option value="Premium Economy">Premium Economy</option>
                      <option value="Business">Business</option>
                      <option value="First Class">First Class</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="border-t border-velvana-charcoal/5 pt-6">
                <p className="mb-6 text-sm text-velvana-muted">
                  Tell us where to reach you and our team will send you the best flight options.
                </p>
                <ServiceRequestForm
                  service="flights"
                  submitLabel="Request flight options"
                  validate={() => (!from.trim() || !to.trim() || !departure ? "Please add where you're flying from, to, and your departure date." : null)}
                  fields={[
                    ["Trip type", tripType === "roundtrip" ? "Round trip" : "One way"],
                    ["From", from],
                    ["To", to],
                    ["Departure", departure],
                    ...(tripType === "roundtrip" ? ([["Return", returnDate]] as [string, string][]) : []),
                    ["Passengers", passengers],
                    ["Class", cabin],
                  ]}
                />
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6 text-center">
              <p className="text-3xl font-medium text-velvana-green">500+</p>
              <p className="mt-2 text-sm text-velvana-muted">Airlines partnered</p>
            </div>
            <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6 text-center">
              <p className="text-3xl font-medium text-velvana-green">24/7</p>
              <p className="mt-2 text-sm text-velvana-muted">Booking support</p>
            </div>
            <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6 text-center">
              <p className="text-3xl font-medium text-velvana-green">Best Price</p>
              <p className="mt-2 text-sm text-velvana-muted">Guaranteed or we match it</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
