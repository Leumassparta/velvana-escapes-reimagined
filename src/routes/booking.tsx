import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { ArrowLeft } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { submitBooking } from "@/lib/forms.functions";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { VelvanaButton } from "@/components/ui/velvana-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const bookingSearch = z.object({
  escape: z.string().optional(),
  destination: z.string().optional(),
  experience: z.string().optional(),
  payment: z.string().optional(),
});

export const Route = createFileRoute("/booking")({
  validateSearch: (search) => bookingSearch.parse(search),
  head: () => ({
    meta: [
      { title: "Book an Escape | Velvana Escapes" },
      { name: "description", content: "Tell us about your dream escape and we will confirm availability within 24 hours." },
      { property: "og:title", content: "Book an Escape | Velvana Escapes" },
      { property: "og:description", content: "Tell us about your dream escape and we will confirm availability within 24 hours." },
    ],
  }),
  component: BookingPage,
});


const bookingSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  escape: z.string().optional(),
  destination: z.string().optional(),
  experience: z.string().optional(),
  date: z.string().optional(),
  travelers: z.string().optional(),
  message: z.string().optional(),
  privacy: z.boolean().refine((val) => val === true, "You must accept the privacy notice"),
});

type BookingForm = z.infer<typeof bookingSchema>;

const escapeOptions = [
  "Coastal Escape — Kenya Coast",
  "Wild Horizons — Kenya",
  "The African Wild — Safari Experience",
  "Highland Escape — Kenya Highlands",
  "Island Sanctuary — Lamu Archipelago",
  "Desert & Dunes — Northern Kenya",
];

function BookingPage() {
  const search = Route.useSearch();
  const searchParams = {
    get: (key: "escape" | "destination" | "experience") => search[key] ?? null,
  };
  const sendBooking = useServerFn(submitBooking);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<BookingForm>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      escape: searchParams.get("escape") || "",
      destination: searchParams.get("destination") || "",
      experience: searchParams.get("experience") || "",
      privacy: false,
    },
  });

  useEffect(() => {
    const escape = searchParams.get("escape");
    const destination = searchParams.get("destination");
    const experience = searchParams.get("experience");
    if (escape) setValue("escape", escape);
    if (destination) setValue("destination", destination);
    if (experience) setValue("experience", experience);
  }, [search.escape, search.destination, search.experience, setValue]);

  const onSubmit = async (data: BookingForm) => {
    setIsSubmitting(true);
    try {
      const { privacy: _privacy, ...fields } = data;
      const escape = fields.escape || fields.experience || fields.destination || "General enquiry";
      await sendBooking({ data: { ...fields, escape } });
      toast.success("Booking inquiry received! We'll confirm availability within 24 hours.");
      reset();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to submit booking");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contextLabel = searchParams.get("escape")
    ? `Escape: ${searchParams.get("escape")}`
    : searchParams.get("experience")
      ? `Experience: ${searchParams.get("experience")}`
      : searchParams.get("destination")
        ? `Destination: ${searchParams.get("destination")}`
        : null;

  return (
    <main id="main-content">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[60vh] overflow-hidden bg-velvana-charcoal text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/IMG-20260810-WA0008.jpg"
            alt="Book your escape"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-velvana-charcoal/60" />
        <div className="relative z-10 mx-auto flex min-h-[60vh] max-w-7xl items-end px-6 pb-20 lg:px-8 lg:pb-24">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
              Book an Escape
            </p>
            <h1 className="text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Somewhere
              <br />
              <span className="text-white/60">worth going.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
              Tell us where you want to go, how you want to feel, and we&apos;ll help
              create the journey around it.
            </p>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            {contextLabel && (
              <div className="mb-8 rounded-2xl border border-velvana-green/20 bg-velvana-green/5 p-4">
                <p className="text-sm font-medium text-velvana-green">
                  {contextLabel}
                </p>
                <p className="text-xs text-velvana-muted mt-1">
                  This will be included in your enquiry.
                </p>
              </div>
            )}

            <div className="grid gap-8">
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                    Full Name
                  </label>
                  <Input
                    {...register("name")}
                    placeholder="Your name"
                    className="mt-2"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                    Email
                  </label>
                  <Input
                    {...register("email")}
                    type="email"
                    placeholder="you@example.com"
                    className="mt-2"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                    Phone
                  </label>
                  <Input
                    {...register("phone")}
                    placeholder="+254 712 345 678"
                    className="mt-2"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                    Preferred Escape
                  </label>
                  <select
                    {...register("escape")}
                    className="mt-2 h-10 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus:border-ring focus:ring-3 focus:ring-ring/50"
                  >
                    <option value="">Select an escape</option>
                    {escapeOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                    Preferred Date
                  </label>
                  <Input
                    {...register("date")}
                    type="date"
                    className="mt-2"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                    Number of Travelers
                  </label>
                  <Input
                    {...register("travelers")}
                    type="number"
                    min="1"
                    placeholder="1"
                    className="mt-2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                  Special Requests
                </label>
                <Textarea
                  {...register("message")}
                  placeholder="Any dietary requirements, accessibility needs, or special occasions..."
                  className="mt-2 min-h-[160px]"
                />
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  {...register("privacy")}
                  className="mt-1 rounded border-velvana-charcoal/20 text-velvana-green focus:ring-velvana-green"
                />
                <label className="text-sm text-velvana-muted">
                  I have read the privacy notice and agree to Velvana using my details to respond to this enquiry.
                </label>
              </div>
              {errors.privacy && (
                <p className="text-xs text-destructive">{errors.privacy.message}</p>
              )}

              <div className="flex flex-wrap gap-4">
                <VelvanaButton
                  type="submit"
                  onClick={handleSubmit(onSubmit)}
                  disabled={isSubmitting}
                  icon
                >
                  {isSubmitting ? "Submitting..." : "Send my Escape request"}
                </VelvanaButton>
                <Link
                  href="/escapes"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm transition-colors hover:border-foreground"
                >
                  <ArrowLeft size={16} />
                  Browse Escapes
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}