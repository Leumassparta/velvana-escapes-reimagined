import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { createPublicSupabase } from "@/lib/supabase-public";

/*
 * Public catalog reads (continents, destinations, escapes, experiences, reviews, blog).
 * Columns are aliased to the camelCase names the original pages used.
 */

const REVIEW_FIELDS = "id, rating, title, content, createdAt:created_at, author_name, author_image";

type RawReview = {
  id: string;
  rating: number;
  title: string | null;
  content: string;
  createdAt: string;
  author_name: string | null;
  author_image: string | null;
};

function mapReview(r: RawReview) {
  return {
    id: r.id,
    rating: r.rating,
    title: r.title,
    content: r.content,
    createdAt: r.createdAt,
    user: { name: r.author_name, image: r.author_image },
  };
}

function fail(context: string, error: { message: string } | null): never {
  console.error(`${context}:`, error?.message);
  throw new Error(`Failed to load ${context}`);
}

const slugInput = z.object({ slug: z.string().min(1).max(200) });

// ---------- Continents ----------

export const listContinents = createServerFn({ method: "GET" }).handler(async () => {
  const sb = createPublicSupabase();
  const { data, error } = await sb
    .from("continents")
    .select("id, name, slug, description, image, destinations(count), escapes(count), sampleDestinations:destinations(image)")
    .order("sort_order", { ascending: true })
    .limit(3, { referencedTable: "sampleDestinations" });
  if (error) fail("continents", error);
  return (data ?? [])
    .map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      description: c.description,
      image: c.image,
      _count: {
        destinations: c.destinations[0]?.count ?? 0,
        escapes: c.escapes[0]?.count ?? 0,
      },
      destinations: c.sampleDestinations,
    }))
    .filter((c) => c._count.destinations > 0);
});

export const getContinent = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string }) => slugInput.parse(input))
  .handler(async ({ data: { slug } }) => {
    const sb = createPublicSupabase();
    const { data: continent, error } = await sb
      .from("continents")
      .select("id, name, slug, description, image")
      .eq("slug", slug)
      .maybeSingle();
    if (error) fail("continent", error);
    if (!continent) return null;

    const [destinations, escapes] = await Promise.all([
      sb
        .from("destinations")
        .select("id, name, slug, region, country, shortDescription:short_description, image, escapes!inner(id)")
        .eq("continent_id", continent.id)
        .order("sort_order", { ascending: true })
        .limit(1, { referencedTable: "escapes" }),
      sb
        .from("escapes")
        .select(
          "id, name, slug, tagline, shortDescription:short_description, image, duration, priceFrom:price_from, priceCurrency:price_currency",
        )
        .eq("continent_id", continent.id)
        .eq("featured", true)
        .order("sort_order", { ascending: true })
        .limit(6),
    ]);
    if (destinations.error) fail("continent destinations", destinations.error);
    if (escapes.error) fail("continent escapes", escapes.error);

    return {
      ...continent,
      destinations: (destinations.data ?? []).slice(0, 12).map(({ escapes: _e, ...d }) => d),
      escapes: escapes.data ?? [],
    };
  });

// ---------- Escapes ----------

export const listEscapesPage = createServerFn({ method: "GET" }).handler(async () => {
  const sb = createPublicSupabase();
  const [escapes, continents, destinations] = await Promise.all([
    sb
      .from("escapes")
      .select(
        "id, name, slug, tagline, shortDescription:short_description, image, duration, priceFrom:price_from, priceCurrency:price_currency, accommodationStandard:accommodation_standard, continent:continents(name, slug), destination:destinations(name, slug)",
      )
      .eq("featured", true)
      .order("sort_order", { ascending: true }),
    sb.from("continents").select("name, slug, escapes(count)").order("sort_order", { ascending: true }),
    sb.from("destinations").select("name, slug, escapes(count)").order("sort_order", { ascending: true }),
  ]);
  if (escapes.error) fail("escapes", escapes.error);
  if (continents.error) fail("escape continents", continents.error);
  if (destinations.error) fail("escape destinations", destinations.error);
  const withCount = (rows: { name: string; slug: string; escapes: { count: number }[] }[]) =>
    rows
      .map((r) => ({ name: r.name, slug: r.slug, count: r.escapes[0]?.count ?? 0 }))
      .filter((r) => r.count > 0);
  return {
    escapes: escapes.data ?? [],
    continents: withCount(continents.data ?? []),
    destinations: withCount(destinations.data ?? []),
  };
});

