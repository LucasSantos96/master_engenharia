import { PhoneCall, Search, FileText, Wrench } from "lucide-react"

const steps = [
  {
    icon: PhoneCall,
    step: "01",
    title: "Contato e diagnóstico inicial",
    text: "Entendemos a demanda do condomínio e agendamos uma avaliação técnica preliminar.",
  },
  {
    icon: Search,
    step: "02",
    title: "Inspeção técnica em campo",
    text: "Vistoria detalhada da edificação com registro fotográfico e levantamento de anomalias.",
  },
  {
    icon: FileText,
    step: "03",
    title: "Laudo e plano de ação",
    text: "Emissão do laudo com ART, classificação de riscos e recomendações priorizadas.",
  },
  {
    icon: Wrench,
    step: "04",
    title: "Acompanhamento técnico",
    text: "Fiscalização e assessoria durante a execução das intervenções recomendadas.",
  },
]

export function Process() {
  return (
    <section id="processo" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Como trabalhamos
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Um processo claro, técnico e transparente
          </h2>
        </div>

        <div className="relative mt-16">
          {/* connecting line */}
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-border lg:block" />
          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-6">
            {steps.map((s) => (
              <li key={s.step} className="relative flex flex-col items-start lg:items-center lg:text-center">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-md">
                  <s.icon className="h-6 w-6" />
                </span>
                <span className="mt-4 text-xs font-bold uppercase tracking-widest text-accent-orange">
                  Etapa {s.step}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
