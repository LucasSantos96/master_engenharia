import Image from "next/image"
import { MapPin } from "lucide-react"

const projects = [
  {
    image: "/images/projeto-1.png",
    tag: "Inspeção Predial",
    title: "Edifício Residencial Aurora",
    location: "São Paulo · SP",
    text: "Inspeção predial completa e plano de manutenção preventiva para torre de 24 andares.",
  },
  {
    image: "/images/projeto-2.png",
    tag: "Recuperação de Fachada",
    title: "Condomínio Vista Mar",
    location: "Santos · SP",
    text: "Laudo de fachada e fiscalização da obra de recuperação de revestimentos.",
  },
  {
    image: "/images/projeto-3.png",
    tag: "Perícia Estrutural",
    title: "Garagem Central Park",
    location: "Campinas · SP",
    text: "Avaliação estrutural de pilares e diagnóstico de patologias no subsolo.",
  },
]

export function Projects() {
  return (
    <section id="projetos" className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Projetos realizados
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Resultados que geram confiança
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Alguns dos condomínios que confiaram na nossa expertise técnica.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.title}
              className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={p.image || "/placeholder.svg"}
                  alt={p.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-accent-orange px-3 py-1 text-xs font-semibold text-accent-orange-foreground">
                  {p.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-foreground">{p.title}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-accent">
                  <MapPin className="h-4 w-4" />
                  {p.location}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
