import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { Image } from "@/components/media/image";
import { AppLink as Link } from "@/components/app-link";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";
import { getBlogPost } from "@/lib/catalog.functions";

const postQuery = (slug: string) =>
  queryOptions({ queryKey: ["blog-post", slug], queryFn: () => getBlogPost({ data: { slug } }) });

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(postQuery(params.slug)),
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} | Velvana Escapes` : "Story | Velvana Escapes";
    const description = loaderData?.excerpt ?? "Travel stories and guides from Velvana Escapes.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: BlogPostPage,
});

function BlogPostPage() {
  const { slug } = Route.useParams();
  const { data: post } = useSuspenseQuery(postQuery(slug));

  if (!post) {
    return (
      <main id="main-content">
        <Navbar />
        <section className="flex min-h-screen items-center justify-center bg-velvana-ivory">
          <div className="p-8 text-center">
            <h1 className="text-4xl font-medium">Story not found</h1>
            <Link href="/blog" className="mt-4 inline-flex items-center gap-2 text-velvana-green">
              <ArrowLeft size={16} /> Back to the journal
            </Link>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main id="main-content">
      <Navbar />
      <section className="relative min-h-[50vh] overflow-hidden bg-velvana-charcoal text-white">
        <div className="absolute inset-0">
          <Image src={post.image} alt={post.title} fill priority className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-velvana-charcoal/60" />
        <div className="relative z-10 mx-auto flex min-h-[50vh] max-w-4xl items-end px-6 pb-16 lg:px-8">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-velvana-gold">
              {post.category} · {new Date(post.date).toLocaleDateString()}
            </p>
            <h1 className="text-4xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl">{post.title}</h1>
          </div>
        </div>
      </section>
      <article className="bg-velvana-ivory py-20 text-velvana-charcoal">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <p className="text-lg leading-relaxed text-velvana-muted">{post.excerpt}</p>
          <div className="mt-10 whitespace-pre-line text-base leading-relaxed">{post.content}</div>
          <div className="mt-12 flex flex-wrap gap-4 text-sm">
            <Link href="/blog" className="inline-flex items-center gap-2 text-velvana-green">
              <ArrowLeft size={16} /> All stories
            </Link>
            {post.destination && (
              <Link href={`/destinations/${post.destination.slug}`} className="text-velvana-green underline">
                Explore {post.destination.name}
              </Link>
            )}
          </div>
        </div>
      </article>
      <Footer />
    </main>
  );
}
