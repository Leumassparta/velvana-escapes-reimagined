
import { useState } from "react";
import { toast } from "sonner";
import { useServerFn } from "@tanstack/react-start";
import { subscribeNewsletter } from "@/lib/forms.functions";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const subscribe = useServerFn(subscribeNewsletter);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setIsSubmitting(true);
    try {
      const result = await subscribe({ data: { email } });
      toast.success(result.message);
      setEmail("");
    } catch {
      toast.error("Failed to subscribe. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-velvana-green py-24 text-white sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
            Stay inspired.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/70">
            Sign up for our newsletter and receive curated travel stories,
            exclusive escape offers, and insider guides — straight to your inbox.
          </p>
          <form
            onSubmit={onSubmit}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="h-14 rounded-full bg-white/10 px-6 text-sm text-white outline-none ring-1 ring-white/20 backdrop-blur-sm transition-all placeholder:text-white/50 focus:bg-white/20 focus:ring-white/40 sm:w-80"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="h-14 rounded-full bg-white px-8 text-sm font-medium text-velvana-green transition-all hover:bg-white/90 disabled:opacity-60"
            >
              {isSubmitting ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
