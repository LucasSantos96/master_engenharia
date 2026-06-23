import { MessageCircle, Phone } from "lucide-react"
import { whatsappLink, site } from "@/lib/site"

export function CtaBand() {
  return (
    <section className="bg-primary py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-balance text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
          Precisa de suporte técnico especializado para seu condomínio?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-primary-foreground/80">
          Solicite uma avaliação e receba orientação profissional.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-orange px-7 py-3.5 text-base font-semibold text-accent-orange-foreground shadow-lg transition-all hover:brightness-110"
          >
            <MessageCircle className="h-5 w-5" />
            Falar no WhatsApp
          </a>
          <a
            href={`tel:+${site.whatsapp}`}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/15"
          >
            <Phone className="h-5 w-5" />
            {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  )
}
