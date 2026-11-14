import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import { toast } from "sonner";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Set a New Password | Velvana Escapes" },
      { name: "description", content: "Choose a new password for your Velvana Escapes account." },
      { property: "og:title", content: "Set a New Password | Velvana Escapes" },
      { property: "og:description", content: "Choose a new password for your Velvana Escapes account." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const isRecovery = window.location.hash.includes("type=recovery");
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" || (session && isRecovery)) setReady(true);
    });
    void supabase.auth.getSession().then(({ data: s }) => {
      if (s.session) setReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirm) {
      toast.error("Passwords do not match.");
      return;
    }
    setSaving(true);
    const { error } = await supabase.auth.updateUser({ password });
    setSaving(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Your new password is set.");
    void navigate({ to: "/account", replace: true });
  };

  const inputClass =
    "h-12 w-full rounded-lg border border-velvana-charcoal/10 bg-transparent pl-11 pr-4 text-sm outline-none transition-colors focus:border-velvana-green focus:ring-2 focus:ring-velvana-green/20";

  return (
    <main id="main-content" className="min-h-screen">
      <Navbar />
      <section className="flex min-h-[80vh] items-center justify-center bg-velvana-ivory py-24 pt-32">
        <div className="w-full max-w-md px-6">
          <div className="rounded-2xl border border-velvana-charcoal/5 bg-card p-8 shadow-sm">
            <h1 className="text-center text-3xl font-medium tracking-tight text-velvana-charcoal">Set a new password</h1>
            {!ready ? (
              <p className="mt-4 text-center text-sm text-velvana-muted">
                Open this page from the link in your email to choose a new password.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                {[
                  { id: "new-password", label: "New Password", value: password, set: setPassword },
                  { id: "confirm-password", label: "Confirm Password", value: confirm, set: setConfirm },
                ].map((f) => (
                  <div key={f.id}>
                    <label htmlFor={f.id} className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                      {f.label}
                    </label>
                    <div className="relative mt-2">
                      <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-velvana-muted" />
                      <input
                        id={f.id}
                        type="password"
                        required
                        autoComplete="new-password"
                        value={f.value}
                        onChange={(e) => f.set(e.target.value)}
                        className={inputClass}
                        placeholder="••••••••"
                      />
                    </div>
                  </div>
                ))}
                <button
                  type="submit"
                  disabled={saving}
                  className="h-12 w-full rounded-full bg-velvana-forest text-sm font-medium text-white transition-all hover:bg-velvana-forest-dark disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save password"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
