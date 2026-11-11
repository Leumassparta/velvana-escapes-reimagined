import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { PAYMENT_CURRENCIES } from "@/lib/currency";

/*
 * Stripe Checkout deposit session, ported from the original /api/stripe/create-checkout.
 * Uses the business's own Stripe account (STRIPE_SECRET_KEY).
 */

const STRIPE_API = "https://api.stripe.com/v1";

async function stripeRequest(path: string, params: URLSearchParams) {
  const key = process.env["STRIPE_SECRET_KEY"];
  if (!key) throw new Error("Payments are not set up yet");
  const res = await fetch(`${STRIPE_API}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params,
  });
  const body = (await res.json()) as Record<string, unknown>;
  if (!res.ok) {
    console.error(`Stripe ${path} failed [${res.status}]:`, JSON.stringify(body));
    throw new Error("Failed to create payment session");
  }
  return body;
}

const checkoutSchema = z.object({
  amount: z.number().positive("Invalid amount").max(1_000_000),
  currency: z.enum(PAYMENT_CURRENCIES as [string, ...string[]]),
  escape: z.string().trim().min(1).max(200),
  customerEmail: z.string().trim().email().max(320),
  customerName: z.string().trim().min(1).max(200),
  metadata: z.record(z.string().max(100), z.string().max(500)).optional(),
});

export const createCheckoutSession = createServerFn({ method: "POST" })
  .inputValidator((input: z.input<typeof checkoutSchema>) => checkoutSchema.parse(input))
  .handler(async ({ data }) => {
    const origin = new URL(getRequest().url).origin;

    const customerParams = new URLSearchParams({
      email: data.customerEmail,
      name: data.customerName,
      "metadata[type]": "booking_inquiry",
    });
    const customer = await stripeRequest("/customers", customerParams);

    const params = new URLSearchParams({
      customer: String(customer["id"]),
      mode: "payment",
      "line_items[0][quantity]": "1",
      "line_items[0][price_data][currency]": data.currency.toLowerCase(),
      "line_items[0][price_data][unit_amount]": String(Math.round(data.amount * 100)),
      "line_items[0][price_data][product_data][name]": `Booking Deposit: ${data.escape}`,
      "line_items[0][price_data][product_data][description]": `Deposit for ${data.escape} booking`,
      success_url: `${origin}/booking?payment=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/booking?payment=cancelled`,
      "metadata[escapeName]": data.escape,
      "metadata[customerName]": data.customerName,
      "metadata[customerEmail]": data.customerEmail,
    });
    for (const [k, v] of Object.entries(data.metadata ?? {})) params.set(`metadata[${k}]`, v);

    const session = await stripeRequest("/checkout/sessions", params);
    return { sessionId: String(session["id"]), url: String(session["url"]) };
  });
