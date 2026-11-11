
import { useCurrency } from "@/contexts/currency-context";
import { CURRENCY_OPTIONS, PAYMENT_CURRENCY_OPTIONS, CurrencyCode } from "@/lib/currency";

interface CurrencySelectorProps {
  variant?: "display" | "payment" | "both";
  className?: string;
  showLabel?: boolean;
}

export function CurrencySelector({
  variant = "display",
  className = "",
  showLabel = false,
}: CurrencySelectorProps) {
  const { displayCurrency, setDisplayCurrency, paymentCurrency, setPaymentCurrency, getPaymentInfo } = useCurrency();

  if (variant === "display") {
    return (
      <div className={`relative ${className}`}>
        {showLabel && (
          <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted mb-2">
            Display Currency
          </label>
        )}
        <select
          value={displayCurrency}
          onChange={(e) => setDisplayCurrency(e.target.value as CurrencyCode)}
          className="h-9 rounded-full border border-border bg-card px-3 text-xs font-medium text-foreground/70 outline-none transition-colors hover:border-foreground/20 cursor-pointer dark:bg-card dark:text-foreground/70"
        >
          {CURRENCY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-card text-foreground">
              {opt.shortLabel}
            </option>
          ))}
        </select>
      </div>
    );
  }

  if (variant === "payment") {
    const paymentInfo = getPaymentInfo();
    return (
      <div className={`relative ${className}`}>
        {showLabel && (
          <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted mb-2">
            Payment Currency
          </label>
        )}
        <select
          value={paymentCurrency}
          onChange={(e) => setPaymentCurrency(e.target.value as CurrencyCode)}
          className="h-9 rounded-full border border-border bg-card px-3 text-xs font-medium text-foreground/70 outline-none transition-colors hover:border-foreground/20 cursor-pointer dark:bg-card dark:text-foreground/70"
        >
          {PAYMENT_CURRENCY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-card text-foreground">
              {opt.shortLabel}
            </option>
          ))}
        </select>
        {!paymentInfo.isDirect && (
          <p className="mt-1 text-xs text-velvana-muted">
            Payments processed in {paymentInfo.symbol} {paymentInfo.currency}
          </p>
        )}
      </div>
    );
  }

  // Both variant
  return (
    <div className={`space-y-4 ${className}`}>
      <div>
        {showLabel && (
          <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted mb-2">
            Display Currency
          </label>
        )}
        <select
          value={displayCurrency}
          onChange={(e) => setDisplayCurrency(e.target.value as CurrencyCode)}
          className="h-10 w-full rounded-lg border border-border bg-card px-4 text-sm text-foreground outline-none transition-colors hover:border-foreground/20 cursor-pointer"
        >
          {CURRENCY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-card text-foreground">
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        {showLabel && (
          <label className="block text-xs uppercase tracking-[0.2em] text-velvana-muted mb-2">
            Payment Currency
          </label>
        )}
        <select
          value={paymentCurrency}
          onChange={(e) => setPaymentCurrency(e.target.value as CurrencyCode)}
          className="h-10 w-full rounded-lg border border-border bg-card px-4 text-sm text-foreground outline-none transition-colors hover:border-foreground/20 cursor-pointer"
        >
          {PAYMENT_CURRENCY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-card text-foreground">
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}