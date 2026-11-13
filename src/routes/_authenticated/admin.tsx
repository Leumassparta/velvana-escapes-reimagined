import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { checkIsAdmin } from "@/hooks/use-is-admin";

export const Route = createFileRoute("/_authenticated/admin")({
  beforeLoad: async ({ context }) => ({ isAdmin: await checkIsAdmin(context.user.id) }),
  head: () => ({
    meta: [
      { title: "Admin | Velvana Escapes" },
      { name: "description", content: "Manage Velvana escapes, requests, bookings, reviews and newsletter." },
      { property: "og:title", content: "Admin | Velvana Escapes" },
      { property: "og:description", content: "Manage Velvana escapes, requests, bookings, reviews and newsletter." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminLayout,
});

const NAV = [
  { to: "/admin", label: "Overview", exact: true },
  { to: "/admin/requests", label: "Requests & messages" },
  { to: "/admin/bookings", label: "Bookings" },
  { to: "/admin/reviews", label: "Reviews" },
  { to: "/admin/newsletter", label: "Newsletter" },
] as const;

const CONTENT_NAV = [
  { kind: "escapes", label: "Escapes" },
  { kind: "experiences", label: "Experiences" },
  { kind: "destinations", label: "Destinations" },
  { kind: "continents", label: "Continents" },
  { kind: "blog", label: "Blog posts" },
] as const;

const tabClass =
  "whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-velvana-charcoal/70 transition-colors hover:text-velvana-green";
const activeTab = { className: "bg-velvana-green text-white hover:text-white" };

function AdminLayout() {
  const { isAdmin } = Route.useRouteContext();

  return (
    <main id="main-content" className="min-h-screen">
      <Navbar />
      <section className="bg-velvana-charcoal pb-10 pt-32 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">Velvana team</p>
          <h1 className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl">Admin</h1>
        </div>
      </section>
      {isAdmin ? (
        <div className="bg-velvana-ivory">
          <nav className="sticky top-16 z-20 border-b border-velvana-charcoal/5 bg-velvana-ivory/95 backdrop-blur" aria-label="Admin sections">
            <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-6 py-3 lg:px-8">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: "exact" in item }}
                  className={tabClass}
                  activeProps={activeTab}
                >
                  {item.label}
                </Link>
              ))}
              <span className="mx-2 w-px shrink-0 bg-velvana-charcoal/10" aria-hidden="true" />
              {CONTENT_NAV.map((item) => (
                <Link
                  key={item.kind}
                  to="/admin/content/$kind"
                  params={{ kind: item.kind }}
                  className={tabClass}
                  activeProps={activeTab}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
          <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
            <Outlet />
          </div>
        </div>
      ) : (
        <section className="flex min-h-[50vh] items-center justify-center bg-velvana-ivory px-6 py-24">
          <div className="max-w-md text-center">
            <ShieldAlert size={40} className="mx-auto text-velvana-gold" />
            <h2 className="mt-4 text-2xl font-medium text-velvana-charcoal">Admins only</h2>
            <p className="mt-2 text-sm text-velvana-muted">
              This area is for the Velvana team. If you should have access, ask an existing admin to add you.
            </p>
            <Link to="/account" className="mt-6 inline-flex rounded-full bg-velvana-green px-6 py-3 text-sm font-medium text-white">
              Back to my account
            </Link>
          </div>
        </section>
      )}
      <Footer />
    </main>
  );
}
