import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service | Velvana Escapes" },
      { name: "description", content: "The terms and conditions for booking with Velvana Escapes." },
      { property: "og:title", content: "Terms of Service | Velvana Escapes" },
      { property: "og:description", content: "The terms and conditions for booking with Velvana Escapes." },
    ],
  }),
  component: TermsPage,
});


function TermsPage() {
  return (
    <main id="main-content">
      <Navbar />

      <section className="bg-background py-24 text-foreground sm:py-32">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.4em] text-muted-foreground">
            Legal
          </p>
          <h1 className="mt-5 text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl">
            Terms of Service
          </h1>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Last updated: August 2026
          </p>

          <div className="mt-12 space-y-8 text-sm leading-relaxed text-muted-foreground">
            <div>
              <h2 className="text-xl font-medium text-foreground">1. Acceptance of Terms</h2>
              <p className="mt-3">
                By accessing or using our services, you agree to be bound by these
                Terms of Service. If you do not agree with any part of these terms,
                you may not use our services.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-medium text-foreground">2. Booking & Payments</h2>
              <p className="mt-3">
                All bookings are subject to availability and confirmation by Velvana
                Escapes. A deposit may be required to secure your booking. Full
                payment terms will be provided at the time of booking confirmation.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-medium text-foreground">3. Cancellations & Refunds</h2>
              <p className="mt-3">
                Cancellation policies vary by experience and will be clearly
                communicated during the booking process. Refunds, where applicable,
                are subject to our cancellation policy.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-medium text-foreground">4. Limitation of Liability</h2>
              <p className="mt-3">
                Velvana Escapes acts as an intermediary between travellers and
                third-party service providers. We are not liable for any injury,
                loss, or damage arising from the acts or omissions of these
                third-party providers.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-medium text-foreground">5. Changes to Terms</h2>
              <p className="mt-3">
                We reserve the right to modify these terms at any time. Continued use
                of our services following any changes indicates your acceptance of the
                new terms.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-medium text-foreground">6. Contact</h2>
              <p className="mt-3">
                For questions about these Terms, please contact us at{" "}
                <a href="mailto:legal@velvanaescapes.com" className="text-primary underline">
                  legal@velvanaescapes.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
