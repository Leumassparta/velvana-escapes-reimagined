import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { AdminCard, EmptyState, FilterChips, PageTitle, StatusBadge, formatDate, formatUsd, selectClass } from "@/components/admin/admin-ui";

const bookingsQuery = () =>
  queryOptions({
    queryKey: ["admin", "bookings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("bookings")
        .select(
          "id, user_id, title, amount, currency, status, date, travelers, points_awarded, created_at, escape:escapes(name), experience:experiences(name), destination:destinations(name)",
        )
        .order("created_at", { ascending: false })
        .limit(500);
      if (error) throw new Error(error.message);
      const ids = [...new Set((data ?? []).map((b) => b.user_id))];
      const profiles = ids.length
        ? await supabase.from("profiles").select("id, name, email").in("id", ids)
        : { data: [], error: null };
      if (profiles.error) throw new Error(profiles.error.message);
      const byId = new Map((profiles.data ?? []).map((p) => [p.id, p]));
      return (data ?? []).map((b) => ({ ...b, member: byId.get(b.user_id) ?? null }));
    },
  });

export const Route = createFileRoute("/_authenticated/admin/bookings")({
  loader: ({ context }) => context.queryClient.ensureQueryData(bookingsQuery()),
  component: BookingsPage,
});

const STATUSES = ["pending", "confirmed", "completed", "cancelled"] as const;

function BookingsPage() {
  const { data } = useSuspenseQuery(bookingsQuery());
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<"all" | (typeof STATUSES)[number]>("all");
  const [savingId, setSavingId] = useState<string | null>(null);
  const shown = filter === "all" ? data : data.filter((b) => b.status === filter);

  const changeStatus = async (id: string, status: string, name: string) => {
    setSavingId(id);
    const { data: updated, error } = await supabase
      .from("bookings")
      .update({ status })
      .eq("id", id)
      .select("points_awarded")
      .single();
    setSavingId(null);
    if (error) {
      toast.error(`Couldn't update: ${error.message}`);
      return;
    }
    await queryClient.invalidateQueries({ queryKey: ["admin"] });
    toast.success(`Booking ${status}. ${name} now holds ${updated.points_awarded.toLocaleString()} points from this trip.`);
  };

  return (
    <div>
      <PageTitle
        title="Bookings"
        description="Confirmed and completed bookings earn members 1 loyalty point per US dollar. Cancelling removes those points."
      />
      <FilterChips
        options={[
          { value: "all" as const, label: "All", count: data.length },
          ...STATUSES.map((s) => ({ value: s, label: s[0]!.toUpperCase() + s.slice(1), count: data.filter((b) => b.status === s).length })),
        ]}
        value={filter}
        onChange={setFilter}
      />
      {shown.length === 0 ? (
        <EmptyState>No bookings yet. Confirm a booking request under “Requests & messages” to add one.</EmptyState>
      ) : (
        <AdminCard className="overflow-x-auto p-0">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-velvana-charcoal/5 text-xs uppercase tracking-[0.15em] text-velvana-muted">
              <tr>
                <th className="px-6 py-4 font-medium">Member</th>
                <th className="px-6 py-4 font-medium">Trip</th>
                <th className="px-6 py-4 font-medium">Travel date</th>
                <th className="px-6 py-4 font-medium">Amount</th>
                <th className="px-6 py-4 font-medium">Points</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-velvana-charcoal/5">
              {shown.map((b) => {
                const name = b.member?.name || b.member?.email || "Member";
                return (
                  <tr key={b.id}>
                    <td className="px-6 py-4">
                      <p className="font-medium text-velvana-charcoal">{b.member?.name || "—"}</p>
                      <p className="text-xs text-velvana-muted">{b.member?.email}</p>
                    </td>
                    <td className="px-6 py-4">
                      {b.title || b.escape?.name || b.experience?.name || b.destination?.name || "—"}
                      <p className="text-xs text-velvana-muted">{b.travelers} traveller{b.travelers === 1 ? "" : "s"}</p>
                    </td>
                    <td className="px-6 py-4">{formatDate(b.date)}</td>
                    <td className="px-6 py-4">
                      {b.currency.toUpperCase() === "USD" ? formatUsd(b.amount) : `${b.currency} ${b.amount.toLocaleString()}`}
                    </td>
                    <td className="px-6 py-4">{b.points_awarded.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <StatusBadge status={b.status} />
                        <select
                          aria-label={`Change status for ${name}`}
                          value={b.status}
                          disabled={savingId === b.id}
                          onChange={(e) => void changeStatus(b.id, e.target.value, name)}
                          className={`${selectClass} h-8 w-auto text-xs`}
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </AdminCard>
      )}
    </div>
  );
}