export const getEscape = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string }) => slugInput.parse(input))
  .handler(async ({ data: { slug } }) => {
    const sb = createPublicSupabase();
    const { data, error } = await sb
      .from("escapes")
      .select(
        `id, name, slug, tagline, description, shortDescription:short_description, image, gallery, duration,
         priceFrom:price_from, priceCurrency:price_currency, priceBasis:price_basis,
         accommodationStandard:accommodation_standard, inclusions, exclusions, itinerary, highlights,
         bestTime:best_time, groupSize:group_size, difficulty,
         continent:continents(id, name, slug),
         destination:destinations(id, name, slug, continent:continents(id, name, slug)),
         days:escape_days(id, dayNumber:day_number, title, description, accommodation, meals, location,
           experience:experiences(id, name, slug, duration, category)),
         reviews(${REVIEW_FIELDS})`,
      )
      .eq("slug", slug)
      .order("day_number", { referencedTable: "escape_days", ascending: true })
      .order("created_at", { referencedTable: "reviews", ascending: false })
      .limit(3, { referencedTable: "reviews" })
      .maybeSingle();
    if (error) fail("escape", error);
    if (!data) return null;
    return { ...data, reviews: (data.reviews as RawReview[]).map(mapReview) };
  });

// ---------- Experiences ----------

export const listExperiencesPage = createServerFn({ method: "GET" }).handler(async () => {
  const sb = createPublicSupabase();
  const { data, error } = await sb
    .from("experiences")
    .select(
      "id, name, slug, shortDescription:short_description, image, category, duration, priceFrom:price_from, priceCurrency:price_currency",
    )
    .eq("is_standalone", true)
    .order("sort_order", { ascending: true });
  if (error) fail("experiences", error);
  const experiences = data ?? [];
  const counts = new Map<string, number>();
  for (const e of experiences) counts.set(e.category, (counts.get(e.category) ?? 0) + 1);
  const categories = [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
  return { experiences, categories };
});

export const getExperience = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string }) => slugInput.parse(input))
  .handler(async ({ data: { slug } }) => {
    const sb = createPublicSupabase();
    const { data, error } = await sb
      .from("experiences")
      .select(
        `id, name, slug, category, description, shortDescription:short_description, image, gallery, highlights,
         duration, priceFrom:price_from, priceCurrency:price_currency, inclusions, exclusions, difficulty,
         bestTime:best_time, groupSize:group_size,
         destination:destinations(id, name, slug, continent:continents(id, name, slug)),
         escapeDays:escape_days(id, escape:escapes(id, name, slug, image, duration, priceFrom:price_from, priceCurrency:price_currency, tagline)),
         reviews(${REVIEW_FIELDS})`,
      )
      .eq("slug", slug)
      .limit(5, { referencedTable: "escape_days" })
      .order("created_at", { referencedTable: "reviews", ascending: false })
      .limit(3, { referencedTable: "reviews" })
      .maybeSingle();
    if (error) fail("experience", error);
    if (!data) return null;
    return { ...data, reviews: (data.reviews as RawReview[]).map(mapReview) };
  });

// ---------- Destinations (database-backed detail page) ----------

export const getDestination = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string }) => slugInput.parse(input))
  .handler(async ({ data: { slug } }) => {
    const sb = createPublicSupabase();
    const { data, error } = await sb
      .from("destinations")
      .select(
        `id, name, slug, region, country, description, shortDescription:short_description, image, gallery, highlights,
         practicalInfo:practical_info, latitude, longitude,
         continent:continents(id, name, slug),
         escapes(id, name, slug, tagline, shortDescription:short_description, image, duration, priceFrom:price_from, priceCurrency:price_currency, sort_order),
         experiences(id, name, slug, shortDescription:short_description, image, category, duration, priceFrom:price_from, priceCurrency:price_currency, is_standalone, sort_order),
         blogPosts:blog_posts(id, title, slug, excerpt, category, date, image),
         reviews(${REVIEW_FIELDS})`,
      )
      .eq("slug", slug)
      .order("sort_order", { referencedTable: "escapes", ascending: true })
      .order("sort_order", { referencedTable: "experiences", ascending: true })
      .order("date", { referencedTable: "blog_posts", ascending: false })
      .limit(3, { referencedTable: "blog_posts" })
      .order("created_at", { referencedTable: "reviews", ascending: false })
      .limit(3, { referencedTable: "reviews" })
      .maybeSingle();
    if (error) fail("destination", error);
    if (!data) return null;
    return {
      ...data,
      experiences: data.experiences.filter((e) => e.is_standalone),
      reviews: (data.reviews as RawReview[]).map(mapReview),
    };
  });

