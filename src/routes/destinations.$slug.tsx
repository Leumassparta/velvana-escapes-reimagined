import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { DESTINATIONS } from "@/constants/destinations";

export const Route = createFileRoute("/destinations/$slug")({
  head: () => ({
    meta: [
      { title: "Destination | Velvana Escapes" },
      { name: "description", content: "Discover this Velvana destination: highlights, duration and how to book." },
      { property: "og:title", content: "Destination | Velvana Escapes" },
      { property: "og:description", content: "Discover this Velvana destination: highlights, duration and how to book." },
    ],
  }),
  component: DestinationDetail,
});


export async function generateStaticParams() {
  return DESTINATIONS.map((d) => ({
    slug: d.name.toLowerCase().replace(/\s+/g, "-"),
  }));
}


function DestinationDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const destination = DESTINATIONS.find(
    (d) => d.name.toLowerCase().replace(/\s+/g, "-") === slug
  );

  if (!destination) {
    return (
      <main id="main-content">
        <Navbar />
        <div className="flex min-h-[50vh] items-center justify-center bg-velvana-ivory px-6 text-center">
          <div>
            <h1 className="text-4xl font-medium tracking-tight text-velvana-charcoal">Destination not found</h1>
            <p className="mt-4 text-velvana-muted">We couldn&apos;t find that destination.</p>
            <Link href="/escapes" className="mt-6 inline-flex items-center gap-2 rounded-full bg-velvana-green px-6 py-3 text-sm font-medium text-white">
              <ArrowLeft size={16} /> Browse escapes
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  const related = DESTINATIONS.filter(
    (d) => d.name !== destination.name && d.category === destination.category
  ).slice(0, 3);

  return (
    <main id="main-content">
      <Navbar />

      <section className="relative min-h-[80vh] overflow-hidden bg-velvana-charcoal text-white">
        <div className="absolute inset-0">
          <Image
            src={destination.image}
            alt={destination.name}
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-velvana-charcoal/50" />
        <div className="relative z-10 mx-auto flex min-h-[80vh] max-w-7xl items-end px-6 pb-20 lg:px-8 lg:pb-24">
          <div className="max-w-3xl">
            <Link
              href="/escapes"
              className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
            >
              <ArrowLeft size={16} /> Back to destinations
            </Link>
            <p className="mt-6 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
              {destination.category}
            </p>
            <h1 className="mt-2 text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              {destination.name}
            </h1>
            <p className="mt-4 text-base text-white/80">
              {destination.region}, {destination.country}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
                About this destination
              </h2>
              <p className="mt-6 text-base leading-relaxed text-velvana-muted">
                {destination.description}
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-velvana-muted">Duration</p>
                  <p className="mt-1 text-sm font-medium">{destination.duration}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-velvana-muted">From</p>
                  <p className="mt-1 text-sm font-medium text-velvana-green">{destination.price}</p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-medium">Highlights</h3>
              <ul className="mt-4 space-y-3">
                {destination.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-3 text-sm">
                    <span className="h-2 w-2 rounded-full bg-velvana-gold" />
                    {highlight}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  href="/booking"
                  className="inline-flex items-center gap-3 rounded-full bg-velvana-green px-8 py-4 text-sm font-medium text-white transition-all hover:bg-velvana-green-dark hover:shadow-lg"
                >
                  Plan your escape
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
              More in {destination.category}
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {related.map((d) => (
                <Link
                  key={d.name}
                  href={`/destinations/${d.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-velvana-charcoal/5 bg-white transition-all duration-300 hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={d.image}
                      alt={d.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs text-velvana-muted">{d.region}, {d.country}</p>
                    <h3 className="mt-1 text-lg font-medium group-hover:text-velvana-green">{d.name}</h3>
                    <p className="mt-2 text-sm text-velvana-muted">{d.description}</p>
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