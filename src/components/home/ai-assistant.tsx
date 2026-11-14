
import { useState, useEffect, useRef } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import ReactMarkdown from "react-markdown";
import { AppLink } from "@/components/app-link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Bot, Square } from "lucide-react";
import { COMPANY } from "@/constants/company";

const suggestions = [
  "Plan a 5-day coastal escape",
  "Best time to visit Masai Mara",
  "Luxury safari recommendations",
  "Visa requirements for Tanzania",
];

function textOf(message: UIMessage) {
  return message.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
}

const GREETING = `Hi! I'm ${COMPANY.name}'s AI travel assistant. How can I help you plan your next escape?`;

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  // Links to "#ai-assistant" (home and services pages) open the assistant.
  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === "#ai-assistant") setIsOpen(true);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);
  const [input, setInput] = useState("");
  const [chatError, setChatError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { messages, sendMessage, status, stop } = useChat({
    transport: new DefaultChatTransport({ api: "/api/public/assistant" }),
    onError: (error) => {
      let text = error.message;
      try {
        const parsed = JSON.parse(text) as { error?: string };
        if (parsed.error) text = parsed.error;
      } catch {
        // not JSON
      }
      setChatError(text || "Sorry, something went wrong. Please try again.");
    },
  });
  const busy = status === "submitted" || status === "streaming";
  const lastMessage = messages[messages.length - 1];
  const waiting = busy && (!lastMessage || lastMessage.role === "user" || !textOf(lastMessage));

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, waiting]);

  const handleSend = (text?: string) => {
    const message = (text || input).trim();
    if (!message || busy) return;
    setChatError(null);
    setInput("");
    void sendMessage({ text: message });
  };

  return (
    <>
      <div
        className={`fixed bottom-24 right-6 z-40 transition-all duration-500 ${
          isOpen ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="flex h-[500px] w-[380px] flex-col overflow-hidden rounded-2xl bg-card shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-velvana-charcoal/5 bg-velvana-forest px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                    <Bot size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Velvana AI</p>
                    <p className="text-xs text-white/70">Always here to help</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-4">
                <div className="mb-4 text-left">
                  <div className="inline-block max-w-[85%] rounded-2xl bg-velvana-ivory px-4 py-3 text-sm text-velvana-charcoal">
                    {GREETING}
                  </div>
                </div>
                {messages.map((msg) => {
                  const text = textOf(msg);
                  if (!text) return null;
                  return (
                    <div key={msg.id} className={`mb-4 ${msg.role === "user" ? "text-right" : "text-left"}`}>
                      <div
                        className={`inline-block max-w-[85%] rounded-2xl px-4 py-3 text-left text-sm ${
                          msg.role === "user"
                            ? "whitespace-pre-wrap bg-velvana-forest text-white"
                            : "bg-velvana-ivory text-velvana-charcoal"
                        }`}
                      >
                        {msg.role === "user" ? (
                          text
                        ) : (
                          <div className="space-y-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5 [&_strong]:font-semibold">
                            <ReactMarkdown
                              components={{
                                a: ({ href, children }) =>
                                  href && href.startsWith("/") ? (
                                    <AppLink href={href} onClick={() => setIsOpen(false)} className="font-medium text-velvana-green underline underline-offset-2">
                                      {children}
                                    </AppLink>
                                  ) : (
                                    <a href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-velvana-green underline underline-offset-2">
                                      {children}
                                    </a>
                                  ),
                              }}
                            >
                              {text}
                            </ReactMarkdown>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
                {chatError && (
                  <div className="mb-4 text-left" role="alert">
                    <div className="inline-block max-w-[85%] rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                      {chatError}
                    </div>
                  </div>
                )}
                {waiting && (
                  <div className="mb-4 text-left">
                    <div className="inline-block rounded-2xl bg-velvana-ivory px-4 py-3 text-sm text-velvana-muted">
                      <span className="inline-flex gap-1">
                        <span className="h-2 w-2 animate-bounce rounded-full bg-velvana-muted [animation-delay:-0.3s]"></span>
                        <span className="h-2 w-2 animate-bounce rounded-full bg-velvana-muted [animation-delay:-0.15s]"></span>
                        <span className="h-2 w-2 animate-bounce rounded-full bg-velvana-muted"></span>
                      </span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="border-t border-velvana-charcoal/5 px-4 py-3">
                <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => handleSend(suggestion)}
                      disabled={busy}
                      className="whitespace-nowrap rounded-full border border-velvana-charcoal/10 px-3 py-1.5 text-xs text-velvana-muted transition-colors hover:border-velvana-green hover:text-velvana-green"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask me anything..."
                    maxLength={2000}
                    aria-label="Message the travel assistant"
                    className="flex-1 rounded-full border border-velvana-charcoal/10 bg-transparent px-4 py-2.5 text-sm outline-none transition-colors focus:border-velvana-green focus:ring-2 focus:ring-velvana-green/20"
                  />
                  {busy ? (
                    <button
                      type="button"
                      onClick={() => void stop()}
                      aria-label="Stop answer"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-velvana-forest text-white transition-colors hover:bg-velvana-forest-dark"
                    >
                      <Square size={14} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      aria-label="Send message"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-velvana-forest text-white transition-colors hover:bg-velvana-forest-dark"
                    >
                      <Send size={16} />
                    </button>
                  )}
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-40 flex h-16 w-16 items-center justify-center rounded-full bg-velvana-forest text-white shadow-2xl transition-all hover:scale-110 hover:bg-velvana-forest-dark hover:shadow-velvana-green/30 ${
          isOpen ? "translate-y-0 opacity-100" : "translate-y-0 opacity-100"
        }`}
        aria-label="Open AI Assistant"
      >
        {isOpen ? <X size={28} /> : <Bot size={28} />}
      </button>
    </>
  );
}
