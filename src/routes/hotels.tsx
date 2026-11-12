import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { ArrowRight, Calendar, Users, Star } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { Input } from "@/components/ui/input";
import { ServiceRequestForm } from "@/components/forms/service-request-form";

export const Route = createFileRoute("/hotels")({
  head: () => ({
    meta: [
      { title: "Hotel Booking | Velvana Escapes" },
      { name: "description", content: "Find and book hand-picked hotels, lodges and camps with Velvana Escapes." },
      { property: "og:title", content: "Hotel Booking | Velvana Escapes" },
      { property: "og:description", content: "Find and book hand-picked hotels, lodges and camps with Velvana Escapes." },
    ],
  }),
  component: HotelsPage,
});


const hotels = [
  {
    name: "Serena Lodge",
    location: "Masai Mara, Kenya",
    rating: 5,
    price: "$450/night",
    image: "/images/IMG-20260810-WA0002.jpg",
  },
  {
    name: "Diani Beach Resort",
    location: "Diani Beach, Kenya",
    rating: 5,
    price: "$380/night",
    image: "/images/IMG-20260810-WA0001.jpg",
  },
  {
    name: "Highland Camp",
    location: "Mount Kenya",
    rating: 4,
    price: "$290/night",
    image: "/images/IMG-20260810-WA0009.jpg",
  },
  {
    name: "Lamu Heritage Hotel",
    location: "Lamu, Kenya",
    rating: 5,
    price: "$520/night",
    image: "/images/IMG-20260810-WA0010.jpg",
  },
];

function HotelsPage() {
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  return (
    <main id="main-content">
      <Navbar />

      <section className="relative min-h-[60vh] overflow-hidden bg-velvana-charcoal text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/IMG-20260810-WA0002.jpg"
            alt="Hotel Booking"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-velvana-charcoal/60" />
        <div className="relative z-10 mx-auto flex min-h-[60vh] max-w-7xl items-end px-6 pb-20 lg:px-8 lg:pb-24">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
              Hotel Booking
            </p>
            <h1 className="text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Stay somewhere
              <br />
              <span className="text-white/60">extraordinary.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
              Handpicked hotels, lodges, and resorts across Africa and beyond.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl rounded-2xl border border-velvana-charcoal/5 bg-white p-8 shadow-sm">
            <div className="grid gap-6 md:grid-cols-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                  Destination
                </label>
                <div className="relative mt-2">
                  <Input
                    placeholder="City or hotel name"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    maxLength={120}
                    className="h-12"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                  Check-in
                </label>
                <div className="relative mt-2">
                  <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-velvana-muted" />
                  <Input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="h-12 pl-11"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                  Check-out
                </label>
                <div className="relative mt-2">
                  <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-velvana-muted" />
                  <Input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="h-12 pl-11"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                  Guests
                </label>
                <div className="relative mt-2">
                  <Users size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-velvana-muted" />
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="h-12 w-full rounded-lg border border-velvana-charcoal/10 bg-transparent px-4 pl-11 text-sm outline-none focus:border-velvana-green focus:ring-2 focus:ring-velvana-green/20"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5+">5+ Guests</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="mt-6 border-t border-velvana-charcoal/5 pt-6">
              <p className="mb-6 text-sm text-velvana-muted">
                Share your contact details and we&apos;ll send you hand-picked stays with the best available rates.
              </p>
              <ServiceRequestForm
                service="hotels"
                submitLabel="Request hotel options"
                validate={() => (!destination.trim() || !checkIn || !checkOut ? "Please add a destination and your check-in and check-out dates." : null)}
                fields={[
                  ["Destination", destination],
                  ["Check-in", checkIn],
                  ["Check-out", checkOut],
                  ["Guests", guests],
                ]}
              />
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
              Featured Properties
            </h2>
            <p className="mt-4 text-base text-velvana-muted">
              Handpicked hotels and lodges for every traveller.
            </p>

            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {hotels.map((hotel) => (
                <div
                  key={hotel.name}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-velvana-charcoal/5 bg-white transition-all duration-300 hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={hotel.image}
                      alt={hotel.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-medium tracking-tight">{hotel.name}</h3>
                    <p className="mt-1 text-sm text-velvana-muted">{hotel.location}</p>
                    <div className="mt-2 flex items-center gap-1">
                      {Array.from({ length: hotel.rating }).map((_, i) => (
                        <Star key={i} size={14} className="fill-velvana-gold text-velvana-gold" />
                      ))}
                    </div>
                    <p className="mt-3 text-sm font-medium text-velvana-green">{hotel.price}</p>
                    <Link
                      href="/booking"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-velvana-green transition-colors hover:text-velvana-green-dark"
                    >
                      Book now
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
