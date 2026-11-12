import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { ArrowRight, ArrowLeft, ArrowUpRight, MapPin, Calendar, Users, Clock, Shield } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { PriceDisplay } from "@/components/ui/price-display";
import { CurrencyCode } from "@/lib/currency";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getExperience } from "@/lib/catalog.functions";


const experienceQuery = (slug: string) =>
  queryOptions({ queryKey: ["experience", slug], queryFn: () => getExperience({ data: { slug } }) });

export const Route = createFileRoute("/experience/$slug")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(experienceQuery(params.slug)),
  head: ({ loaderData }) => {
    const item = loaderData;
    const fallbackTitle = "Experience | Velvana Escapes";
    const fallbackDesc = "Highlights, inclusions and pricing for this Velvana experience.";
    const title = item ? `${item.name} | Velvana Escapes` : fallbackTitle;
    const description = item?.shortDescription || fallbackDesc;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: ExperiencePage,
});



function ExperiencePage() {
  const { slug } = Route.useParams();
  const { data: experience } = useSuspenseQuery(experienceQuery(slug));

  if (!experience) {
    return (
      <main id="main-content">
        <Navbar />
        <section className="flex min-h-screen items-center justify-center bg-velvana-ivory">
          <div className="text-center p-8">
            <h1 className="text-4xl font-medium">Experience not found</h1>
            <Link href="/experiences" className="mt-4 inline-flex items-center gap-2 text-velvana-green">
              Browse experiences <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const relatedEscapes = experience.escapeDays.map((ed) => ed.escape).filter(Boolean);
  const uniqueEscapes = Array.from(new Map(relatedEscapes.map((e) => [e.id, e])).values()).slice(0, 3);

  return (
    <main id="main-content">
      <Navbar />

      <section className="relative min-h-[60vh] overflow-hidden bg-velvana-charcoal text-white">
        <div className="absolute inset-0">
          <Image
            src={experience.image}
            alt={experience.name}
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-velvana-charcoal/60" />
        <div className="relative z-10 mx-auto flex min-h-[60vh] max-w-7xl items-end px-6 pb-20 lg:px-8 lg:pb-24">
          <div className="max-w-3xl">
            <Link
              href="/experiences"
              className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white mb-6"
            >
              <ArrowLeft size={16} /> Back to experiences
            </Link>
            <nav className="mb-5 flex flex-wrap gap-2 text-xs text-white/60">
              <Link href="/experiences" className="hover:text-white">Experiences</Link>
              <span>/</span>
              {experience.destination && (
                <>
                  <Link href={`/destinations/${experience.destination.slug}`} className="hover:text-white">
                    {experience.destination.name}
                  </Link>
                  <span>/</span>
                </>
              )}
              <span className="text-white">{experience.name}</span>
            </nav>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
              {experience.category}
            </p>
            <h1 className="text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              {experience.name}
            </h1>
            {experience.shortDescription && (
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
                {experience.shortDescription}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <p className="text-base leading-relaxed text-velvana-muted">
                {experience.description}
              </p>

              {experience.highlights.length > 0 && (
                <div className="mt-12">
                  <h3 className="text-xl font-medium">Highlights</h3>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {experience.highlights.map((highlight) => (
                      <div key={highlight} className="flex items-center gap-3 text-sm text-velvana-muted">
                        <svg width={20} height={20} viewBox="0 0 24 24" fill="#c9a45c" className="shrink-0">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-3-6.14L10.49 6.01 12 1.5l1.51 4.51L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-3-6.14L10.49 6.01 12 1.5z" />
                        </svg>
                        {highlight}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {experience.inclusions.length > 0 || experience.exclusions.length > 0 && (
                <div className="mt-12 grid gap-8 md:grid-cols-2">
                  {experience.inclusions.length > 0 && (
                    <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
                      <h3 className="flex items-center gap-2 text-lg font-medium">
                        <Shield className="h-6 w-6 text-velvana-green" />
                        What&apos;s Included
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {experience.inclusions.map((item) => (
                          <li key={item} className="flex items-center gap-3 text-sm text-velvana-muted">
                            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#123c2f" strokeWidth="2" className="shrink-0">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {experience.exclusions.length > 0 && (
                    <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
                      <h3 className="flex items-center gap-2 text-lg font-medium">
                        <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#c9a45c" strokeWidth="2" className="shrink-0">
                          <circle cx="12" cy="12" r="10" />
                          <line x1="15" x2="9" y1="9" y2="15" />
                          <line x1="9" x2="15" y1="9" y2="15" />
                        </svg>
                        What&apos;s Not Included
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {experience.exclusions.map((item) => (
                          <li key={item} className="flex items-center gap-3 text-sm text-velvana-muted">
                            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#c9a45c" strokeWidth="2" className="shrink-0">
                              <circle cx="12" cy="12" r="10" />
                              <line x1="15" x2="9" y1="9" y2="15" />
                              <line x1="9" x2="15" y1="9" y2="15" />
                            </svg>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {experience.escapeDays.length > 0 && uniqueEscapes.length > 0 && (
                <div className="mt-16">
                  <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end mb-8">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
                        Part of Velvana Escapes
                      </p>
                      <h2 className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">
                        Part of these curated journeys
                      </h2>
                    </div>
                  </div>

                  <div className="grid gap-8 md:grid-cols-3">
                    {uniqueEscapes.map((escape) => (
                      <Link
                        key={escape.id}
                        href={`/escape/${escape.slug}`}
                        className="group relative block overflow-hidden rounded-2xl"
                      >
                        <div className="relative aspect-[4/5]">
                          <Image
                            src={escape.image}
                            alt={escape.name}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-velvana-charcoal/80 via-velvana-charcoal/20 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                          <p className="text-[10px] uppercase tracking-[0.35em] text-velvana-gold">
                            {escape.duration} · <PriceDisplay amount={escape.priceFrom} currency={escape.priceCurrency as CurrencyCode} />
                          </p>
                          <h3 className="mt-1 text-2xl font-medium tracking-tight group-hover:text-velvana-gold">
                            {escape.name}
                          </h3>
                          {escape.tagline && (
                            <p className="mt-1 text-sm text-velvana-gold">{escape.tagline}</p>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {experience.reviews.length > 0 && (
                <div className="mt-16">
                  <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end mb-8">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
                        Reviews
                      </p>
                      <h2 className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">
                        What our Escapers say
                      </h2>
                    </div>
                    <Link
                      href={`/reviews?experience=${experience.slug}`}
                      className="group inline-flex items-center gap-3 border-b border-velvana-charcoal/30 pb-2 text-sm transition-colors hover:border-velvana-charcoal"
                    >
                      Read all reviews
                      <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </Link>
                  </div>

                  <div className="grid gap-8 md:grid-cols-3">
                    {experience.reviews.map((review) => (
                      <div key={review.id} className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <svg key={i} width={16} height={16} viewBox="0 0 24 24" fill="#c9a45c" className="shrink-0">
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-3-6.14L10.49 6.01 12 1.5l1.51 4.51L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-3-6.14L10.49 6.01 12 1.5z" />
                            </svg>
                          ))}
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-velvana-muted">
                          &ldquo;{review.content}&rdquo;
                        </p>
                        <div className="mt-6 flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-velvana-green/10 flex items-center justify-center">
                            {review.user.image ? (
                              <Image src={review.user.image || ""} alt={review.user.name || "User"} width={32} height={32} className="rounded-full" />
                            ) : (
                              <div className="h-10 w-10 rounded-full bg-velvana-green/10 flex items-center justify-center text-velvana-green text-sm font-medium">
                                {review.user.name?.charAt(0) || "A"}
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-sm">{review.user.name || "Anonymous"}</p>
                            <p className="text-xs text-velvana-muted">{new Date(review.createdAt).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            <aside className="lg:col-span-1">
              <div className="sticky top-24 space-y-8">
                <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
                  <h3 className="text-lg font-medium mb-4">At a Glance</h3>
                  <dl className="space-y-4 text-sm">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-full bg-velvana-green/10 text-velvana-green">
                        <MapPin size={16} />
                      </div>
                      <div>
                        <dt className="text-velvana-muted">Category</dt>
                        <dd className="font-medium">{experience.category}</dd>
                      </div>
                    </div>
                    {experience.duration && (
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-full bg-velvana-green/10 text-velvana-green">
                          <Clock size={16} />
                        </div>
                        <div>
                          <dt className="text-velvana-muted">Duration</dt>
                          <dd className="font-medium">{experience.duration}</dd>
                        </div>
                      </div>
                    )}
                    {experience.priceFrom && (
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-full bg-velvana-green/10 text-velvana-green">
                          <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="12" x2="12" y1="2" y2="22" />
                            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                          </svg>
                        </div>
                        <div>
                          <dt className="text-velvana-muted">From</dt>
                          <dd className="font-medium text-velvana-green">
                            <PriceDisplay amount={experience.priceFrom} currency={experience.priceCurrency as CurrencyCode} />
                          </dd>
                        </div>
                      </div>
                    )}
                    {experience.difficulty && (
                      <div>
                        <dt className="text-velvana-muted">Difficulty</dt>
                        <dd className="font-medium">{experience.difficulty}</dd>
                      </div>
                    )}
                    {experience.groupSize && (
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-full bg-velvana-green/10 text-velvana-green">
                          <Users size={16} />
                        </div>
                        <div>
                          <dt className="text-velvana-muted">Group Size</dt>
                          <dd className="font-medium">{experience.groupSize}</dd>
                        </div>
                      </div>
                    )}
                    {experience.bestTime && (
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-full bg-velvana-green/10 text-velvana-green">
                          <Calendar size={16} />
                        </div>
                        <div>
                          <dt className="text-velvana-muted">Best Time</dt>
                          <dd className="font-medium">{experience.bestTime}</dd>
                        </div>
                      </div>
                    )}
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-full bg-velvana-green/10 text-velvana-green">
                        <Shield size={16} />
                      </div>
                      <div>
                        <dt className="text-velvana-muted">Safety</dt>
                        <dd className="font-medium">Expert guides, emergency protocols</dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
                  <h3 className="text-lg font-medium mb-4">Book This Experience</h3>
                  <p className="text-sm text-velvana-muted mb-4">
                    Add this experience to a Velvana Escape or book as a standalone activity.
                  </p>
                  <Link
                    href={`/booking?experience=${experience.slug}`}
                    className="inline-flex items-center gap-2 w-full rounded-full bg-velvana-green px-6 py-3 text-sm font-medium text-white transition-all hover:bg-velvana-green-dark"
                  >
                    Enquire Now
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}