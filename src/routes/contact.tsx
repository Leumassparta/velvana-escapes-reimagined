import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { submitContact } from "@/lib/forms.functions";
import { useState } from "react";
import { Image } from "@/components/media/image";
import { ArrowRight, Phone, Mail, MapPin, Clock } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { COMPANY } from "@/constants/company";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { VelvanaButton } from "@/components/ui/velvana-button";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Velvana Escapes" },
      { name: "description", content: "Talk to the Velvana team about your next escape \u2014 by email, phone or WhatsApp." },
      { property: "og:title", content: "Contact | Velvana Escapes" },
      { property: "og:description", content: "Talk to the Velvana team about your next escape \u2014 by email, phone or WhatsApp." },
    ],
  }),
  component: ContactPage,
});


const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  subject: z.string().min(2, "Please enter a subject"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;

function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const sendContact = useServerFn(submitContact);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (_data: ContactForm) => {
    setIsSubmitting(true);
    try {
      await sendContact({ data: _data });
      toast.success("Message sent! We'll get back to you within 24 hours.");
      reset();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to send message");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main id="main-content">
      <Navbar />

      <section className="relative min-h-[60vh] overflow-hidden bg-velvana-charcoal text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/IMG-20260810-WA0005.jpg"
            alt="Contact Velvana Escapes"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-velvana-charcoal/60" />
        <div className="relative z-10 mx-auto flex min-h-[60vh] max-w-7xl items-end px-6 pb-20 lg:px-8 lg:pb-24">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
              Contact us
            </p>
            <h1 className="text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Let&apos;s start
              <br />
              <span className="text-white/60">a conversation.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
              Tell us about your dream escape. We&apos;ll help bring it to life.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
                Get in touch
              </h2>
              <p className="mt-4 text-base leading-relaxed text-velvana-muted">
                Have a question or ready to plan your escape? Reach out and our
                team will respond within 24 hours.
              </p>

              <div className="mt-10 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-velvana-green/10">
                    <Phone size={20} className="text-velvana-green" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Phone / WhatsApp</p>
                    <a
                      href="tel:+254792404738"
                      className="text-sm text-velvana-green hover:text-velvana-green-dark"
                    >
                      +254 792 404 738
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-velvana-green/10">
                    <Mail size={20} className="text-velvana-green" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Email</p>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="text-sm text-velvana-green hover:text-velvana-green-dark"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-velvana-green/10">
                    <MapPin size={20} className="text-velvana-green" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Location</p>
                    <p className="text-sm text-velvana-muted">
                      {COMPANY.address}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-velvana-green/10">
                    <Clock size={20} className="text-velvana-green" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Hours</p>
                    <p className="text-sm text-velvana-muted">
                      Monday – Friday: 8:00 AM – 6:00 PM EAT
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <a
                  href={`https://wa.me/${COMPANY.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Hi Velvana! I'm interested in booking an escape.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full bg-green-600 px-8 py-4 text-sm font-medium text-white transition-all hover:bg-green-700 hover:shadow-lg"
                >
                  Chat on WhatsApp
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-velvana-charcoal/5 bg-white p-8">
              <h3 className="text-xl font-medium">Send us a message</h3>
              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                      Name
                    </label>
                    <Input
                      {...register("name")}
                      placeholder="Your name"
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
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                    Subject
                  </label>
                  <Input
                    {...register("subject")}
                    placeholder="Escape inquiry"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-destructive">{errors.subject.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted">
                    Message
                  </label>
                  <Textarea
                    {...register("message")}
                    placeholder="Tell us about your ideal escape..."
                    className="min-h-[160px]"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>
                  )}
                </div>
                <VelvanaButton
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send message"}
                </VelvanaButton>
              </form>
            </div>
          </div>

          {/* Google Maps */}
          <div className="mt-16">
            <h3 className="text-xl font-medium">Find us</h3>
            <div className="mt-6 overflow-hidden rounded-2xl border border-velvana-charcoal/5">
              <iframe
                title="Velvana Escapes Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.099704701677!2d36.8219!3d-1.2921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f11702b7d7b5b%3A0xf3c7e1c5a5b6d7e8!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2ske!4v1690000000000"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}