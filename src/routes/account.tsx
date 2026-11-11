import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { BookOpen, Briefcase, Crown, Eye, EyeOff, Lock, LogOut, Mail, User } from "lucide-react";
import { toast } from "sonner";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { AppLink } from "@/components/app-link";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { useAuth, userDisplayName } from "@/hooks/use-auth";

const searchSchema = z.object({ redirect: z.string().optional() });

export const Route = createFileRoute("/account")({
  validateSearch: (search) => searchSchema.parse(search),
  head: () => ({
    meta: [
      { title: "Your Account | Velvana Escapes" },
      { name: "description", content: "Sign in to manage your Velvana bookings, journal and loyalty points." },
      { property: "og:title", content: "Your Account | Velvana Escapes" },
      { property: "og:description", content: "Sign in to manage your Velvana bookings, journal and loyalty points." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AccountPage,
});

/** Only same-site paths are allowed as post-sign-in destinations. */
function safeRedirect(target: string | undefined) {
  if (!target) return "/account";
  try {
    const url = new URL(target, "http://local");
    if (url.origin !== "http://local" && typeof window !== "undefined" && url.origin !== window.location.origin) {
      return "/account";
    }
    const path = url.pathname + url.search + url.hash;
    return path.startsWith("/") && !path.startsWith("//") ? path : "/account";
  } catch {
    return "/account";
  }
}

const inputClass =
  "h-12 w-full rounded-lg border border-velvana-charcoal/10 bg-transparent pl-11 pr-4 text-sm outline-none transition-colors focus:border-velvana-green focus:ring-2 focus:ring-velvana-green/20";

type Mode = "login" | "signup" | "forgot";

function AccountPage() {
  const { user, loading } = useAuth();
  const { redirect } = Route.useSearch();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    const pending = sessionStorage.getItem("velvana-post-auth");
    sessionStorage.removeItem("velvana-post-auth");
    const target = redirect ?? pending ?? undefined;
    if (target) void navigate({ to: safeRedirect(target) as never, replace: true });
  }, [user, redirect, navigate]);

  return (
    <main id="main-content" className="min-h-screen">
      <Navbar />
      <section className="flex min-h-[80vh] items-center justify-center bg-velvana-ivory py-24 pt-32">
        <div className="w-full max-w-md px-6">
          {loading ? (
            <div className="flex justify-center">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-velvana-green border-t-transparent" />
            </div>
          ) : user ? (
            <SignedInPanel />
          ) : (
            <AuthForm redirect={redirect} />
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}

function SignedInPanel() {
  const { user, signOut } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (!user) return;
    void supabase.rpc("has_role", { _user_id: user.id, _role: "admin" }).then(({ data }) => setIsAdmin(Boolean(data)));
  }, [user]);

  const links = [
    { href: "/journal", label: "Travel Journal", icon: BookOpen },
    { href: "/loyalty", label: "Loyalty Programme", icon: Crown },
    ...(isAdmin ? [{ href: "/corporate", label: "Corporate Dashboard", icon: Briefcase }] : []),
  ];

  return (
    <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-8 shadow-sm">
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-velvana-green/10">
          <User size={28} className="text-velvana-green" />
        </div>
        <h1 className="mt-4 text-3xl font-medium tracking-tight text-velvana-charcoal">
          {userDisplayName(user) || "Welcome back"}
        </h1>
        <p className="mt-2 text-sm text-velvana-muted">{user?.email}</p>
      </div>
      <div className="mt-8 space-y-3">
        {links.map(({ href, label, icon: Icon }) => (
          <AppLink
            key={href}
            href={href}
            className="flex items-center gap-3 rounded-xl border border-velvana-charcoal/5 px-5 py-4 text-sm font-medium text-velvana-charcoal transition-colors hover:border-velvana-green"
          >
            <Icon size={18} className="text-velvana-green" />
            {label}
          </AppLink>
        ))}
      </div>
      <button
        onClick={() => void signOut()}
        className="mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-full border border-velvana-charcoal/20 text-sm font-medium text-velvana-charcoal transition-colors hover:border-velvana-charcoal"
      >
        <LogOut size={16} />
        Sign out
      </button>
    </div>
  );
}

function AuthForm({ redirect }: { redirect?: string | undefined }) {
  const [mode, setMode] = useState<Mode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    const email = formData.email.trim();
    if (!email) {
      toast.error("Please enter your email.");
      return;
    }

    setSubmitting(true);
    try {
      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setNotice("Check your inbox — we've sent a link to verify your email and choose a new password.");
        return;
      }
      if (formData.password.length < 8) throw new Error("Password must be at least 8 characters.");
      if (mode === "signup") {
        if (formData.password !== formData.confirmPassword) throw new Error("Passwords do not match.");
        const { data, error } = await supabase.auth.signUp({
          email,
          password: formData.password,
          options: { emailRedirectTo: window.location.origin, data: { name: formData.name.trim() || undefined } },
        });
        if (error) throw error;
        if (!data.session) {
          setNotice("Almost there — check your inbox to confirm your email, then sign in.");
          setMode("login");
        }
        return;
      }
      const { error } = await supabase.auth.signInWithPassword({ email, password: formData.password });
      if (error) throw error;
      toast.success("Welcome back!");
      if (redirect) void navigate({ to: safeRedirect(redirect) as never, replace: true });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    if (redirect) sessionStorage.setItem("velvana-post-auth", safeRedirect(redirect));
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin + "/account" });
    if (result.error) {
      toast.error("Google sign-in failed. Please try again.");
      return;
    }
    if (result.redirected) return;
    const next = sessionStorage.getItem("velvana-post-auth");
    sessionStorage.removeItem("velvana-post-auth");
    if (next) void navigate({ to: next as never, replace: true });
  };

  const title = mode === "login" ? "Welcome back" : mode === "signup" ? "Create account" : "Reset password";
  const subtitle =
    mode === "login"
      ? "Sign in to manage your bookings and favourites."
      : mode === "signup"
        ? "Join Velvana to start planning your escapes."
        : "Enter your email and we'll send you a link to set a new password.";

  return (
    <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-8 shadow-sm">
      <div className="text-center">
        <h1 className="text-3xl font-medium tracking-tight text-velvana-charcoal">{title}</h1>
        <p className="mt-2 text-sm text-velvana-muted">{subtitle}</p>
      </div>

      {notice && (
        <p className="mt-6 rounded-lg bg-velvana-green/10 px-4 py-3 text-sm text-velvana-green">{notice}</p>
      )}

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        {mode === "signup" && (
          <div>
            <label htmlFor="name" className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
              Full Name
            </label>
            <div className="relative mt-2">
              <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-velvana-muted" />
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={inputClass}
                placeholder="Your name"
              />
            </div>
          </div>
        )}
        <div>
          <label htmlFor="email" className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
            Email
          </label>
          <div className="relative mt-2">
            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-velvana-muted" />
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={inputClass}
              placeholder="you@example.com"
            />
          </div>
        </div>
        {mode !== "forgot" && (
          <div>
            <label htmlFor="password" className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
              Password
            </label>
            <div className="relative mt-2">
              <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-velvana-muted" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className={`${inputClass} pr-12`}
                placeholder="••••••••"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-velvana-muted hover:text-velvana-charcoal"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
        )}
        {mode === "signup" && (
          <div>
            <label htmlFor="confirm" className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
              Confirm Password
            </label>
            <div className="relative mt-2">
              <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-velvana-muted" />
              <input
                id="confirm"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="new-password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className={inputClass}
                placeholder="••••••••"
              />
            </div>
          </div>
        )}
        {mode === "login" && (
          <div className="-mt-2 text-right">
            <button
              type="button"
              onClick={() => setMode("forgot")}
              className="text-xs text-velvana-green hover:text-velvana-green-dark"
            >
              Forgot password? First visit since our new site?
            </button>
          </div>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="h-12 w-full rounded-full bg-velvana-green text-sm font-medium text-white transition-all hover:bg-velvana-green-dark hover:shadow-lg disabled:opacity-60"
        >
          {submitting
            ? "Please wait..."
            : mode === "login"
              ? "Sign in"
              : mode === "signup"
                ? "Create account"
                : "Send reset link"}
        </button>
      </form>

      {mode !== "forgot" && (
        <>
          <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-velvana-muted">
            <span className="h-px flex-1 bg-velvana-charcoal/10" />
            or
            <span className="h-px flex-1 bg-velvana-charcoal/10" />
          </div>
          <button
            type="button"
            onClick={() => void handleGoogle()}
            className="flex h-12 w-full items-center justify-center gap-3 rounded-full border border-velvana-charcoal/15 text-sm font-medium text-velvana-charcoal transition-colors hover:border-velvana-charcoal"
          >
            <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
              <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/>
              <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
              <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
              <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/>
            </svg>
            Continue with Google
          </button>
        </>
      )}

      <div className="mt-6 text-center">
        <button
          onClick={() => {
            setNotice(null);
            setMode(mode === "login" ? "signup" : "login");
          }}
          className="text-sm text-velvana-green hover:text-velvana-green-dark"
        >
          {mode === "login" ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
        </button>
      </div>
    </div>
  );
}
