<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules (Velvana Escapes)

- Pages ported from the original Next.js site use `AppLink` (`@/components/app-link`, plain `href` strings with optional `?query`) and `Image` (`@/components/media/image`); new code may use typed TanStack `Link`. Why: keeps ported markup intact while routing through TanStack.
- Media keeps its original `/images/...` paths in code and database rows; `resolveMedia` in `src/lib/media.ts` maps them to hosted asset URLs. Why: imported catalog records reference those paths.
- Public catalog reads go through server functions in `src/lib/catalog.functions.ts` using the anon client from `src/lib/supabase-public.ts`, aliasing snake_case columns to the camelCase names the pages use. Why: SSR + SEO without privileged keys.
- Form submissions (contact, booking, newsletter, service requests in `inquiries`) are saved to the database first, then emailed via the Resend connector; a failed email must never lose a submission.
- Roles live in `public.user_roles` (checked with `has_role`). The admin area (`src/routes/_authenticated/admin*`) replaces the old corporate dashboard and uses the browser client, with RLS admin policies as the real guard. Why: the original allowed any signed-in user to see all bookings.
- Original user IDs are kept in `profiles.legacy_id` (service-role writes only); review author names are copied onto `reviews` by trigger so reviews can be public without exposing profiles.
- Theme, language and currency choices load from localStorage after hydration, never in `useState` initializers. Why: avoids SSR hydration mismatches.
- Destinations live under `/destinations` (database row first, static fallback); `/destination/*`, `/continents` and `/continent/*` only redirect there. Why: the original had two overlapping page sets.
- The site assistant streams from the public route `src/routes/api/public/assistant.ts` with the live catalogue in its prompt, and input is capped server-side. Why: anonymous visitors use it, so it must stay bounded.
- Loyalty points are awarded only by the `award_booking_points` database trigger when a booking is confirmed or completed; app code never writes points. Why: keeps balances consistent with booking status changes.
- Brand colours `velvana-green/charcoal/ivory` flip in dark mode; solid brand surfaces use `velvana-forest` and dark bands/photo overlays use `velvana-ink`, cards use `bg-card` (never `bg-white`). Why: flipped tokens made white text unreadable in dark mode.
- Online payments (Stripe) were removed; booking requests are handled by the team from the admin area.
