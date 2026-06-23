import Image from "next/image"
import { CheckCircle2, Award, Target } from "lucide-react"

const highlights = [
  {
    icon: Award,
    title: "Autoridade técnica",
    text: "Equipe de engenheiros registrados no CREA, com domínio das normas ABNT e laudos com validade legal.",
  },
  {
    icon: Target,
    title: "Foco em resultado",
    text: "Diagnósticos precisos que reduzem custos, evitam riscos e valorizam o patrimônio do condomínio.",
  },
]

const bullets = [
  "Inspeções prediais conforme a NBR 16747",
  "Laudos e pareceres com responsabilidade técnica (ART)",
  "Fiscalização independente de obras e reformas",
  "Assessoria contínua para síndicos e administradoras",
]

export function About() {
  return (
    <section id="sobre" className="bg-background py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Left: image */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-2xl shadow-xl">
            <Image
              src="/images/equipe.png"
              alt="Equipe de engenheiros da Master Engenharia Condominial em campo"
              width={720}
              height={560}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-2 hidden rounded-xl bg-primary p-6 shadow-lg sm:block lg:-right-6">
            <p className="text-3xl font-bold text-primary-foreground">CREA</p>
            <p className="text-sm text-primary-foreground/75">Responsabilidade técnica</p>
          </div>
        </div>

        {/* Right: text */}
        <div>
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Quem somos
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Engenharia condominial com rigor técnico e visão estratégica
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            A Master Engenharia Condominial é especializada em diagnóstico,
            inspeção e gestão técnica de edificações. Atuamos lado a lado com
            síndicos e administradoras para garantir segurança, conformidade
            legal e valorização do patrimônio.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {highlights.map((h) => (
              <div key={h.title} className="flex gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <h.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-foreground">{h.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{h.text}</p>
                </div>
              </div>
            ))}
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-sm text-foreground/80">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-orange" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
