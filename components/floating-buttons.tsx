"use client"

import { Phone, MessageCircle } from "lucide-react"

export function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <a
        href="https://api.whatsapp.com/send/?phone=5527995113355&text=Preciso+de+guincho+agora&type=phone_number&app_absent=0"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center shadow-lg shadow-green-600/30 transition-all hover:scale-110"
        aria-label="Chamar no WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </a>

      {/* Phone Button */}
      <a
        href="tel:5527995113355"
        className="w-14 h-14 bg-primary hover:bg-primary/90 rounded-full flex items-center justify-center shadow-lg shadow-primary/30 transition-all hover:scale-110"
        aria-label="Ligar agora"
      >
        <Phone className="w-7 h-7 text-primary-foreground" />
      </a>
    </div>
  )
}
