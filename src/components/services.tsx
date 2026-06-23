import {
  Building2,
  ClipboardCheck,
  FileSearch,
  HardHat,
  Ruler,
  ShieldAlert,
  Droplets,
  Users,
  ArrowUpRight,
} from "lucide-react"
import { whatsappLink } from "@/lib/site"

const services = [
  {
    icon: Building2,
    title: "Inspeção Predial",
    text: "Avaliação completa das condições da edificação conforme a NBR 16747, identificando anomalias e prioridades.",
  },
  {
    icon: FileSearch,
    title: "Laudos Técnicos",
    text: "Laudos e pareceres com ART, embasando decisões da assembleia e atendendo exigências legais.",
  },
  {
    icon: HardHat,
    title: "Fiscalização de Obras",
    text: "Acompanhamento técnico independente de reformas e obras, garantindo qualidade e cumprimento de prazos.",
  },
  {
    icon: Users,
    title: "Assessoria a Síndicos",
    text: "Suporte técnico contínuo para tomada de decisão, orçamentos e gestão da manutenção predial.",
  },
  {
    icon: ShieldAlert,
    title: "Laudo de Fachadas",
    text: "Inspeção de fachadas e revestimentos para prevenir desplacamentos e garantir a segurança coletiva.",
  },
  {
    icon: ClipboardCheck,
    title: "Plano de Manutenção",
    text: "Elaboração de planos de manutenção preventiva conforme a NBR 5674, reduzindo custos a longo prazo.",
  },
  {
    icon: Ruler,
    title: "Perícia e Vistoria",
    text: "Perícias técnicas, vistorias cautelares de vizinhança e avaliação de patologias estruturais.",
  },
  {
    icon: Droplets,
    title: "Patologias e Infiltrações",
    text: "Diagnóstico e solução técnica para infiltrações, trincas, corrosão e demais patologias construtivas.",
  },
]

export function Services() {
  return (
    <section id="servicos" className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Nossos serviços
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Soluções completas em engenharia condominial
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Do diagnóstico à execução, cuidamos de cada etapa técnica para
            manter seu condomínio seguro e em conformidade.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <a
              key={s.title}
              href={whatsappLink(`Olá! Tenho interesse no serviço de ${s.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors group-hover:bg-accent">
                <s.icon className="h-6 w-6" />
              </span>
              <ArrowUpRight className="absolute right-5 top-5 h-5 w-5 text-muted-foreground/40 transition-colors group-hover:text-accent-orange" />
              <h3 className="mt-5 text-lg font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
