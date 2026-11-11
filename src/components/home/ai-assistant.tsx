
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Bot } from "lucide-react";
import { COMPANY } from "@/constants/company";

const suggestions = [
  "Plan a 5-day coastal escape",
  "Best time to visit Masai Mara",
  "Luxury safari recommendations",
  "Visa requirements for Tanzania",
];

const aiResponses: Record<string, string> = {
  "Plan a 5-day coastal escape": "A 5-day coastal escape sounds wonderful! I recommend starting in Diani Beach for 2 days of relaxation, then heading to Lamu for 3 days of culture and history. Would you like me to check availability and pricing?",
  "Best time to visit Masai Mara": "The best time to visit Masai Mara is July through October for the Great Migration. For fewer crowds and lush landscapes, January through March is excellent. Would you like me to suggest specific dates?",
  "Luxury safari recommendations": "For luxury safaris, I recommend our Wild Horizons and The African Wild packages. Both include 5-star bush camps, private guides, and exclusive game drives. Shall I check availability?",
  "Visa requirements for Tanzania": "Most nationalities can obtain a visa on arrival in Tanzania ($50 USD) or apply online via the e-visa portal. The East African Tourist Visa ($100) covers Kenya, Uganda, and Rwanda. Need help with your application?",
};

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
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; text: string }[]>([
    { role: "assistant", text: `Hi! I'm ${COMPANY.name}'s AI travel assistant. How can I help you plan your next escape?` },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (text?: string) => {
    const message = text || input;
    if (!message.trim()) return;

    setMessages((prev) => [...prev, { role: "user", text: message }]);
    setInput("");
    setIsTyping(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    const response = aiResponses[message] || `That's a great question! I'd love to help you with that. For detailed planning, I recommend reaching out to our team at ${COMPANY.email} or using the booking form. Is there something specific I can assist with?`;

    setMessages((prev) => [...prev, { role: "assistant", text: response }]);
    setIsTyping(false);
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
              className="flex h-[500px] w-[380px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-velvana-charcoal/5 bg-velvana-green px-6 py-4">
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
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`mb-4 ${msg.role === "user" ? "text-right" : "text-left"}`}
                  >
                    <div
                      className={`inline-block max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                        msg.role === "user"
                          ? "bg-velvana-green text-white"
                          : "bg-velvana-ivory text-velvana-charcoal"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isTyping && (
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
                    className="flex-1 rounded-full border border-velvana-charcoal/10 bg-transparent px-4 py-2.5 text-sm outline-none transition-colors focus:border-velvana-green focus:ring-2 focus:ring-velvana-green/20"
                  />
                  <button
                    type="submit"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-velvana-green text-white transition-colors hover:bg-velvana-green-dark"
                  >
                    <Send size={16} />
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-40 flex h-16 w-16 items-center justify-center rounded-full bg-velvana-green text-white shadow-2xl transition-all hover:scale-110 hover:bg-velvana-green-dark hover:shadow-velvana-green/30 ${
          isOpen ? "translate-y-0 opacity-100" : "translate-y-0 opacity-100"
        }`}
        aria-label="Open AI Assistant"
      >
        {isOpen ? <X size={28} /> : <Bot size={28} />}
      </button>
    </>
  );
}
