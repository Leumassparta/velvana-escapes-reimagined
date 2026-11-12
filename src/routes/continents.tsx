import { createFileRoute, redirect } from "@tanstack/react-router";

// Continents are now filters on the destinations page.
export const Route = createFileRoute("/continents")({
  beforeLoad: () => {
    throw redirect({ to: "/destinations", statusCode: 301 });
  },
});
