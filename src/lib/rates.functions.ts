import { createServerFn } from "@tanstack/react-start";
import { DEFAULT_EXCHANGE_RATES } from "@/lib/currency";

/** Live USD exchange rates (exchangerate-api.com) with built-in fallback rates. */
export const getExchangeRates = createServerFn({ method: "GET" }).handler(async () => {
  const apiKey = process.env["EXCHANGE_RATE_API_KEY"];
  if (apiKey) {
    try {
      const res = await fetch(`https://v6.exchangerate-api.com/v6/${apiKey}/latest/USD`);
      if (res.ok) {
        const data = (await res.json()) as { result?: string; conversion_rates?: Record<string, number> };
        if (data.result === "success" && data.conversion_rates) {
          return {
            base: "USD",
            rates: data.conversion_rates,
            timestamp: Date.now(),
            source: "exchangerate-api.com",
          };
        }
      } else {
        console.error("Exchange rate fetch failed:", res.status, await res.text());
      }
    } catch (error) {
      console.error("Exchange rate fetch error:", error);
    }
  }
  return { ...DEFAULT_EXCHANGE_RATES, timestamp: Date.now() };
});
