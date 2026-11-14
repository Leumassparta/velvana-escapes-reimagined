import { createFileRoute, notFound } from "@tanstack/react-router";
import { queryOptions, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, ExternalLink } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { resolveMedia } from "@/lib/media";
import { AdminCard, EmptyState, PageTitle, formatDate } from "@/components/admin/admin-ui";
import { CONTENT_KINDS, type ContentKind } from "@/components/admin/content-config";
import { ContentEditor, type RefOption } from "@/components/admin/content-editor";

const contentQuery = (kindKey: string, kind: ContentKind) =>
  queryOptions({
    queryKey: ["admin", "content", kindKey],
    queryFn: async () => {
      const [items, continents, destinations] = await Promise.all([
        supabase.from(kind.table as "escapes").select("*").order(kind.table === "blog_posts" ? "date" : "sort_order", { ascending: kind.table !== "blog_posts" }),
        supabase.from("continents").select("id, name").order("sort_order"),
        supabase.from("destinations").select("id, name").order("name"),
      ]);
      if (items.error) throw new Error(items.error.message);
      if (continents.error) throw new Error(continents.error.message);
      if (destinations.error) throw new Error(destinations.error.message);
      return {
        items: (items.data ?? []) as unknown as Record<string, unknown>[],
        refs: { continents: continents.data ?? [], destinations: destinations.data ?? [] } as Record<string, RefOption[]>,
      };
    },
  });

export const Route = createFileRoute("/_authenticated/admin/content/$kind")({
  loader: ({ context, params }) => {
    const kind = CONTENT_KINDS[params.kind];
    if (!kind) throw notFound();
    return context.queryClient.ensureQueryData(contentQuery(params.kind, kind));
  },
  component: ContentPage,
});

function ContentPage() {
  const { kind: kindKey } = Route.useParams();
  const kind = CONTENT_KINDS[kindKey]!;
  const { data } = useSuspenseQuery(contentQuery(kindKey, kind));
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<Record<string, unknown> | "new" | null>(null);

  const needsContinent = kind.fields.some((f) => f.ref === "continents" && f.required) && data.refs["continents"]!.length === 0;

  const refresh = async () => {
    await queryClient.invalidateQueries({ queryKey: ["admin", "content"] });
    // Public pages read the same records.
    await queryClient.invalidateQueries({ predicate: (q) => q.queryKey[0] !== "admin" });
  };

  const remove = async (item: Record<string, unknown>) => {
    const title = String(item[kind.titleField] ?? "");
    if (!window.confirm(`Delete “${title}”? This can't be undone.`)) return;
    const { error } = await supabase.from(kind.table as "escapes").delete().eq("id", String(item["id"]));
    if (error) {
      toast.error(
        /foreign key/i.test(error.message)
          ? "This item is still linked to other records (bookings, reviews, escapes or blog posts). Remove those links first."
          : `Couldn't delete: ${error.message}`,
      );
      return;
    }
    toast.success("Deleted");
    await refresh();
  };

  return (
    <div>
      <PageTitle
        title={kind.plural}
        description={`${data.items.length} on the website.`}
        action={
          <button
            type="button"
            disabled={needsContinent}
            onClick={() => setEditing("new")}
            className="inline-flex items-center gap-2 rounded-full bg-velvana-forest px-5 py-2.5 text-sm font-medium text-white disabled:opacity-40"
          >
            <Plus size={16} /> New {kind.singular}
          </button>
        }
      />
      {needsContinent && (
        <p className="mb-6 rounded-xl bg-velvana-gold/15 px-4 py-3 text-sm text-velvana-charcoal">
          Add a continent first — every {kind.singular} belongs to one.
        </p>
      )}
      {data.items.length === 0 ? (
        <EmptyState>No {kind.plural.toLowerCase()} yet.</EmptyState>
      ) : (
        <AdminCard className="p-0">
          <ul className="divide-y divide-velvana-charcoal/5">
            {data.items.map((item) => {
              const slug = String(item["slug"] ?? "");
              const image = item["image"] as string | null;
              return (
                <li key={String(item["id"])} className="flex items-center gap-4 px-6 py-4">
                  {image ? (
                    <img src={resolveMedia(image)} alt="" className="h-12 w-16 shrink-0 rounded-lg object-cover" loading="lazy" />
                  ) : (
                    <div className="h-12 w-16 shrink-0 rounded-lg bg-velvana-ivory" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-velvana-charcoal">{String(item[kind.titleField] ?? "")}</p>
                    <p className="truncate text-xs text-velvana-muted">
                      {kind.publicPath(slug)} · updated {formatDate(item["updated_at"] as string)}
                    </p>
                  </div>
                  <a href={kind.publicPath(slug)} target="_blank" rel="noreferrer" aria-label="View on website" className="rounded-full p-2 text-velvana-muted hover:text-velvana-green">
                    <ExternalLink size={16} />
                  </a>
                  <button type="button" onClick={() => setEditing(item)} aria-label="Edit" className="rounded-full p-2 text-velvana-muted hover:text-velvana-green">
                    <Pencil size={16} />
                  </button>
                  <button type="button" onClick={() => void remove(item)} aria-label="Delete" className="rounded-full p-2 text-velvana-muted hover:text-destructive">
                    <Trash2 size={16} />
                  </button>
                </li>
              );
            })}
          </ul>
        </AdminCard>
      )}
      {editing && (
        <ContentEditor
          key={editing === "new" ? "new" : String(editing["id"])}
          kind={kind}
          row={editing === "new" ? null : editing}
          refs={data.refs}
          onClose={() => setEditing(null)}
          onSaved={async () => {
            setEditing(null);
            await refresh();
          }}
        />
      )}
    </div>
  );
}
