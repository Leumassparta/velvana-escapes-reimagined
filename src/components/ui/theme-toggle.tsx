import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

/** `light` = sitting on a dark photo/header, so use white icons in both themes. */
export function ThemeToggle({ light = false }: { light?: boolean }) {
  const { setTheme, resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
        light
          ? "text-white/80 hover:bg-white/10 hover:text-white"
          : "text-velvana-charcoal/70 hover:bg-velvana-green/5 hover:text-velvana-charcoal"
      }`}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
