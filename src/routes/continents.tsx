import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { listContinents } from "@/lib/catalog.functions";


const continentsQuery = () => queryOptions({ queryKey: ["continents"], queryFn: () => listContinents() });

export const Route = createFileRoute("/continents")({
  loader: ({ context }) => context.queryClient.ensureQueryData(continentsQuery()),
  head: () => ({
    meta: [
      { title: "Continents | Velvana Escapes" },
      { name: "description", content: "Explore Velvana continents, each with unique landscapes, cultures and experiences." },
      { property: "og:title", content: "Continents | Velvana Escapes" },
      { property: "og:description", content: "Explore Velvana continents, each with unique landscapes, cultures and experiences." },
    ],
  }),
  component: ContinentsPage,
});



function ContinentsPage() {
  const { data: continents } = useSuspenseQuery(continentsQuery());

  return (
    <main id="main-content">
      <Navbar />

      <section className="relative min-h-[60vh] overflow-hidden bg-velvana-charcoal text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/IMG-20260810-WA0000.jpg"
            alt="Continents"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-velvana-charcoal/60" />
        <div className="relative z-10 mx-auto flex min-h-[60vh] max-w-7xl items-end px-6 pb-20 lg:px-8 lg:pb-24">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
              Our World
            </p>
            <h1 className="text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Where will you
              <br />
              <span className="text-white/60">venture next?</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
              Explore our curated continents, each offering unique landscapes, cultures, and extraordinary experiences.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {continents.map((continent) => (
              <Link
                key={continent.id}
                href={`/continent/${continent.slug}`}
                className="group relative block overflow-hidden rounded-2xl bg-white transition-all duration-300 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={continent.image || "/images/IMG-20260810-WA0000.jpg"}
                    alt={continent.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-velvana-charcoal/70 via-velvana-charcoal/20 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                  <p className="text-[10px] uppercase tracking-[0.35em] text-velvana-gold">
                    {continent._count.destinations} destinations · {continent._count.escapes} escapes
                  </p>
                  <h3 className="mt-1 text-2xl font-medium tracking-tight group-hover:text-velvana-gold">
                    {continent.name}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm text-white/70">
                    Explore
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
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