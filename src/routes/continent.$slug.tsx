import { createFileRoute, redirect } from "@tanstack/react-router";

// Continents are now filters on the destinations page.
export const Route = createFileRoute("/continent/$slug")({
  beforeLoad: ({ params }) => {
    throw redirect({ to: "/destinations", search: { continent: params.slug }, statusCode: 301 });
  },
});
