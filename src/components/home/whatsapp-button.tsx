
import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/constants/company";

export function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const phoneNumber = COMPANY.phone.replace(/[^0-9]/g, "");
  const message = encodeURIComponent(
    "Hi Velvana! I'm interested in booking an escape. Can you help me?"
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <div
      className={`fixed bottom-6 left-6 z-40 transition-all duration-500 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-16 w-16 items-center justify-center rounded-full bg-whatsapp text-white shadow-2xl transition-all hover:scale-110 hover:bg-whatsapp-dark hover:shadow-whatsapp/30"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}
