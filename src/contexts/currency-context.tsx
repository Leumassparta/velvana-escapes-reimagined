import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import {
  CurrencyCode,
  CURRENCIES,
  BASE_CURRENCY,
  ExchangeRates,
  DEFAULT_EXCHANGE_RATES,
  convertCurrency,
  formatCurrency as formatCurrencyUtil,
  isPaymentCurrency,
} from "@/lib/currency";
import { getExchangeRates } from "@/lib/rates.functions";

interface CurrencyContextType {
  displayCurrency: CurrencyCode;
  setDisplayCurrency: (currency: CurrencyCode) => void;
  quotationCurrency: CurrencyCode;
  paymentCurrency: CurrencyCode;
  setPaymentCurrency: (currency: CurrencyCode) => void;
  exchangeRates: ExchangeRates;
  refreshRates: () => Promise<void>;
  convert: (amount: number, from: CurrencyCode, to: CurrencyCode) => number;
  formatDisplay: (amount: number, fromCurrency?: CurrencyCode) => string;
  formatQuotation: (amount: number) => string;
  formatPayment: (amount: number) => string;
  getPaymentInfo: () => {
    currency: CurrencyCode;
    symbol: string;
    name: string;
    isDirect: boolean;
  };
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

const STORAGE_KEY = "velvana-display-currency";
const PAYMENT_STORAGE_KEY = "velvana-payment-currency";

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [displayCurrency, setDisplayCurrencyState] = useState<CurrencyCode>(BASE_CURRENCY);

  const [paymentCurrency, setPaymentCurrencyState] = useState<CurrencyCode>(BASE_CURRENCY);

  // Restore saved choices after hydration so server and first client render match.
  useEffect(() => {
    try {
      const savedDisplay = localStorage.getItem(STORAGE_KEY) as CurrencyCode | null;
      if (savedDisplay && CURRENCIES[savedDisplay]) setDisplayCurrencyState(savedDisplay);
      const savedPayment = localStorage.getItem(PAYMENT_STORAGE_KEY) as CurrencyCode | null;
      if (savedPayment && CURRENCIES[savedPayment]) setPaymentCurrencyState(savedPayment);
    } catch {
      // localStorage not available
    }
  }, []);

  const [exchangeRates, setExchangeRates] = useState<ExchangeRates>(DEFAULT_EXCHANGE_RATES);

  const refreshRates = useCallback(async () => {
    try {
      const data = await getExchangeRates();
      setExchangeRates(data as ExchangeRates);
    } catch {
      // Use default rates on error
    }
  }, []);

  // Fetch exchange rates on mount
  useEffect(() => {
    void refreshRates();
  }, [refreshRates]);

  const setDisplayCurrency = useCallback((currency: CurrencyCode) => {
    setDisplayCurrencyState(currency);
    try {
      localStorage.setItem(STORAGE_KEY, currency);
    } catch {
      // localStorage not available
    }
  }, []);

  const setPaymentCurrency = useCallback((currency: CurrencyCode) => {
    setPaymentCurrencyState(currency);
    try {
      localStorage.setItem(PAYMENT_STORAGE_KEY, currency);
    } catch {
      // localStorage not available
    }
  }, []);

  const convert = useCallback(
    (amount: number, from: CurrencyCode, to: CurrencyCode) => {
      return convertCurrency(amount, from, to, exchangeRates);
    },
    [exchangeRates]
  );

  const formatDisplay = useCallback(
    (amount: number, fromCurrency: CurrencyCode = BASE_CURRENCY) => {
      const converted = convertCurrency(amount, fromCurrency, displayCurrency, exchangeRates);
      return formatCurrencyUtil(converted, displayCurrency);
    },
    [displayCurrency, exchangeRates]
  );

  const formatQuotation = useCallback(
    (amount: number) => {
      return formatCurrencyUtil(amount, BASE_CURRENCY);
    },
    []
  );

  const formatPayment = useCallback(
    (amount: number) => {
      return formatCurrencyUtil(amount, paymentCurrency);
    },
    [paymentCurrency]
  );

  const getPaymentInfo = useCallback(() => {
    const currency = CURRENCIES[paymentCurrency];
    return {
      currency: paymentCurrency,
      symbol: currency.symbol,
      name: currency.name,
      isDirect: isPaymentCurrency(paymentCurrency),
    };
  }, [paymentCurrency]);

  const value: CurrencyContextType = {
    displayCurrency,
    setDisplayCurrency,
    quotationCurrency: BASE_CURRENCY,
    paymentCurrency,
    setPaymentCurrency,
    exchangeRates,
    refreshRates,
    convert,
    formatDisplay,
    formatQuotation,
    formatPayment,
    getPaymentInfo,
  };

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}