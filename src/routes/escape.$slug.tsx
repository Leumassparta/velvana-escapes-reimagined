import { createFileRoute } from "@tanstack/react-router";
import React from "react";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { ArrowRight, ArrowLeft, Calendar, MapPin, Users, Shield, Star, MapPin as MapPinIcon, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getEscape } from "@/lib/catalog.functions";
import { VelvanaButton } from "@/components/ui/velvana-button";
import { PriceDisplay } from "@/components/ui/price-display";
import { CurrencyCode } from "@/lib/currency";


const escapeQuery = (slug: string) =>
  queryOptions({ queryKey: ["escape", slug], queryFn: () => getEscape({ data: { slug } }) });

export const Route = createFileRoute("/escape/$slug")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(escapeQuery(params.slug)),
  head: ({ loaderData }) => {
    const item = loaderData;
    const fallbackTitle = "Escape | Velvana Escapes";
    const fallbackDesc = "Day-by-day itinerary, inclusions and pricing for this Velvana escape.";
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
  component: EscapePage,
});



function EscapePage() {
  const { slug } = Route.useParams();
  const { data: escape } = useSuspenseQuery(escapeQuery(slug));

  if (!escape) {
    return (
      <main id="main-content">
        <Navbar />
        <section className="flex min-h-screen items-center justify-center bg-velvana-ivory">
          <div className="text-center p-8">
            <h1 className="text-4xl font-medium">Escape not found</h1>
            <Link href="/escapes" className="mt-4 inline-flex items-center gap-2 text-velvana-green">
              Browse escapes <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main id="main-content">
      <Navbar />

      <section className="relative min-h-[70vh] overflow-hidden bg-velvana-charcoal text-white">
        <div className="absolute inset-0">
          <Image
            src={escape.image}
            alt={escape.name}
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-velvana-charcoal/80 via-velvana-charcoal/40 to-transparent" />
        <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-7xl items-end px-6 pb-24 lg:px-8 lg:pb-32">
          <div className="max-w-3xl">
            <Link
              href="/escapes"
              className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white mb-6"
            >
              <ArrowLeft size={16} /> Back to Escapes
            </Link>
            <nav className="mb-5 flex flex-wrap gap-2 text-xs text-white/60">
              <Link href="/escapes" className="hover:text-white">Escapes</Link>
              <span>/</span>
              {escape.continent && (
                <React.Fragment>
                  <Link href={`/destinations?continent=${escape.continent.slug}`} className="hover:text-white">
                    {escape.continent.name}
                  </Link>
                  <span>/</span>
                </React.Fragment>
              )}
              {escape.destination && (
                <React.Fragment>
                  <Link href={`/destinations/${escape.destination.slug}`} className="hover:text-white">
                    {escape.destination.name}
                  </Link>
                  <span>/</span>
                </React.Fragment>
              )}
              <span className="text-white">{escape.name}</span>
            </nav>
            {escape.tagline && (
              <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
                {escape.tagline}
              </p>
            )}
            <h1 className="text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              {escape.name}
            </h1>
            {escape.shortDescription && (
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
                {escape.shortDescription}
              </p>
            )}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              {escape.duration && (
                <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
                  <Calendar size={14} />
                  <span>{escape.duration}</span>
                </div>
              )}
              <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
                <Users size={14} />
                <span>{escape.groupSize || "Private / Small group"}</span>
              </div>
              {escape.accommodationStandard && (
                <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
                  <Star size={14} />
                  <span>{escape.accommodationStandard}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <p className="text-base leading-relaxed text-velvana-muted">
                {escape.description}
              </p>

              <div className="mt-16">
                <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
                  Your Journey, Day by Day
                </h2>
                <p className="mt-4 text-base text-velvana-muted">
                  Each day is thoughtfully crafted to immerse you in the essence of your destination.
                </p>

                <div className="mt-12 space-y-8">
                  {escape.days.map((day) => (
                    <article
                      key={day.id}
                      className="group relative flex gap-8 rounded-2xl border border-velvana-charcoal/5 bg-white p-6 transition-all duration-300 hover:shadow-xl"
                    >
                      <div className="flex-shrink-0 flex flex-col items-center justify-center w-16 h-16 rounded-full bg-velvana-green/10 text-velvana-green font-medium text-3xl">
                        {day.dayNumber}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                          <h3 className="text-2xl font-medium tracking-tight">
                            Day {day.dayNumber}: {day.title}
                          </h3>
                        </div>
                        <p className="text-base leading-relaxed text-velvana-muted mb-4">
                          {day.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-velvana-muted">
                          {day.location && (
                            <span className="flex items-center gap-1.5">
                              <MapPinIcon size={14} />
                              {day.location}
                            </span>
                          )}
                          {day.meals && (
                            <span className="flex items-center gap-1.5">
                              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                                <path d="M12 8v8l4-4" />
                              </svg>
                              {day.meals}
                            </span>
                          )}
                          {day.accommodation && (
                            <span className="flex items-center gap-1.5">
                              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                <polyline points="9 22 9 12 15 12 15 22" />
                              </svg>
                              {day.accommodation}
                            </span>
                          )}
                        </div>
                        {day.experience && (
                          <div className="mt-4 p-4 rounded-xl bg-velvana-green/5 border border-velvana-green/20">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 shrink-0 flex items-center justify-center rounded-full bg-velvana-green/10 text-velvana-green">
                                <MapPinIcon size={18} />
                              </div>
                              <div>
                                <p className="text-sm font-medium text-velvana-green">Included Experience</p>
                                <p className="text-sm font-medium">{day.experience.name}</p>
                                <p className="text-xs text-velvana-muted">{day.experience.category} · {day.experience.duration}</p>
                              </div>
                              <Link
                                href={`/experience/${day.experience.slug}`}
                                className="ml-auto inline-flex items-center gap-1 text-sm text-velvana-green hover:text-velvana-green-dark"
                              >
                                View details <ArrowRight size={14} />
                              </Link>
                            </div>
                          </div>
                        )}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>

              {escape.inclusions.length > 0 || escape.exclusions.length > 0 && (
                <div className="mt-16 grid gap-8 md:grid-cols-2">
                  {escape.inclusions.length > 0 && (
                    <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-8">
                      <h3 className="flex items-center gap-3 text-xl font-medium">
                        <Shield className="h-7 w-7 text-velvana-green" />
                        What&apos;s Included
                      </h3>
                      <ul className="mt-6 space-y-4">
                        {escape.inclusions.map((item) => (
                          <li key={item} className="flex items-start gap-4 text-base text-velvana-muted">
                            <div className="h-6 w-6 shrink-0 flex items-center justify-center rounded-full bg-velvana-green/10 text-velvana-green">
                              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            </div>
                            <p>{item}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {escape.exclusions.length > 0 && (
                    <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-8">
                      <h3 className="flex items-center gap-3 text-xl font-medium">
                        <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#c9a45c" strokeWidth="2" className="shrink-0">
                          <circle cx="12" cy="12" r="10" />
                          <line x1="15" x2="9" y1="9" y2="15" />
                          <line x1="9" x2="15" y1="9" y2="15" />
                        </svg>
                        What&apos;s Not Included
                      </h3>
                      <ul className="mt-6 space-y-4">
                        {escape.exclusions.map((item) => (
                          <li key={item} className="flex items-start gap-4 text-base text-velvana-muted">
                            <div className="h-6 w-6 shrink-0 flex items-center justify-center rounded-full bg-velvana-charcoal/10 text-velvana-charcoal">
                              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="15" x2="9" y1="9" y2="15" />
                                <line x1="9" x2="15" y1="9" y2="15" />
                              </svg>
                            </div>
                            <p>{item}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {escape.highlights.length > 0 && (
                <div className="mt-16">
                  <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Highlights</h2>
                  <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {escape.highlights.map((highlight) => (
                      <div key={highlight} className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 shrink-0 flex items-center justify-center rounded-full bg-velvana-gold/10 text-velvana-gold">
                            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-3-6.14L10.49 6.01 12 1.5l1.51 4.51L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-3-6.14L10.49 6.01 12 1.5z" />
                            </svg>
                          </div>
                          <h3 className="text-lg font-medium">{highlight}</h3>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {escape.reviews.length > 0 && (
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
                      href={`/reviews?escape=${escape.slug}`}
                      className="group inline-flex items-center gap-3 border-b border-velvana-charcoal/30 pb-2 text-sm transition-colors hover:border-velvana-charcoal"
                    >
                      Read all reviews
                      <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </Link>
                  </div>

                  <div className="grid gap-8 md:grid-cols-3">
                    {escape.reviews.map((review) => (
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
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">From</p>
                    <p className="text-3xl font-medium text-velvana-green"><PriceDisplay amount={escape.priceFrom} currency={escape.priceCurrency as CurrencyCode} /></p>
                    <p className="text-sm text-velvana-muted">{escape.priceBasis}</p>
                  </div>
                </div>
                <VelvanaButton
                  onClick={() => window.location.href = `/booking?escape=${escape.slug}`}
                  className="w-full"
                  icon
                >
                  Book This Escape
                  <ArrowRight size={16} />
                </VelvanaButton>
                <p className="mt-4 text-center text-xs text-velvana-muted">
                  Secure booking · 24/7 support · Price guarantee
                </p>
              </div>

              <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
                <h3 className="text-lg font-medium mb-4">At a Glance</h3>
                <dl className="space-y-4 text-sm">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-full bg-velvana-green/10 text-velvana-green">
                      <Calendar size={16} />
                    </div>
                    <div>
                      <dt className="text-velvana-muted">Duration</dt>
                      <dd className="font-medium">{escape.duration}</dd>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-full bg-velvana-green/10 text-velvana-green">
                      <Users size={16} />
                    </div>
                    <div>
                      <dt className="text-velvana-muted">Group Size</dt>
                      <dd className="font-medium">{escape.groupSize || "Private / Small group"}</dd>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-full bg-velvana-green/10 text-velvana-green">
                      <Star size={16} />
                    </div>
                    <div>
                      <dt className="text-velvana-muted">Accommodation</dt>
                      <dd className="font-medium">{escape.accommodationStandard}</dd>
                    </div>
                  </div>
                  {escape.bestTime && (
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-full bg-velvana-green/10 text-velvana-green">
                        <Calendar size={16} />
                      </div>
                      <div>
                        <dt className="text-velvana-muted">Best Time</dt>
                        <dd className="font-medium">{escape.bestTime}</dd>
                      </div>
                    </div>
                  )}
                  {escape.difficulty && (
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-full bg-velvana-green/10 text-velvana-green">
                        <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 2L2 7l10 5 10-5-10-5z" />
                          <path d="M2 17l10 5 10-5" />
                          <path d="M2 12l10 5 10-5" />
                        </svg>
                      </div>
                      <div>
                        <dt className="text-velvana-muted">Difficulty</dt>
                        <dd className="font-medium">{escape.difficulty}</dd>
                      </div>
                    </div>
                  )}
                </dl>
              </div>

              <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
                <h3 className="text-lg font-medium mb-4">What&apos;s Included</h3>
                <ul className="space-y-3">
                  {escape.inclusions.slice(0, 5).map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-velvana-muted">
                      <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#123c2f" strokeWidth="2" className="shrink-0 mt-0.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {item}
                    </li>
                  ))}
                  {escape.inclusions.length > 5 && (
                    <li className="text-sm text-velvana-green">
                      +{escape.inclusions.length - 5} more inclusions
                    </li>
                  )}
                </ul>
                <Link
                  href="/booking"
                  className="mt-4 inline-flex items-center gap-2 w-full rounded-full border border-velvana-charcoal/20 px-6 py-3 text-sm transition-colors hover:border-velvana-charcoal"
                >
                  View full details
                  <ArrowRight size={14} />
                </Link>
              </div>

              <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
                <h3 className="text-lg font-medium mb-4">Secure Your Spot</h3>
                <p className="text-sm text-velvana-muted mb-4">
                  Flexible payment options available. 25% deposit to secure your dates.
                </p>
                <VelvanaButton
                  onClick={() => window.location.href = `/booking?escape=${escape.slug}`}
                  className="w-full"
                  icon
                >
                  Check Availability
                  <ArrowRight size={16} />
                </VelvanaButton>
                <p className="mt-4 text-center text-xs text-velvana-muted">
                  24/7 support · Price guarantee · Secure payment
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}