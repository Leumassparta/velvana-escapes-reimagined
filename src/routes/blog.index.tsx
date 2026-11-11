import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Travel Journal & Blog | Velvana Escapes" },
      { name: "description", content: "Travel stories, guides and insider tips from the Velvana Escapes team." },
      { property: "og:title", content: "Travel Journal & Blog | Velvana Escapes" },
      { property: "og:description", content: "Travel stories, guides and insider tips from the Velvana Escapes team." },
    ],
  }),
  component: BlogPage,
});


const posts = [
  {
    title: "Why slow travel is the new luxury",
    date: "Aug 2026",
    category: "Travel Stories",
    image: "/images/IMG-20260810-WA0005.jpg",
    excerpt:
      "In a world obsessed with ticking boxes, the real luxury is taking your time.",
    href: "#",
  },
  {
    title: "A weekend on the Kenyan coast",
    date: "Jul 2026",
    category: "Destination Guides",
    image: "/images/IMG-20260810-WA0001.jpg",
    excerpt:
      "Dhow cruises, Swahili spice routes, and the slow rhythm of the Indian Ocean.",
    href: "#",
  },
  {
    title: "What to pack for an African safari",
    date: "Jun 2026",
    category: "Travel Tips",
    image: "/images/IMG-20260810-WA0002.jpg",
    excerpt:
      "Light layers, neutral tones, and the one item you never knew you needed.",
    href: "#",
  },
  {
    title: "The best time to visit the Masai Mara",
    date: "May 2026",
    category: "Destination Guides",
    image: "/images/IMG-20260810-WA0003.jpg",
    excerpt:
      "From the Great Migration to green season secrets — when to plan your safari.",
    href: "#",
  },
  {
    title: "A photographer&apos;s guide to Lamu",
    date: "Apr 2026",
    category: "Travel Stories",
    image: "/images/IMG-20260810-WA0010.jpg",
    excerpt:
      "Narrow streets, ancient doorways, and golden light that lasts all afternoon.",
    href: "#",
  },
  {
    title: "Top 10 luxury camps in Kenya",
    date: "Mar 2026",
    category: "Travel Tips",
    image: "/images/IMG-20260810-WA0002.jpg",
    excerpt:
      "From fly-in camps to private conservancies — the ultimate guide to sleeping under the stars in style.",
    href: "#",
  },
];

function BlogPage() {
  return (
    <main id="main-content">
      <Navbar />

      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
              Journal
            </p>
            <h1 className="mt-5 text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl">
              Stories from the road.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-velvana-muted">
              Travel stories, guides, and insights from the Velvana team.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-velvana-charcoal/5 bg-white transition-all duration-300 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-velvana-muted">
                    <span className="text-velvana-gold">{post.category}</span>
                    <span>·</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-medium tracking-tight">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-velvana-muted">
                    {post.excerpt}
                  </p>
                  <Link
                    href={post.href}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-velvana-green transition-colors hover:text-velvana-green-dark"
                  >
                    Read article
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-velvana-muted">
              More articles coming soon. Follow us for daily inspiration.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
