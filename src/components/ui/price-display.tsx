
import { useCurrency } from "@/contexts/currency-context";
import { CurrencyCode } from "@/lib/currency";

interface PriceDisplayProps {
  amount: number;
  currency?: CurrencyCode;
  showOriginal?: boolean;
  className?: string;
}

export function PriceDisplay({
  amount,
  currency = "USD",
  showOriginal = false,
  className = "",
}: PriceDisplayProps) {
  const { formatDisplay, formatQuotation, displayCurrency } = useCurrency();

  const displayAmount = formatDisplay(amount, currency);

  return (
    <span className={className}>
      {displayAmount}
      {showOriginal && displayCurrency !== currency && (
        <span className="ml-1 text-xs text-velvana-muted">
          ({formatQuotation(amount)})
        </span>
      )}
    </span>
  );
}

interface PriceRangeProps {
  from: number;
  to?: number;
  currency?: CurrencyCode;
  className?: string;
}

export function PriceRange({
  from,
  to,
  currency = "USD",
  className = "",
}: PriceRangeProps) {
  const { formatDisplay } = useCurrency();

  const fromDisplay = formatDisplay(from, currency);
  const toDisplay = to ? formatDisplay(to, currency) : null;

  return (
    <span className={className}>
      {toDisplay ? `${fromDisplay} - ${toDisplay}` : `From ${fromDisplay}`}
    </span>
  );
}