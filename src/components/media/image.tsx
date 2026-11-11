import type { ImgHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { resolveMedia } from "@/lib/media";

type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string | null | undefined;
  alt: string;
  /** Fill the nearest positioned parent (absolute, full size). */
  fill?: boolean;
  /** Load eagerly with high priority (hero images). */
  priority?: boolean;
  sizes?: string;
};

/** Plain <img> that resolves original "/images/..." paths to their hosted URLs. */
export function Image({ src, alt, fill, priority, className, ...rest }: ImageProps) {
  return (
    <img
      src={resolveMedia(src)}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={cn(fill && "absolute inset-0 h-full w-full", className)}
      {...rest}
    />
  );
}
