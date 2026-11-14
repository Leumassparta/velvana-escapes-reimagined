import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Star, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { AppLink } from "@/components/app-link";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const labelClass = "block text-xs uppercase tracking-[0.2em] text-velvana-muted";

type Target = { value: string; label: string };

/** Members write reviews here; they appear on the site once the team approves them. */
export function ReviewForm() {
  const { user, loading } = useAuth();
  const [targets, setTargets] = useState<Target[]>([]);
  const [target, setTarget] = useState("general");
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!user) return;
    void Promise.all([
      supabase.from("escapes").select("id, name").order("name"),
      supabase.from("experiences").select("id, name").order("name"),
      supabase.from("destinations").select("id, name").order("name"),
    ]).then(([escapes, experiences, destinations]) => {
      setTargets([
        ...(escapes.data ?? []).map((e) => ({ value: `escape:${e.id}`, label: `Escape · ${e.name}` })),
        ...(experiences.data ?? []).map((e) => ({ value: `experience:${e.id}`, label: `Experience · ${e.name}` })),
        ...(destinations.data ?? []).map((d) => ({ value: `destination:${d.id}`, label: `Destination · ${d.name}` })),
      ]);
    });
  }, [user]);

  if (loading) return null;

  if (!user) {
    return (
      <div className="text-center">
        <AppLink
          href="/account?redirect=/reviews"
          className="inline-flex items-center gap-3 rounded-full bg-velvana-forest px-8 py-4 text-sm font-medium text-white transition-all hover:bg-velvana-forest-dark hover:shadow-lg"
        >
          Sign in to write your own story
        </AppLink>
      </div>
    );
  }

  if (sent) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-3 rounded-2xl bg-card p-8 text-center" role="status">
        <CheckCircle2 size={36} className="text-velvana-green" />
        <p className="text-xl font-medium">Thank you for sharing your story!</p>
        <p className="text-sm text-velvana-muted">Your review will appear here once our team has approved it.</p>
      </div>
    );
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (content.trim().length < 10) {
      toast.error("Please write at least a sentence about your trip.");
      return;
    }
    const [type, id] = target.split(":");
    setBusy(true);
    const { error } = await supabase.from("reviews").insert({
      user_id: user.id,
      rating,
      title: title.trim() || null,
      content: content.trim(),
      escape_id: type === "escape" ? id! : null,
      experience_id: type === "experience" ? id! : null,
      destination_id: type === "destination" ? id! : null,
    });
    setBusy(false);
    if (error) {
      toast.error(error.code === "23505" ? "You've already reviewed this trip." : "Couldn't send your review. Please try again.");
      return;
    }
    setSent(true);
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-2xl rounded-2xl border border-velvana-charcoal/5 bg-card p-8 text-left shadow-sm">
      <h2 className="text-2xl font-medium tracking-tight">Write your own story</h2>
      <p className="mt-2 text-sm text-velvana-muted">Reviews appear on the site once our team has approved them.</p>
      <div className="mt-6 grid gap-5">
        <div>
          <label htmlFor="review-target" className={labelClass}>What are you reviewing?</label>
          <select
            id="review-target"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="mt-2 h-12 w-full rounded-lg border border-velvana-charcoal/10 bg-transparent px-4 text-sm outline-none focus:border-velvana-green focus:ring-2 focus:ring-velvana-green/20"
          >
            <option value="general">My Velvana experience overall</option>
            {targets.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>
        <div>
          <p className={labelClass} id="review-rating-label">Rating</p>
          <div className="mt-2 flex gap-1" role="radiogroup" aria-labelledby="review-rating-label">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={rating === n}
                aria-label={`${n} star${n === 1 ? "" : "s"}`}
                onClick={() => setRating(n)}
                className="p-1"
              >
                <Star size={26} className={n <= rating ? "fill-velvana-gold text-velvana-gold" : "text-velvana-charcoal/20"} />
              </button>
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="review-title" className={labelClass}>Title</label>
          <Input id="review-title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} className="mt-2 h-12" />
        </div>
        <div>
          <label htmlFor="review-content" className={labelClass}>Your story *</label>
          <Textarea id="review-content" value={content} onChange={(e) => setContent(e.target.value)} maxLength={3000} rows={5} className="mt-2" />
        </div>
        <button
          type="submit"
          disabled={busy}
          className="rounded-full bg-velvana-forest px-8 py-4 text-sm font-medium text-white transition-all hover:bg-velvana-forest-dark disabled:opacity-50"
        >
          {busy ? "Sending..." : "Submit review"}
        </button>
      </div>
    </form>
  );
}
