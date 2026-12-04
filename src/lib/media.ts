/**
 * Original site media lives in /public/images (photos + videos) and the emblem in
 * /public/logos. Pages and database rows still reference the original "/images/..."
 * paths, and Vite serves public/ at the site root, so resolveMedia only normalises
 * the path instead of remapping it to a (now unreachable) asset CDN.
 */

const IMAGE_PATHS = [
  "/images/IMG-20260810-WA0000.jpg",
  "/images/IMG-20260810-WA0001.jpg",
  "/images/IMG-20260810-WA0002.jpg",
  "/images/IMG-20260810-WA0003.jpg",
  "/images/IMG-20260810-WA0004.jpg",
  "/images/IMG-20260810-WA0005.jpg",
  "/images/IMG-20260810-WA0006.jpg",
  "/images/IMG-20260810-WA0008.jpg",
  "/images/IMG-20260810-WA0009.jpg",
  "/images/IMG-20260810-WA0010.jpg",
  "/images/IMG-20260810-WA0011.jpg",
  "/images/IMG-20260810-WA0012.jpg",
  "/images/VID-20260810-WA0013.mp4",
  "/images/VID-20260810-WA0014.mp4",
  "/images/VID-20260810-WA0015.mp4",
  "/images/VID-20260810-WA0016.mp4",
  "/images/pexels-cara-denison-886614634-34638990.jpg",
  "/images/pexels-pixabay-221385.jpg",
  "/images/pexels-razone-gn-598584859-26926327.jpg",
] as const;

export const EMBLEM_URL = "/logos/Metallic%20Gold%20Winged%20V%20Emblem.png";

export function resolveMedia(
  src: string | null | undefined,
  fallback = "/images/IMG-20260810-WA0000.jpg",
): string {
  const value = src || fallback;
  if (/^(https?:|data:|blob:)/.test(value)) return value;
  return value.startsWith("/") ? value : `/${value}`;
}

/** Site photos an admin can pick for catalogue items (original "/images/..." paths). */
export const PHOTO_LIBRARY = IMAGE_PATHS.filter((path) => path.endsWith(".jpg"));
