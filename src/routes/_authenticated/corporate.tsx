import { createFileRoute, redirect } from "@tanstack/react-router";

// The corporate dashboard was folded into the admin area.
export const Route = createFileRoute("/_authenticated/corporate")({
  beforeLoad: () => {
    throw redirect({ to: "/admin" });
  },
});
