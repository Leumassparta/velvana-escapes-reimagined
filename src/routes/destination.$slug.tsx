import { createFileRoute, redirect } from "@tanstack/react-router";

// Old database destination URL; destinations now live under /destinations/$slug.
export const Route = createFileRoute("/destination/$slug")({
  beforeLoad: ({ params }) => {
    throw redirect({ to: "/destinations/$slug", params, statusCode: 301 });
  },
});
