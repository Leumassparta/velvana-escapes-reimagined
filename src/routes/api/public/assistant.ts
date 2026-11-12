import { createFileRoute } from "@tanstack/react-router";
import { handleAssistant } from "@/lib/ai/assistant.server";

// Public: the travel assistant is open to all site visitors. Input size is capped in the handler.
export const Route = createFileRoute("/api/public/assistant")({
  server: { handlers: { POST: ({ request }) => handleAssistant(request) } },
});
