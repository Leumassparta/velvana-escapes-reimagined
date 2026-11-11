import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { useState, useEffect } from "react";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { ArrowUpRight, Star, Quote, Plus, Trash2, MapPin, Edit } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { VelvanaButton } from "@/components/ui/velvana-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/_authenticated/journal")({
  head: () => ({
    meta: [
      { title: "Travel Journal | Velvana Escapes" },
      { name: "description", content: "Your private travel journal: document journeys and capture moments." },
      { property: "og:title", content: "Travel Journal | Velvana Escapes" },
      { property: "og:description", content: "Your private travel journal: document journeys and capture moments." },
    ],
  }),
  component: JournalPage,
});


interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
  location: string | null;
  images: string[];
  isPublic: boolean;
  createdAt: string;
}

const ENTRY_FIELDS = "id, title, content, date, location, images, isPublic:is_public, createdAt:created_at";

function JournalPage() {
  const { user } = Route.useRouteContext();
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState<JournalEntry | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    location: "",
    isPublic: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const loadInitial = async () => {
      const { data, error: queryError } = await supabase
        .from("journal_entries")
        .select(ENTRY_FIELDS)
        .order("created_at", { ascending: false });
      if (cancelled) return;
      if (queryError) setError("Failed to load journal entries");
      else setEntries((data ?? []) as JournalEntry[]);
      setLoading(false);
    };
    void loadInitial();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      if (!formData.title.trim() || !formData.content.trim()) throw new Error("Title and content are required");
      const fields = {
        title: formData.title.trim(),
        content: formData.content.trim(),
        location: formData.location.trim() || null,
        is_public: formData.isPublic,
      };
      const result = editingEntry
        ? await supabase.from("journal_entries").update(fields).eq("id", editingEntry.id).select(ENTRY_FIELDS).single()
        : await supabase
            .from("journal_entries")
            .insert({ ...fields, user_id: user.id, date: new Date().toISOString(), images: [] })
            .select(ENTRY_FIELDS)
            .single();
      if (result.error) throw new Error(editingEntry ? "Failed to update entry" : "Failed to create entry");
      const data = { entry: result.data as JournalEntry };
      if (editingEntry) {
        setEntries(entries.map((e) => (e.id === data.entry.id ? data.entry : e)));
      } else {
        setEntries([data.entry, ...entries]);
      }
      resetForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Operation failed");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this entry?")) return;
    try {
      const { error: deleteError } = await supabase.from("journal_entries").delete().eq("id", id);
      if (deleteError) throw new Error("Failed to delete entry");
      setEntries(entries.filter((e) => e.id !== id));
    } catch {
      setError("Failed to delete entry");
    }
  };

  const startEdit = (entry: JournalEntry) => {
    setEditingEntry(entry);
    setFormData({
      title: entry.title,
      content: entry.content,
      location: entry.location || "",
      isPublic: entry.isPublic,
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setEditingEntry(null);
    setShowForm(false);
    setFormData({ title: "", content: "", location: "", isPublic: false });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value }));
  };

  if (loading) {
    return (
      <main id="main-content">
        <Navbar />
        <section className="flex min-h-screen items-center justify-center bg-velvana-ivory">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-velvana-green border-t-transparent" />
        </section>
      </main>
    );
  }

  return (
    <main id="main-content">
      <Navbar />

      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
              Travel Journal
            </p>
            <h1 className="mt-5 text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl">
              Your story, told by you.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-velvana-muted">
              Document your journeys, capture moments, and create a digital scrapbook of your Velvana adventures.
            </p>
            <div className="mt-8">
              <VelvanaButton onClick={() => { setEditingEntry(null); resetForm(); setShowForm(true); }} icon>
                <Plus size={16} />
                New Entry
              </VelvanaButton>
            </div>
          </div>

          {showForm && (
            <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-velvana-charcoal/5 bg-white p-8">
              <h3 className="text-xl font-medium">{editingEntry ? "Edit Entry" : "New Journal Entry"}</h3>
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                    Title
                  </label>
                  <Input
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Give your entry a title"
                    className="mt-2"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                    Location
                  </label>
                  <div className="relative mt-2">
                    <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-velvana-muted" />
                    <Input
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Where are you?"
                      className="pl-11"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                    Your Story
                  </label>
                  <Textarea
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    placeholder="What made this moment special?"
                    className="mt-2 min-h-[160px]"
                    required
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm text-velvana-muted">
                    <input
                      type="checkbox"
                      name="isPublic"
                      checked={formData.isPublic}
                      onChange={handleChange}
                      className="rounded border-velvana-charcoal/20 text-velvana-green focus:ring-velvana-green"
                    />
                    Make this entry public
                  </label>
                </div>
                <div className="flex gap-4">
                  <VelvanaButton type="submit" disabled={submitting} icon>
                    {submitting ? "Saving..." : editingEntry ? "Update" : "Save Entry"}
                  </VelvanaButton>
                  <button type="button" onClick={resetForm} className="rounded-full border border-velvana-charcoal/20 px-6 py-3 text-sm transition-colors hover:border-velvana-charcoal">
                    Cancel
                  </button>
                </div>
                {error && <p className="text-sm text-destructive">{error}</p>}
              </form>
            </div>
          )}

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {entries.map((entry) => (
              <article
                key={entry.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-velvana-charcoal/5 bg-white transition-all duration-300 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={entry.images[0] || "/images/IMG-20260810-WA0000.jpg"}
                    alt={entry.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-velvana-charcoal/60 to-transparent" />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button
                      onClick={() => startEdit(entry)}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/30"
                    >
                      <Edit size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(entry.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-red-500"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-velvana-muted">
                    <MapPin size={12} />
                    {entry.location || "Unknown"}
                  </div>
                  <h3 className="mt-2 text-xl font-medium tracking-tight">{entry.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-velvana-muted">{entry.content}</p>
                  <p className="mt-4 text-xs text-velvana-muted">{new Date(entry.date).toLocaleDateString()}</p>
                </div>
              </article>
            ))}

            {!showForm && entries.length === 0 && (
              <div className="col-span-full text-center py-16">
                <p className="text-base text-velvana-muted">No journal entries yet. Start documenting your adventures!</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}