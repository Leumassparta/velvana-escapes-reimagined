// Currency types and utilities for Velvana Escapes
// Supports display currency, quotation currency, and payment currency

export type CurrencyCode = "KES" | "USD" | "EUR" | "GBP" | "TZS" | "UGX" | "ZAR" | "AED" | "INR" | "CNY";

export interface Currency {
  code: CurrencyCode;
  symbol: string;
  name: string;
  locale: string;
  decimals: number;
  isPaymentCurrency: boolean; // Can be used for actual payment processing
}

export const CURRENCIES: Record<CurrencyCode, Currency> = {
  KES: { code: "KES", symbol: "KSh", name: "Kenyan Shilling", locale: "en-KE", decimals: 0, isPaymentCurrency: false },
  USD: { code: "USD", symbol: "$", name: "US Dollar", locale: "en-US", decimals: 2, isPaymentCurrency: true },
  EUR: { code: "EUR", symbol: "€", name: "Euro", locale: "en-EU", decimals: 2, isPaymentCurrency: true },
  GBP: { code: "GBP", symbol: "£", name: "British Pound", locale: "en-GB", decimals: 2, isPaymentCurrency: true },
  TZS: { code: "TZS", symbol: "TSh", name: "Tanzanian Shilling", locale: "en-TZ", decimals: 0, isPaymentCurrency: false },
  UGX: { code: "UGX", symbol: "USh", name: "Ugandan Shilling", locale: "en-UG", decimals: 0, isPaymentCurrency: false },
  ZAR: { code: "ZAR", symbol: "R", name: "South African Rand", locale: "en-ZA", decimals: 2, isPaymentCurrency: true },
  AED: { code: "AED", symbol: "د.إ", name: "UAE Dirham", locale: "en-AE", decimals: 2, isPaymentCurrency: true },
  INR: { code: "INR", symbol: "₹", name: "Indian Rupee", locale: "en-IN", decimals: 2, isPaymentCurrency: true },
  CNY: { code: "CNY", symbol: "¥", name: "Chinese Yuan", locale: "en-CN", decimals: 2, isPaymentCurrency: true },
};

// Base currency for all internal pricing (quotation currency)
export const BASE_CURRENCY: CurrencyCode = "USD";

// Payment currencies supported by Stripe
export const PAYMENT_CURRENCIES: CurrencyCode[] = ["USD", "EUR", "GBP", "ZAR", "AED", "INR", "CNY"];

// Display currencies (all supported)
export const DISPLAY_CURRENCIES: CurrencyCode[] = Object.keys(CURRENCIES) as CurrencyCode[];

export interface ExchangeRates {
  base: CurrencyCode;
  rates: Record<CurrencyCode, number>;
  timestamp: number;
  source: string;
}

// Default exchange rates (fallback when API is unavailable)
// These should be updated regularly via the exchange rate API
export const DEFAULT_EXCHANGE_RATES: ExchangeRates = {
  base: "USD",
  rates: {
    KES: 129.5,
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    TZS: 2650,
    UGX: 3750,
    ZAR: 18.5,
    AED: 3.67,
    INR: 83.5,
    CNY: 7.24,
  },
  timestamp: Date.now(),
  source: "fallback",
};

// Get exchange rate from base currency to target currency
export function getExchangeRate(
  rates: ExchangeRates,
  from: CurrencyCode,
  to: CurrencyCode
): number {
  if (from === to) return 1;
  if (from === rates.base) {
    return rates.rates[to] || 1;
  }
  if (to === rates.base) {
    return 1 / (rates.rates[from] || 1);
  }
  // Cross-rate calculation
  const fromRate = rates.rates[from] || 1;
  const toRate = rates.rates[to] || 1;
  return toRate / fromRate;
}

// Convert amount from one currency to another
export function convertCurrency(
  amount: number,
  from: CurrencyCode,
  to: CurrencyCode,
  rates: ExchangeRates
): number {
  const rate = getExchangeRate(rates, from, to);
  const decimals = CURRENCIES[to].decimals;
  return Math.round(amount * rate * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

// Format amount in a specific currency
export function formatCurrency(
  amount: number,
  currency: CurrencyCode,
  options?: {
    showSymbol?: boolean;
    showCode?: boolean;
    compact?: boolean;
  }
): string {
  const { showSymbol = true, showCode = false, compact = false } = options || {};
  const currencyInfo = CURRENCIES[currency];

  if (compact && Math.abs(amount) >= 1000) {
    const compactAmount = amount >= 1000000
      ? (amount / 1000000).toFixed(1) + "M"
      : (amount / 1000).toFixed(1) + "K";
    return showSymbol ? `${currencyInfo.symbol}${compactAmount}` : `${compactAmount} ${currency}`;
  }

  const formatted = new Intl.NumberFormat(currencyInfo.locale, {
    style: "currency",
    currency: currency,
    minimumFractionDigits: currencyInfo.decimals,
    maximumFractionDigits: currencyInfo.decimals,
  }).format(amount);

  if (showCode && !showSymbol) {
    return `${formatted} ${currency}`;
  }

  return formatted;
}

// Format amount with currency symbol prefix (simpler format)
export function formatPrice(
  amount: number,
  currency: CurrencyCode
): string {
  const currencyInfo = CURRENCIES[currency];
  const formatted = new Intl.NumberFormat(currencyInfo.locale, {
    minimumFractionDigits: currencyInfo.decimals,
    maximumFractionDigits: currencyInfo.decimals,
  }).format(amount);

  return `${currencyInfo.symbol} ${formatted}`;
}

// Get the best payment currency for a given display currency
export function getPaymentCurrency(displayCurrency: CurrencyCode): CurrencyCode {
  if (PAYMENT_CURRENCIES.includes(displayCurrency)) {
    return displayCurrency;
  }
  return BASE_CURRENCY; // Default to USD for non-payment currencies
}

// Check if a currency supports direct payment
export function isPaymentCurrency(currency: CurrencyCode): boolean {
  return PAYMENT_CURRENCIES.includes(currency);
}

// Currency display names for UI
export const CURRENCY_OPTIONS = DISPLAY_CURRENCIES.map((code) => ({
  value: code,
  label: `${CURRENCIES[code].symbol} ${code} - ${CURRENCIES[code].name}`,
  shortLabel: `${CURRENCIES[code].symbol} ${code}`,
}));

// Payment currency options (for actual charging)
export const PAYMENT_CURRENCY_OPTIONS = PAYMENT_CURRENCIES.map((code) => ({
  value: code,
  label: `${CURRENCIES[code].symbol} ${code} - ${CURRENCIES[code].name}`,
  shortLabel: `${CURRENCIES[code].symbol} ${code}`,
}));