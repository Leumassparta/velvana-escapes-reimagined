import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/media/image";
import { resolveMedia } from "@/lib/media";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/home/footer";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Velvana Escapes" },
      { name: "description", content: "Photos and films from Velvana escapes around the world." },
      { property: "og:title", content: "Gallery | Velvana Escapes" },
      { property: "og:description", content: "Photos and films from Velvana escapes around the world." },
    ],
  }),
  component: GalleryPage,
});


const photos = [
  { src: "/images/IMG-20260810-WA0000.jpg", alt: "Destination" },
  { src: "/images/IMG-20260810-WA0001.jpg", alt: "Coastal Escape" },
  { src: "/images/IMG-20260810-WA0002.jpg", alt: "Wild Horizons" },
  { src: "/images/IMG-20260810-WA0003.jpg", alt: "The African Wild" },
  { src: "/images/IMG-20260810-WA0004.jpg", alt: "Adventure" },
  { src: "/images/IMG-20260810-WA0005.jpg", alt: "Nature" },
  { src: "/images/IMG-20260810-WA0006.jpg", alt: "Culture" },
  { src: "/images/IMG-20260810-WA0002.jpg", alt: "Journey moment" },
  { src: "/images/IMG-20260810-WA0008.jpg", alt: "Booking moment" },
  { src: "/images/IMG-20260810-WA0009.jpg", alt: "Highland escape" },
  { src: "/images/IMG-20260810-WA0010.jpg", alt: "Island sanctuary" },
  { src: "/images/IMG-20260810-WA0011.jpg", alt: "Desert dunes" },
];

const videos = [
  { src: "/images/VID-20260810-WA0013.mp4", alt: "Velvana Escape video" },
  { src: "/images/VID-20260810-WA0014.mp4", alt: "Travel moment" },
  { src: "/images/VID-20260810-WA0015.mp4", alt: "Experience video" },
  { src: "/images/VID-20260810-WA0016.mp4", alt: "Destination video" },
];

const drone = [
  { src: "/images/IMG-20260810-WA0000.jpg", alt: "Aerial view" },
  { src: "/images/IMG-20260810-WA0002.jpg", alt: "Coastal aerial" },
  { src: "/images/IMG-20260810-WA0009.jpg", alt: "Highland aerial" },
  { src: "/images/IMG-20260810-WA0005.jpg", alt: "Savanna aerial" },
];

function GalleryPage() {
  return (
    <main id="main-content">
      <Navbar />

      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
              Gallery
            </p>
            <h1 className="mt-5 text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl">
              Moments captured.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-velvana-muted">
              A glimpse into the escapes, landscapes, and experiences that define
              the Velvana journey.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {photos.map((image, index) => (
              <div
                key={`${image.src}-${index}`}
                className="group relative aspect-square overflow-hidden rounded-2xl"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
              Videos
            </p>
            <h2 className="mt-5 text-3xl font-medium tracking-tight sm:text-4xl">
              See the journey.
            </h2>
            <p className="mt-4 text-base text-velvana-muted">
              Short films from our escapes around Kenya and beyond.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {videos.map((video) => (
              <div
                key={video.src}
                className="relative aspect-video overflow-hidden rounded-2xl"
              >
                <video
                  controls
                  className="h-full w-full object-cover"
                >
                  <source src={resolveMedia(video.src)} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-velvana-ivory py-24 text-velvana-charcoal sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">
              Drone Footage
            </p>
            <h2 className="mt-5 text-3xl font-medium tracking-tight sm:text-4xl">
              From above.
            </h2>
            <p className="mt-4 text-base text-velvana-muted">
              Stunning aerial perspectives of Kenya&apos;s most breathtaking landscapes.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {drone.map((image, index) => (
              <div
                key={`${image.src}-${index}`}
                className="group relative aspect-video overflow-hidden rounded-2xl"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