// ---------- Reviews ----------

export const listReviews = createServerFn({ method: "GET" })
  .inputValidator((input: { limit?: number; offset?: number; destinationId?: string }) =>
    z
      .object({
        limit: z.number().int().min(1).max(50).default(10),
        offset: z.number().int().min(0).default(0),
        destinationId: z.string().max(200).optional(),
      })
      .parse(input),
  )
  .handler(async ({ data: { limit, offset, destinationId } }) => {
    const sb = createPublicSupabase();
    let query = sb
      .from("reviews")
      .select(`${REVIEW_FIELDS}, destination:destinations(name, slug)`, { count: "exact" })
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);
    if (destinationId) query = query.eq("destination_id", destinationId);
    const { data, error, count } = await query;
    if (error) fail("reviews", error);
    return {
      reviews: (data ?? []).map((r) => ({
        ...mapReview(r as RawReview),
        destination: r.destination,
      })),
      total: count ?? 0,
    };
  });

// ---------- Blog ----------

export const getBlogPost = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string }) => slugInput.parse(input))
  .handler(async ({ data: { slug } }) => {
    const sb = createPublicSupabase();
    const { data, error } = await sb
      .from("blog_posts")
      .select(
        "id, title, slug, excerpt, content, category, date, image, destination:destinations(name, slug), continent:continents(name, slug)",
      )
      .eq("slug", slug)
      .maybeSingle();
    if (error) fail("blog post", error);
    if (!data) return null;
    return data;
  });

// ---------- Search (destinations, blog posts, experiences) ----------

export const searchCatalog = createServerFn({ method: "GET" })
  .inputValidator((input: { q: string; limit?: number }) =>
    z.object({ q: z.string().max(100), limit: z.number().int().min(1).max(50).default(10) }).parse(input),
  )
  .handler(async ({ data: { q, limit } }) => {
    const term = q.trim().replace(/[%,()*]/g, " ");
    if (!term) return { results: { destinations: [], posts: [], experiences: [] }, total: 0 };
    const like = `%${term}%`;
    const sb = createPublicSupabase();
    const [destinations, posts, experiences] = await Promise.all([
      sb
        .from("destinations")
        .select("id, name, slug, region, country, description, image, highlights")
        .or(`name.ilike.${like},region.ilike.${like},country.ilike.${like},description.ilike.${like}`)
        .limit(limit),
      sb
        .from("blog_posts")
        .select("id, title, slug, excerpt, category, date")
        .or(`title.ilike.${like},excerpt.ilike.${like},content.ilike.${like}`)
        .limit(5),
      sb
        .from("experiences")
        .select("id, name, slug, description, category, image")
        .or(`name.ilike.${like},description.ilike.${like}`)
        .limit(5),
    ]);
    const results = {
      destinations: destinations.data ?? [],
      posts: posts.data ?? [],
      experiences: experiences.data ?? [],
    };
    return {
      results,
      total: results.destinations.length + results.posts.length + results.experiences.length,
    };
  });

/** Destinations page: every continent and destination, so the page can filter by continent. */
export const listDestinationsPage = createServerFn({ method: "GET" }).handler(async () => {
  const sb = createPublicSupabase();
  const [continents, destinations] = await Promise.all([
    sb.from("continents").select("id, name, slug, description").order("sort_order", { ascending: true }),
    sb
      .from("destinations")
      .select(
        "id, name, slug, region, country, shortDescription:short_description, image, highlights, continent:continents(name, slug)",
      )
      .order("sort_order", { ascending: true }),
  ]);
  if (continents.error) fail("continents", continents.error);
  if (destinations.error) fail("destinations", destinations.error);
  return { continents: continents.data ?? [], destinations: destinations.data ?? [] };
});
