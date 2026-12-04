import { EMBLEM_URL } from "@/lib/media";

export function VelvanaLogo({
  className = "",
  iconOnly = false,
  light = false,
  size: sizeProp,
}: {
  className?: string;
  iconOnly?: boolean;
  light?: boolean;
  size?: number;
}) {
  const size = sizeProp ?? (iconOnly ? 48 : 40);
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative shrink-0 overflow-hidden rounded-full bg-velvana-forest ring-2 ring-white/25">
        <img
          src={EMBLEM_URL}
          alt="Velvana Escapes"
          width={size}
          height={size}
          style={{ width: size, height: size }}
          className="object-cover"
        />
      </div>

      {!iconOnly && (
        <div className="flex flex-col items-start">
          <span
            className={`text-base font-bold tracking-[0.25em] leading-none ${
              light ? "text-white" : "text-velvana-charcoal"
            }`}
          >
            VELVANA
          </span>
          <span
            className={`text-base font-bold tracking-[0.25em] leading-none mt-1 ${
              light ? "text-white/70" : "text-velvana-muted"
            }`}
          >
            ESCAPES
          </span>
        </div>
      )}
    </div>
  );
}
