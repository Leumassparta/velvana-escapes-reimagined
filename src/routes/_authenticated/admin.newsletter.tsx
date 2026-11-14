import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { Download } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { AdminCard, EmptyState, PageTitle, formatDate } from "@/components/admin/admin-ui";

const subscribersQuery = () =>
  queryOptions({
    queryKey: ["admin", "newsletter"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("newsletter_subscribers")
        .select("id, email, subscribed_at, is_active")
        .order("subscribed_at", { ascending: false });
      if (error) throw new Error(error.message);
      return data ?? [];
    },
  });

export const Route = createFileRoute("/_authenticated/admin/newsletter")({
  loader: ({ context }) => context.queryClient.ensureQueryData(subscribersQuery()),
  component: NewsletterAdmin,
});

function NewsletterAdmin() {
  const { data } = useSuspenseQuery(subscribersQuery());
  const active = data.filter((s) => s.is_active);

  const download = () => {
    const rows = [["email", "subscribed_at"], ...active.map((s) => [s.email, s.subscribed_at])];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `velvana-newsletter-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <PageTitle
        title="Newsletter"
        description={`${active.length} active subscriber${active.length === 1 ? "" : "s"}. Download the list to send campaigns from your newsletter tool.`}
        action={
          active.length > 0 && (
            <button type="button" onClick={download} className="inline-flex items-center gap-2 rounded-full bg-velvana-forest px-5 py-2.5 text-sm font-medium text-white">
              <Download size={16} /> Download CSV
            </button>
          )
        }
      />
      {data.length === 0 ? (
        <EmptyState>No subscribers yet.</EmptyState>
      ) : (
        <AdminCard className="p-0">
          <ul className="divide-y divide-velvana-charcoal/5">
            {data.map((s) => (
              <li key={s.id} className="flex items-center justify-between px-6 py-3 text-sm">
                <span className={s.is_active ? "text-velvana-charcoal" : "text-velvana-muted line-through"}>{s.email}</span>
                <span className="text-velvana-muted">{formatDate(s.subscribed_at)}</span>
              </li>
            ))}
          </ul>
        </AdminCard>
      )}
    </div>
  );
}
