import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Star, Check, X, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { AdminCard, EmptyState, FilterChips, PageTitle, StatusBadge, formatDate } from "@/components/admin/admin-ui";

const reviewsQuery = () =>
  queryOptions({
    queryKey: ["admin", "reviews"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("reviews")
        .select(
          "id, rating, title, content, status, author_name, created_at, escape:escapes(name), experience:experiences(name), destination:destinations(name)",
        )
        .order("created_at", { ascending: false })
        .limit(500);
      if (error) throw new Error(error.message);
      return data ?? [];
    },
  });

export const Route = createFileRoute("/_authenticated/admin/reviews")({
  loader: ({ context }) => context.queryClient.ensureQueryData(reviewsQuery()),
  component: ReviewsAdmin,
});

const TABS = ["pending", "approved", "rejected"] as const;

function ReviewsAdmin() {
  const { data } = useSuspenseQuery(reviewsQuery());
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<(typeof TABS)[number]>("pending");
  const [busyId, setBusyId] = useState<string | null>(null);
  const shown = data.filter((r) => r.status === tab);

  const act = async (id: string, action: "approved" | "rejected" | "delete") => {
    if (action === "delete" && !window.confirm("Delete this review permanently?")) return;
    setBusyId(id);
    const { error } =
      action === "delete"
        ? await supabase.from("reviews").delete().eq("id", id)
        : await supabase.from("reviews").update({ status: action }).eq("id", id);
    setBusyId(null);
    if (error) {
      toast.error(`Couldn't update: ${error.message}`);
      return;
    }
    await queryClient.invalidateQueries({ queryKey: ["admin"] });
    await queryClient.invalidateQueries({ queryKey: ["reviews"] });
    toast.success(action === "delete" ? "Review deleted" : action === "approved" ? "Review published" : "Review hidden");
  };

  return (
    <div>
      <PageTitle title="Reviews" description="Members' reviews only appear on the website once you approve them." />
      <FilterChips
        options={TABS.map((t) => ({ value: t, label: t[0]!.toUpperCase() + t.slice(1), count: data.filter((r) => r.status === t).length }))}
        value={tab}
        onChange={setTab}
      />
      {shown.length === 0 ? (
        <EmptyState>{tab === "pending" ? "No reviews waiting for approval." : `No ${tab} reviews.`}</EmptyState>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {shown.map((r) => (
            <AdminCard key={r.id}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex gap-0.5" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} className={i < r.rating ? "fill-velvana-gold text-velvana-gold" : "text-velvana-charcoal/15"} />
                  ))}
                </div>
                <StatusBadge status={r.status} />
              </div>
              {r.title && <h3 className="mt-3 text-lg font-medium text-velvana-charcoal">{r.title}</h3>}
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-velvana-charcoal">{r.content}</p>
              <p className="mt-4 text-xs text-velvana-muted">
                {r.author_name || "Member"} · {r.escape?.name || r.experience?.name || r.destination?.name || "General review"} ·{" "}
                {formatDate(r.created_at)}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {r.status !== "approved" && (
                  <button type="button" disabled={busyId === r.id} onClick={() => void act(r.id, "approved")} className="inline-flex items-center gap-1.5 rounded-full bg-velvana-forest px-4 py-2 text-sm font-medium text-white disabled:opacity-50">
                    <Check size={15} /> Approve
                  </button>
                )}
                {r.status !== "rejected" && (
                  <button type="button" disabled={busyId === r.id} onClick={() => void act(r.id, "rejected")} className="inline-flex items-center gap-1.5 rounded-full border border-velvana-charcoal/15 px-4 py-2 text-sm font-medium text-velvana-charcoal disabled:opacity-50">
                    <X size={15} /> {r.status === "approved" ? "Hide" : "Reject"}
                  </button>
                )}
                <button type="button" disabled={busyId === r.id} onClick={() => void act(r.id, "delete")} className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-destructive disabled:opacity-50">
                  <Trash2 size={15} /> Delete
                </button>
              </div>
            </AdminCard>
          ))}
        </div>
      )}
    </div>
  );
}
