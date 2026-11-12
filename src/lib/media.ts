import a0 from "@/assets/images/IMG-20260810-WA0000.jpg.asset.json";
import a1 from "@/assets/images/IMG-20260810-WA0001.jpg.asset.json";
import a2 from "@/assets/images/IMG-20260810-WA0002.jpg.asset.json";
import a3 from "@/assets/images/IMG-20260810-WA0003.jpg.asset.json";
import a4 from "@/assets/images/IMG-20260810-WA0004.jpg.asset.json";
import a5 from "@/assets/images/IMG-20260810-WA0005.jpg.asset.json";
import a6 from "@/assets/images/IMG-20260810-WA0006.jpg.asset.json";
import a7 from "@/assets/images/IMG-20260810-WA0008.jpg.asset.json";
import a8 from "@/assets/images/IMG-20260810-WA0009.jpg.asset.json";
import a9 from "@/assets/images/IMG-20260810-WA0010.jpg.asset.json";
import a10 from "@/assets/images/IMG-20260810-WA0011.jpg.asset.json";
import a11 from "@/assets/images/IMG-20260810-WA0012.jpg.asset.json";
import a12 from "@/assets/images/VID-20260810-WA0013.mp4.asset.json";
import a13 from "@/assets/images/VID-20260810-WA0014.mp4.asset.json";
import a14 from "@/assets/images/VID-20260810-WA0015.mp4.asset.json";
import a15 from "@/assets/images/VID-20260810-WA0016.mp4.asset.json";
import a16 from "@/assets/images/pexels-cara-denison-886614634-34638990.jpg.asset.json";
import a17 from "@/assets/images/pexels-pixabay-221385.jpg.asset.json";
import a18 from "@/assets/images/pexels-razone-gn-598584859-26926327.jpg.asset.json";
import emblem from "@/assets/velvana-emblem.png.asset.json";

/**
 * The original site served media from /public/images/*. Those files now live on the asset CDN.
 * Pages and database rows still reference the original "/images/..." paths; resolve them here.
 */
const MEDIA: Record<string, string> = {
  "/images/IMG-20260810-WA0000.jpg": a0.url,
  "/images/IMG-20260810-WA0001.jpg": a1.url,
  "/images/IMG-20260810-WA0002.jpg": a2.url,
  "/images/IMG-20260810-WA0003.jpg": a3.url,
  "/images/IMG-20260810-WA0004.jpg": a4.url,
  "/images/IMG-20260810-WA0005.jpg": a5.url,
  "/images/IMG-20260810-WA0006.jpg": a6.url,
  "/images/IMG-20260810-WA0008.jpg": a7.url,
  "/images/IMG-20260810-WA0009.jpg": a8.url,
  "/images/IMG-20260810-WA0010.jpg": a9.url,
  "/images/IMG-20260810-WA0011.jpg": a10.url,
  "/images/IMG-20260810-WA0012.jpg": a11.url,
  "/images/VID-20260810-WA0013.mp4": a12.url,
  "/images/VID-20260810-WA0014.mp4": a13.url,
  "/images/VID-20260810-WA0015.mp4": a14.url,
  "/images/VID-20260810-WA0016.mp4": a15.url,
  "/images/pexels-cara-denison-886614634-34638990.jpg": a16.url,
  "/images/pexels-pixabay-221385.jpg": a17.url,
  "/images/pexels-razone-gn-598584859-26926327.jpg": a18.url,
};

export const EMBLEM_URL = emblem.url;

export function resolveMedia(src: string | null | undefined, fallback = "/images/IMG-20260810-WA0000.jpg"): string {
  const value = src || fallback;
  if (/^(https?:|data:|blob:)/.test(value)) return value;
  const key = value.startsWith("/") ? value : `/${value}`;
  return MEDIA[key] ?? MEDIA[decodeURI(key)] ?? value;
}

/** Site photos an admin can pick for catalogue items (original "/images/..." paths). */
export const PHOTO_LIBRARY = Object.keys(MEDIA).filter((key) => key.endsWith(".jpg"));
