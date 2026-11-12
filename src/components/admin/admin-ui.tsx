import type { ReactNode } from "react";

export const fieldLabel = "block text-xs uppercase tracking-[0.2em] text-velvana-muted";
export const selectClass =
  "h-10 w-full rounded-lg border border-velvana-charcoal/10 bg-white px-3 text-sm outline-none focus:border-velvana-green focus:ring-2 focus:ring-velvana-green/20";

export function formatDate(value: string | null | undefined, withTime = false) {
  if (!value) return "—";
  const d = new Date(value);
  return withTime
    ? d.toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
    : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function formatUsd(amount: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);
}

const TONES: Record<string, string> = {
  new: "bg-velvana-gold/15 text-velvana-charcoal",
  pending: "bg-velvana-gold/15 text-velvana-charcoal",
  in_progress: "bg-velvana-green/10 text-velvana-green",
  confirmed: "bg-velvana-green text-white",
  approved: "bg-velvana-green text-white",
  completed: "bg-velvana-charcoal text-white",
  closed: "bg-velvana-charcoal/10 text-velvana-muted",
  cancelled: "bg-destructive/10 text-destructive",
  rejected: "bg-destructive/10 text-destructive",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize ${TONES[status] ?? "bg-velvana-ivory text-velvana-charcoal"}`}>
      {status.replace("_", " ")}
    </span>
  );
}

export function AdminCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-velvana-charcoal/5 bg-white p-6 shadow-sm ${className}`}>{children}</div>;
}

export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-velvana-charcoal/15 bg-white/60 p-10 text-center text-sm text-velvana-muted">
      {children}
    </div>
  );
}

export function PageTitle({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="text-3xl font-medium tracking-tight text-velvana-charcoal">{title}</h2>
        {description && <p className="mt-2 text-sm text-velvana-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function FilterChips<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string; count?: number }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="mb-6 flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
            value === o.value
              ? "bg-velvana-green text-white"
              : "border border-velvana-charcoal/10 bg-white text-velvana-charcoal/70 hover:border-velvana-green hover:text-velvana-green"
          }`}
        >
          {o.label}
          {o.count !== undefined && <span className="ml-1.5 opacity-70">{o.count}</span>}
        </button>
      ))}
    </div>
  );
}
