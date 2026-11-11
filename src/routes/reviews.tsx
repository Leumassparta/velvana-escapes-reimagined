import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { listReviews } from "@/lib/catalog.functions";
import { useState } from "react";
import { AppLink as Link } from "@/components/app-link";
import { ArrowUpRight, Star, Quote } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";

const PAGE_SIZE = 9;
const firstPageQuery = () =>
  queryOptions({ queryKey: ["reviews", "first"], queryFn: () => listReviews({ data: { limit: PAGE_SIZE, offset: 0 } }) });

export const Route = createFileRoute("/reviews")({
  loader: ({ context }) => context.queryClient.ensureQueryData(firstPageQuery()),
  head: () => ({
    meta: [
      { title: "Reviews | Velvana Escapes" },
      { name: "description", content: "Real stories from travellers who experienced the Velvana difference." },
      { property: "og:title", content: "Reviews | Velvana Escapes" },
      { property: "og:description", content: "Real stories from travellers who experienced the Velvana difference." },
    ],
  }),
  component: ReviewsPage,
});


interface Review {
  id: string;
  rating: number;
  title: string | null;
  content: string;
  createdAt: string;
  user: {
    name: string | null;
    image: string | null;
  };
  destination: {
    name: string;
    slug: string;
  } | null;
}

function ReviewsPage() {
  const { data: firstPage } = useSuspenseQuery(firstPageQuery());
  const fetchPage = useServerFn(listReviews);
  const [reviews, setReviews] = useState<Review[]>(firstPage.reviews as Review[]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(firstPage.reviews.length === PAGE_SIZE);

  const fetchReviews = async (pageNum: number) => {
    try {
      setError(null);
      const data = await fetchPage({ data: { limit: PAGE_SIZE, offset: (pageNum - 1) * PAGE_SIZE } });
      if (pageNum === 1) {
        setReviews(data.reviews as Review[]);
      } else {
        setReviews((prev) => [...prev, ...(data.reviews as Review[])]);
      }
      setHasMore(data.reviews.length === PAGE_SIZE);
    } catch {
      setError("Failed to load reviews");
    } finally {
      setLoading(false);
    }
  };


  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchReviews(nextPage);
  };

  return (
    <main id="main-content">
      <Navbar />

      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
              Testimonials
            </p>
            <h1 className="mt-5 text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl">
              What our travellers say.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-velvana-muted">
              Real stories from real travellers who experienced the Velvana difference.
            </p>
          </div>

          {loading && (
            <div className="mt-16 flex justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-velvana-green border-t-transparent" />
            </div>
          )}

          {error && (
            <div className="mt-16 text-center text-velvana-muted">
              <p>{error}</p>
              <button
                onClick={() => fetchReviews(1)}
                className="mt-4 text-velvana-green underline"
              >
                Try again
              </button>
            </div>
          )}

          {!loading && !error && (
            <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-velvana-charcoal/5 bg-white"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-velvana-charcoal/60 to-transparent"
                    />
                    <div className="absolute top-4 right-4 flex gap-1">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className="fill-velvana-gold text-velvana-gold"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mt-4 flex-1">
                      <Quote size={24} className="text-velvana-gold/40" />
                      <p className="mt-2 text-sm leading-relaxed text-velvana-muted">
                        {review.content}
                      </p>
                    </div>
                    <div className="mt-6 border-t border-velvana-charcoal/5 pt-4">
                      <p className="text-sm font-medium">
                        {review.user.name || "Anonymous"}
                      </p>
                      <p className="text-xs text-velvana-muted">
                        {review.destination?.name}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {hasMore && !loading && !error && (
            <div className="mt-12 text-center">
              <button
                onClick={loadMore}
                disabled={loading}
                className="inline-flex items-center gap-3 rounded-full bg-velvana-green px-8 py-4 text-sm font-medium text-white transition-all hover:bg-velvana-green-dark hover:shadow-lg"
              >
                Load more reviews
              </button>
            </div>
          )}

          <div className="mt-16 text-center">
            <Link
              href="/booking"
              className="inline-flex items-center gap-3 rounded-full bg-velvana-green px-8 py-4 text-sm font-medium text-white transition-all hover:bg-velvana-green-dark hover:shadow-lg"
            >
              Write your own story
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}