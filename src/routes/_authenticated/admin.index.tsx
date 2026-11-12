import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { Inbox, CalendarCheck, Star, Mail, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { AdminCard, EmptyState, PageTitle, StatusBadge, formatDate, formatUsd } from "@/components/admin/admin-ui";

async function count(table: "inquiries" | "reviews" | "newsletter_subscribers" | "bookings", filter?: [string, string]) {
  let q = supabase.from(table).select("id", { count: "exact", head: true });
  if (filter) q = q.eq(filter[0], filter[1]);
  const { count: n, error } = await q;
  if (error) throw new Error(error.message);
  return n ?? 0;
}

const overviewQuery = () =>
  queryOptions({
    queryKey: ["admin", "overview"],
    queryFn: async () => {
      const [newRequests, pendingReviews, subscribers, confirmedBookings, recent, revenue] = await Promise.all([
        count("inquiries", ["status", "new"]),
        count("reviews", ["status", "pending"]),
        count("newsletter_subscribers", ["is_active", "true"]),
        count("bookings", ["status", "confirmed"]),
        supabase
          .from("inquiries")
          .select("id, kind, name, subject, status, created_at")
          .order("created_at", { ascending: false })
          .limit(6),
        supabase.from("bookings").select("amount, currency, status").in("status", ["confirmed", "completed"]),
      ]);
      if (recent.error) throw new Error(recent.error.message);
      if (revenue.error) throw new Error(revenue.error.message);
      const confirmedRevenue = (revenue.data ?? [])
        .filter((b) => b.currency.toUpperCase() === "USD")
        .reduce((sum, b) => sum + b.amount, 0);
      return { newRequests, pendingReviews, subscribers, confirmedBookings, confirmedRevenue, recent: recent.data ?? [] };
    },
  });

export const Route = createFileRoute("/_authenticated/admin/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(overviewQuery()),
  component: AdminOverview,
});

const KIND_LABEL: Record<string, string> = {
  contact: "Message",
  booking: "Booking request",
  flights: "Flights",
  hotels: "Hotels",
  visa: "Visa",
  insurance: "Insurance",
};

function AdminOverview() {
  const { data } = useSuspenseQuery(overviewQuery());
  const stats = [
    { label: "New requests", value: data.newRequests, icon: Inbox, to: "/admin/requests" as const },
    { label: "Reviews to approve", value: data.pendingReviews, icon: Star, to: "/admin/reviews" as const },
    { label: "Confirmed bookings", value: data.confirmedBookings, icon: CalendarCheck, to: "/admin/bookings" as const },
    { label: "Newsletter subscribers", value: data.subscribers, icon: Mail, to: "/admin/newsletter" as const },
  ];

  return (
    <div>
      <PageTitle title="Overview" description={`Confirmed and completed bookings: ${formatUsd(data.confirmedRevenue)}`} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, to }) => (
          <Link key={label} to={to} className="group">
            <AdminCard className="transition-shadow group-hover:shadow-lg">
              <Icon size={22} className="text-velvana-gold" />
              <p className="mt-4 text-4xl font-medium text-velvana-green">{value}</p>
              <p className="mt-1 text-sm text-velvana-muted">{label}</p>
            </AdminCard>
          </Link>
        ))}
      </div>

      <div className="mt-12">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xl font-medium text-velvana-charcoal">Latest requests</h3>
          <Link to="/admin/requests" className="inline-flex items-center gap-1 text-sm font-medium text-velvana-green">
            See all <ArrowRight size={14} />
          </Link>
        </div>
        {data.recent.length === 0 ? (
          <EmptyState>No requests yet. New contact messages and booking requests will appear here.</EmptyState>
        ) : (
          <AdminCard className="p-0">
            <ul className="divide-y divide-velvana-charcoal/5">
              {data.recent.map((r) => (
                <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
                  <div>
                    <p className="font-medium text-velvana-charcoal">{r.name}</p>
                    <p className="text-sm text-velvana-muted">
                      {KIND_LABEL[r.kind] ?? r.kind}
                      {r.subject ? ` · ${r.subject}` : ""} · {formatDate(r.created_at, true)}
                    </p>
                  </div>
                  <StatusBadge status={r.status} />
                </li>
              ))}
            </ul>
          </AdminCard>
        )}
      </div>
    </div>
  );
}
