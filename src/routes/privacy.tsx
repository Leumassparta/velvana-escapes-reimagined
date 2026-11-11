import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Velvana Escapes" },
      { name: "description", content: "How Velvana Escapes collects, uses and protects your personal information." },
      { property: "og:title", content: "Privacy Policy | Velvana Escapes" },
      { property: "og:description", content: "How Velvana Escapes collects, uses and protects your personal information." },
    ],
  }),
  component: PrivacyPage,
});


function PrivacyPage() {
  return (
    <main id="main-content">
      <Navbar />

      <section className="bg-background py-24 text-foreground sm:py-32">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.4em] text-muted-foreground">
            Legal
          </p>
          <h1 className="mt-5 text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl">
            Privacy Policy
          </h1>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Last updated: August 2026
          </p>

          <div className="mt-12 space-y-8 text-sm leading-relaxed text-muted-foreground">
            <div>
              <h2 className="text-xl font-medium text-foreground">1. Information We Collect</h2>
              <p className="mt-3">
                We collect information you provide directly to us, such as your name,
                email address, phone number, and any details you share when making a
                booking inquiry or contacting us.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-medium text-foreground">2. How We Use Your Information</h2>
              <p className="mt-3">
                We use the information we collect to provide, maintain, and improve
                our services, communicate with you about your bookings, and send you
                updates and marketing communications (which you can opt out of at any
                time).
              </p>
            </div>
            <div>
              <h2 className="text-xl font-medium text-foreground">3. Data Sharing</h2>
              <p className="mt-3">
                We do not sell or rent your personal information. We may share your
                information with trusted partners who assist us in operating our
                website and conducting our business, subject to confidentiality
                obligations.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-medium text-foreground">4. Security</h2>
              <p className="mt-3">
                We implement appropriate technical and organisational measures to
                protect your personal information. However, no method of transmission
                over the Internet is 100% secure.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-medium text-foreground">5. Contact</h2>
              <p className="mt-3">
                If you have any questions about this Privacy Policy, please contact us
                at{" "}
                <a href="mailto:privacy@velvanaescapes.com" className="text-primary underline">
                  privacy@velvanaescapes.com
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
