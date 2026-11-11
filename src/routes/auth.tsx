import { createFileRoute, redirect } from "@tanstack/react-router";

// Sign-in lives at /account (as on the original site); keep /auth working too.
export const Route = createFileRoute("/auth")({
  beforeLoad: ({ search }) => {
    throw redirect({ to: "/account", search: search as { redirect?: string } });
  },
});
