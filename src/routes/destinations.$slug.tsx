import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getDestination } from "@/lib/catalog.functions";
import { DESTINATIONS } from "@/constants/destinations";
import { DatabaseDestinationView } from "@/components/destinations/database-destination";
import { StaticDestinationView } from "@/components/destinations/static-destination";

const destinationQuery = (slug: string) =>
  queryOptions({ queryKey: ["destination", slug], queryFn: () => getDestination({ data: { slug } }) });

function staticDestination(slug: string) {
  return DESTINATIONS.find((d) => d.name.toLowerCase().replace(/\s+/g, "-") === slug);
}

export const Route = createFileRoute("/destinations/$slug")({
  loader: async ({ context, params }) => {
    const destination = await context.queryClient.ensureQueryData(destinationQuery(params.slug));
    const fallback = destination ? null : staticDestination(params.slug);
    return {
      name: destination?.name ?? fallback?.name ?? null,
      description: destination?.shortDescription ?? fallback?.description ?? null,
    };
  },
  head: ({ loaderData }) => {
    const title = loaderData?.name ? `${loaderData.name} | Velvana Escapes` : "Destination | Velvana Escapes";
    const description =
      loaderData?.description || "Discover this Velvana destination: highlights, escapes, experiences and how to book.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: DestinationPage,
});

function DestinationPage() {
  const { slug } = Route.useParams();
  const { data: destination } = useSuspenseQuery(destinationQuery(slug));
  // Database destinations win; the built-in list (and its "not found" page) covers the rest.
  if (destination) return <DatabaseDestinationView destination={destination} />;
  return <StaticDestinationView slug={slug} />;
}
