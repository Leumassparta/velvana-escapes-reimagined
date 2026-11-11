import { User } from "lucide-react";
import { AppLink } from "@/components/app-link";
import { useAuth } from "@/hooks/use-auth";

export function AccountButton({
  light = false,
  mobile = false,
  onNavigate,
}: {
  light?: boolean;
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const { user } = useAuth();
  const label = user ? "My account" : "Sign in";

  if (mobile) {
    return (
      <AppLink
        href="/account"
        onClick={onNavigate}
        className="mt-5 flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3.5 text-center text-sm font-medium text-white/90"
      >
        <User size={16} />
        {label}
      </AppLink>
    );
  }

  return (
    <AppLink
      href="/account"
      aria-label={label}
      title={label}
      className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
        light
          ? "text-white/80 hover:bg-white/10 hover:text-white"
          : "text-velvana-charcoal/70 hover:bg-velvana-green/5 hover:text-velvana-charcoal"
      } ${user ? "ring-1 ring-velvana-gold/60" : ""}`}
    >
      <User size={18} />
    </AppLink>
  );
}
