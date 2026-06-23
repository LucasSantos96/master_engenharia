import Image from "next/image"
import { ArrowRight, MessageCircle, ShieldCheck, Building2, FileCheck2, Users } from "lucide-react"
import { whatsappLink } from "@/lib/site"

const metrics = [
  { icon: Building2, value: "+450", label: "Condomínios atendidos" },
  { icon: FileCheck2, value: "+1.200", label: "Laudos técnicos emitidos" },
  { icon: ShieldCheck, value: "15 anos", label: "De experiência técnica" },
  { icon: Users, value: "98%", label: "Síndicos satisfeitos" },
]

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-primary">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-engenharia.png"
          alt="Engenheiro civil inspecionando um edifício condominial moderno"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/50" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-32 sm:px-6 lg:px-8 lg:pb-24 lg:pt-44">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur">
            <ShieldCheck className="h-4 w-4 text-accent-orange" />
            Engenharia diagnóstica e condominial
          </span>

          <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Segurança, valorização e conformidade para o seu condomínio.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/85">
            Soluções completas em engenharia condominial com laudos, inspeções,
            fiscalização de obras e assessoria técnica especializada.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-orange px-7 py-3.5 text-base font-semibold text-accent-orange-foreground shadow-lg transition-all hover:brightness-110 hover:shadow-xl"
            >
              <MessageCircle className="h-5 w-5" />
              Solicitar Orçamento
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/15"
            >
              Conheça os serviços
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Metrics */}
        <div className="mt-14 grid grid-cols-2 gap-4 lg:mt-20 lg:grid-cols-4">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-white/15 bg-white/10 p-5 backdrop-blur-md"
            >
              <m.icon className="h-7 w-7 text-accent-orange" />
              <p className="mt-3 text-2xl font-bold text-white lg:text-3xl">{m.value}</p>
              <p className="mt-1 text-sm leading-snug text-white/75">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
