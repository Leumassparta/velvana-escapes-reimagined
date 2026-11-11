import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { ArrowRight, ArrowLeft, ArrowUpRight, Star } from "lucide-react";
import { PriceDisplay } from "@/components/ui/price-display";
import { CurrencyCode } from "@/lib/currency";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getDestination } from "@/lib/catalog.functions";


const destinationQuery = (slug: string) =>
  queryOptions({ queryKey: ["destination", slug], queryFn: () => getDestination({ data: { slug } }) });

export const Route = createFileRoute("/destination/$slug")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(destinationQuery(params.slug)),
  head: ({ loaderData }) => {
    const item = loaderData;
    const fallbackTitle = "Destination | Velvana Escapes";
    const fallbackDesc = "Escapes, experiences, practical info and reviews for this destination.";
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
  component: DestinationPage,
});



function DestinationPage() {
  const { slug } = Route.useParams();
  const { data: destination } = useSuspenseQuery(destinationQuery(slug));

  if (!destination) {
    return (
      <main id="main-content">
        <Navbar />
        <section className="flex min-h-screen items-center justify-center bg-velvana-ivory">
          <div className="text-center p-8">
            <h1 className="text-4xl font-medium">Destination not found</h1>
            <Link href="/destinations" className="mt-4 inline-flex items-center gap-2 text-velvana-green">
              Browse destinations <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main id="main-content">
      <Navbar />

      <section className="relative min-h-[60vh] overflow-hidden bg-velvana-charcoal text-white">
        <div className="absolute inset-0">
          <Image
            src={destination.image}
            alt={destination.name}
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-velvana-charcoal/60" />
        <div className="relative z-10 mx-auto flex min-h-[60vh] max-w-7xl items-end px-6 pb-20 lg:px-8 lg:pb-24">
          <div className="max-w-3xl">
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white mb-6"
            >
              <ArrowLeft size={16} /> Back to destinations
            </Link>
            <nav className="mb-5 flex flex-wrap gap-2 text-xs text-white/60">
              <Link href={`/continent/${destination.continent.slug}`} className="hover:text-white">
                {destination.continent.name}
              </Link>
              <span>/</span>
              <span className="text-white">{destination.name}</span>
            </nav>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
              {destination.country} · {destination.region}
            </p>
            <h1 className="text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              {destination.name}
            </h1>
          </div>
        </div>
      </section>

      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <p className="text-base leading-relaxed text-velvana-muted">
                {destination.description}
              </p>

              {destination.highlights.length > 0 && (
                <div className="mt-12">
                  <h3 className="text-xl font-medium">Highlights</h3>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {destination.highlights.map((highlight) => (
                      <div key={highlight} className="flex items-center gap-3 text-sm text-velvana-muted">
                        <Star className="h-5 w-5 shrink-0 fill-velvana-gold text-velvana-gold" />
                        {highlight}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {destination.practicalInfo && (
                <div className="mt-12">
                  <h3 className="text-xl font-medium">Practical Information</h3>
                  <div className="mt-6 grid gap-4 md:grid-cols-2">
{(() => {
                  const info = destination.practicalInfo as { visa?: string; bestTime?: string; currency?: string; health?: string } | null;
                  if (!info) return null;
                  return (
                    <>
                      {info.visa && (
                        <div className="flex items-start gap-3 p-4 rounded-xl bg-velvana-green/5">
                          <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-full bg-velvana-green/10 text-velvana-green">
                            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <rect width="20" height="14" x="2" y="5" rx="2" />
                              <line x1="12" x2="12.01" y1="11" y2="11" />
                            </svg>
                          </div>
                          <div>
                            <p className="font-medium">Visa</p>
                            <p className="text-sm text-velvana-muted">{info.visa}</p>
                          </div>
                        </div>
                      )}
                      {info.bestTime && (
                        <div className="flex items-start gap-3 p-4 rounded-xl bg-velvana-green/5">
                          <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-full bg-velvana-green/10 text-velvana-green">
                            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                              <line x1="16" x2="16.01" y1="2" y2="2" />
                              <line x1="8" x2="8.01" y1="2" y2="2" />
                            </svg>
                          </div>
                          <div>
                            <p className="font-medium">Best Time to Visit</p>
                            <p className="text-sm text-velvana-muted">{info.bestTime}</p>
                          </div>
                        </div>
                      )}
                      {info.currency && (
                        <div className="flex items-start gap-3 p-4 rounded-xl bg-velvana-green/5">
                          <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-full bg-velvana-green/10 text-velvana-green">
                            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <line x1="12" x2="12" y1="2" y2="22" />
                              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                            </svg>
                          </div>
                          <div>
                            <p className="font-medium">Currency</p>
                            <p className="text-sm text-velvana-muted">{info.currency}</p>
                          </div>
                        </div>
                      )}
                      {info.health && (
                        <div className="flex items-start gap-3 p-4 rounded-xl bg-velvana-green/5">
                          <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-full bg-velvana-green/10 text-velvana-green">
                            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                              <polyline points="22 4 12 14.01 9 11.01" />
                            </svg>
                          </div>
                          <div>
                            <p className="font-medium">Health</p>
                            <p className="text-sm text-velvana-muted">{info.health}</p>
                          </div>
                        </div>
                      )}
                    </>
                  );
                })()}
                  </div>
                </div>
              )}
            </div>

            {destination.escapes.length > 0 && (
              <div className="mt-16">
                <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end mb-8">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
                      Escapes
                    </p>
                    <h2 className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">
                      Velvana Escapes in {destination.name}
                    </h2>
                  </div>
                  <Link
                    href={`/escapes?destination=${destination.slug}`}
                    className="group inline-flex items-center gap-3 border-b border-velvana-charcoal/30 pb-2 text-sm transition-colors hover:border-velvana-charcoal"
                  >
                    View all escapes
                    <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </Link>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {destination.escapes.map((escape) => (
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
                        {escape.shortDescription && (
                          <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/70">
                            {escape.shortDescription}
                          </p>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {destination.experiences.length > 0 && (
              <div className="mt-16">
                <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end mb-8">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
                      Experiences
                    </p>
                    <h2 className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">
                      Things to do in {destination.name}
                    </h2>
                  </div>
                  <Link
                    href={`/experiences?destination=${destination.slug}`}
                    className="group inline-flex items-center gap-3 border-b border-velvana-charcoal/30 pb-2 text-sm transition-colors hover:border-velvana-charcoal"
                  >
                    View all experiences
                    <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </Link>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                  {destination.experiences.map((experience) => (
                    <Link
                      key={experience.id}
                      href={`/experience/${experience.slug}`}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-velvana-charcoal/5 bg-white transition-all duration-300 hover:shadow-xl"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={experience.image}
                          alt={experience.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute left-4 top-4">
                          <span className="rounded-full bg-velvana-green/90 px-3 py-1 text-xs font-medium text-white">
                            {experience.category}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <p className="text-xs text-velvana-muted">{experience.duration || "Flexible duration"}</p>
                        <h3 className="mt-2 text-lg font-medium tracking-tight group-hover:text-velvana-green">
                          {experience.name}
                        </h3>
                        {experience.shortDescription && (
                          <p className="mt-2 flex-1 text-sm leading-relaxed text-velvana-muted">
                            {experience.shortDescription}
                          </p>
                        )}
                        <div className="mt-4 flex items-center justify-between">
                          {experience.priceFrom && (
                            <span className="text-sm font-medium text-velvana-green">
                              From <PriceDisplay amount={experience.priceFrom} currency={experience.priceCurrency as CurrencyCode} />
                            </span>
                          )}
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-velvana-green/5 text-velvana-green transition-all group-hover:bg-velvana-green group-hover:text-white">
                            <ArrowRight size={14} />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {destination.reviews.length > 0 && (
              <div className="mt-16">
                <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end mb-8">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
                      Traveller Reviews
                    </p>
                    <h2 className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">
                      What our Escapers say
                    </h2>
                  </div>
                  <Link
                    href={`/reviews?destination=${destination.slug}`}
                    className="group inline-flex items-center gap-3 border-b border-velvana-charcoal/30 pb-2 text-sm transition-colors hover:border-velvana-charcoal"
                  >
                    Read all reviews
                    <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </Link>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                  {destination.reviews.map((review) => (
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

            {destination.blogPosts.length > 0 && (
              <div className="mt-16">
                <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end mb-8">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
                      Stories
                    </p>
                    <h2 className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">
                      Stories from {destination.name}
                    </h2>
                  </div>
                  <Link
                    href={`/blog?destination=${destination.slug}`}
                    className="group inline-flex items-center gap-3 border-b border-velvana-charcoal/30 pb-2 text-sm transition-colors hover:border-velvana-charcoal"
                  >
                    Read all stories
                    <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </Link>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                  {destination.blogPosts.map((post) => (
                    <Link
                      key={post.id}
                      href={`/blog/${post.slug}`}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-velvana-charcoal/5 bg-white transition-all duration-300 hover:shadow-xl"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src={post.image || destination.image}
                          alt={post.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-velvana-muted">
                          <span className="text-velvana-gold">{post.category}</span>
                          <span>·</span>
                          <span>{new Date(post.date).toLocaleDateString()}</span>
                        </div>
                        <h3 className="mt-3 text-xl font-medium tracking-tight group-hover:text-velvana-green">
                          {post.title}
                        </h3>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-velvana-muted">
                          {post.excerpt}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-velvana-green transition-colors group-hover:text-velvana-green-dark">
                          Read article
                          <ArrowRight size={14} />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

          </div>

          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
                <h3 className="text-lg font-medium mb-4">Quick Facts</h3>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="text-velvana-muted">Country</dt>
                    <dd className="font-medium">{destination.country}</dd>
                  </div>
                  <div>
                    <dt className="text-velvana-muted">Region</dt>
                    <dd className="font-medium">{destination.region}</dd>
                  </div>
                  <div>
                    <dt className="text-velvana-muted">Continent</dt>
                    <dd className="font-medium">{destination.continent.name}</dd>
                  </div>
                  {destination.latitude && destination.longitude && (
                    <div>
                      <dt className="text-velvana-muted">Coordinates</dt>
                      <dd className="font-medium font-mono text-xs">
                        {destination.latitude.toFixed(4)}°, {destination.longitude.toFixed(4)}°
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-6">
                <h3 className="text-lg font-medium mb-4">Escape to {destination.name}</h3>
                <p className="text-sm text-velvana-muted mb-4">
                  Browse our curated escapes and experiences in this destination.
                </p>
                <Link
                  href={`/escapes?destination=${destination.slug}`}
                  className="inline-flex items-center gap-2 w-full rounded-full bg-velvana-green px-6 py-3 text-sm font-medium text-white transition-all hover:bg-velvana-green-dark"
                >
                  Browse Escapes
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}