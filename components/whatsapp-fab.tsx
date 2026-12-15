import { MessageCircle } from "lucide-react";

const message = encodeURIComponent("Hello Brar Buffet & Dhaba, I would like to know more about your buffet and dining options.");

export default function WhatsAppFab() {
  return (
    <a
      className="whatsapp-fab"
      href={`https://wa.me/919876512117?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Brar Buffet & Dhaba on WhatsApp"
      title="WhatsApp"
    >
      <MessageCircle size={23} strokeWidth={2} />
    </a>
  );
}
