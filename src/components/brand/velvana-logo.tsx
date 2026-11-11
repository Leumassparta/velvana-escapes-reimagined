import { EMBLEM_URL } from "@/lib/media";

export function VelvanaLogo({
  className = "",
  iconOnly = false,
  light = false,
}: {
  className?: string;
  iconOnly?: boolean;
  light?: boolean;
}) {
  const size = iconOnly ? 48 : 40;
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative overflow-hidden rounded-full">
        <img
          src={EMBLEM_URL}
          alt="Velvana Escapes"
          width={size}
          height={size}
          style={{ width: size, height: size }}
          className="object-contain"
        />
      </div>

      {!iconOnly && (
        <div className="flex flex-col items-start">
          <span
            className={`text-2xl font-bold tracking-[0.25em] leading-none ${
              light ? "text-white" : "text-velvana-charcoal"
            }`}
          >
            VELVANA
          </span>
          <span
            className={`text-[10px] tracking-[0.5em] leading-none mt-1 ml-[35%] ${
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
