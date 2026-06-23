import { MessageCircle } from "lucide-react"
import { whatsappLink } from "@/lib/site"

export function WhatsappFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent-orange text-accent-orange-foreground shadow-lg transition-all hover:scale-105 hover:brightness-110"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-accent-orange/40" />
    </a>
  )
}
