import { createOpenAI } from "@ai-sdk/openai";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { createLovableAiGatewayRunIdFetch, getLovableAiGatewayRunId, withLovableAiGatewayRunIdHeader } from "./run-id";
import { createPublicSupabase } from "@/lib/supabase-public";
import { DESTINATIONS } from "@/constants/destinations";
import { COMPANY } from "@/constants/company";

/**
 * Velvana's on-site travel assistant. Answers from the live catalogue (escapes, experiences,
 * destinations) plus company facts, and steers visitors to the booking and contact pages.
 */

const GATEWAY_URL = "https://ai.gateway.lovable.dev/v1";
const MODEL = "openai/gpt-6-astra";
const MAX_MESSAGES = 30;
const MAX_TEXT = 2000;

function json(status: number, error: string) {
  return new Response(JSON.stringify({ error }), { status, headers: { "Content-Type": "application/json" } });
}

function messageText(message: UIMessage) {
  return message.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
}

async function catalogContext() {
  const sb = createPublicSupabase();
  const [escapes, experiences, destinations] = await Promise.all([
    sb
      .from("escapes")
      .select("name, slug, tagline, short_description, duration, price_from, price_currency, price_basis, accommodation_standard, best_time, continent:continents(name), destination:destinations(name)")
      .order("sort_order")
      .limit(60),
    sb
      .from("experiences")
      .select("name, slug, category, short_description, duration, price_from, price_currency, destination:destinations(name)")
      .order("sort_order")
      .limit(60),
    sb.from("destinations").select("name, slug, country, short_description").order("sort_order").limit(60),
  ]);
  const lines: string[] = [];
  for (const e of escapes.data ?? []) {
    lines.push(
      `- Escape "${e.name}" (/escape/${e.slug}): ${e.tagline ?? e.short_description ?? ""} | ${e.duration} | from ${e.price_currency} ${e.price_from} ${e.price_basis} | ${e.accommodation_standard}${e.best_time ? ` | best time: ${e.best_time}` : ""}${e.destination?.name ? ` | ${e.destination.name}` : ""}${e.continent?.name ? `, ${e.continent.name}` : ""}`,
    );
  }
  for (const x of experiences.data ?? []) {
    lines.push(
      `- Experience "${x.name}" (/experience/${x.slug}): ${x.category}${x.duration ? ` | ${x.duration}` : ""}${x.price_from ? ` | from ${x.price_currency} ${x.price_from}` : ""}${x.destination?.name ? ` | ${x.destination.name}` : ""} ${x.short_description ?? ""}`,
    );
  }
  for (const d of destinations.data ?? []) {
    lines.push(`- Destination "${d.name}" (/destinations/${d.slug}), ${d.country}: ${d.short_description ?? ""}`);
  }
  if (!destinations.data?.length) {
    for (const d of DESTINATIONS) {
      const slug = d.name.toLowerCase().replace(/\s+/g, "-");
      lines.push(`- Destination "${d.name}" (/destinations/${slug}), ${d.country}: ${d.description} | ${d.duration} | ${d.price} | highlights: ${d.highlights.join(", ")}`);
    }
  }
  return lines.join("\n");
}

function instructions(catalog: string) {
  return `You are Velvana AI, the friendly travel assistant on the ${COMPANY.name} website ("${COMPANY.tagline}"). ${COMPANY.name} is a premium travel company based in ${COMPANY.address} that curates escapes, safaris and experiences around the world.

Help visitors pick and plan trips. Be warm, elegant and concise (2–5 short sentences or a short list). Use Markdown sparingly.

Only recommend trips from the catalogue below and quote prices exactly as listed ("from ..."). Never invent trips, prices, availability, discounts or policies. If something isn't listed, say the team can tailor it.
For visas, flights, hotels and travel insurance, give general guidance only and say official requirements can change; point to /visa-assistance, /flights, /hotels or /travel-insurance where the team can help.
When a visitor is ready to book or wants a quote, link to /booking (you may add ?escape=<escape name>). For anything else, offer /contact, email ${COMPANY.email} or WhatsApp ${COMPANY.phone}.
Use site links as Markdown links with relative paths, e.g. [Wild Horizons](/escape/wild-horizons).

Catalogue:
${catalog || "(No catalogue entries are published yet — suggest contacting the team for tailored trips.)"}`;
}

export async function handleAssistant(request: Request) {
  const apiKey = process.env["LOVABLE_API_KEY"];
  if (!apiKey) return json(500, "The assistant isn't configured yet.");

  let messages: UIMessage[];
  try {
    const body = (await request.json()) as { messages?: unknown };
    if (!Array.isArray(body.messages) || body.messages.length === 0) return json(400, "No message received.");
    messages = (body.messages as UIMessage[]).slice(-MAX_MESSAGES);
  } catch {
    return json(400, "Invalid request.");
  }
  for (const m of messages) {
    if ((m.role !== "user" && m.role !== "assistant") || !Array.isArray(m.parts)) return json(400, "Invalid message.");
    if (messageText(m).length > MAX_TEXT) return json(400, "That message is too long — please keep it under 2,000 characters.");
  }

  let catalog = "";
  try {
    catalog = await catalogContext();
  } catch (error) {
    console.error("Assistant catalogue load failed:", error);
  }

  const runIdFetch = createLovableAiGatewayRunIdFetch(getLovableAiGatewayRunId(request));
  const provider = createOpenAI({
    baseURL: GATEWAY_URL,
    apiKey,
    headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    fetch: runIdFetch.fetch,
  });

  const result = streamText({
    model: provider.responses(MODEL),
    instructions: instructions(catalog),
    messages: await convertToModelMessages(messages),
    abortSignal: request.signal,
    providerOptions: {
      openai: { store: false, forceReasoning: true, reasoningEffort: "low" },
    },
    onError: ({ error }) => console.error("Assistant stream error:", error),
  });

  return withLovableAiGatewayRunIdHeader(
    result.toUIMessageStreamResponse({
      originalMessages: messages,
      onError: (error) => {
        const status = (error as { statusCode?: number })?.statusCode;
        if (status === 429) return "I'm getting a lot of questions right now — please try again in a moment.";
        if (status === 402 || status === 403) return "The assistant is temporarily unavailable. Please contact our team directly.";
        return "Sorry, something went wrong. Please try again or contact our team.";
      },
    }),
    runIdFetch,
  );
}
