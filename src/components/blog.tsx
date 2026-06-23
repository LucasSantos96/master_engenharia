import Image from "next/image"
import { ArrowRight, CalendarDays } from "lucide-react"

const articles = [
  {
    image: "/images/blog-1.png",
    category: "Inspeção Predial",
    date: "12 Mar 2025",
    title: "Quando o seu condomínio precisa de uma inspeção predial?",
    excerpt: "Entenda os prazos, a obrigatoriedade da NBR 16747 e como a inspeção protege moradores e o patrimônio.",
  },
  {
    image: "/images/blog-2.png",
    category: "Manutenção",
    date: "28 Fev 2025",
    title: "Manutenção preventiva: como reduzir custos no longo prazo",
    excerpt: "Um plano de manutenção bem estruturado evita gastos emergenciais e valoriza o imóvel. Veja por onde começar.",
  },
  {
    image: "/images/blog-3.png",
    category: "Gestão",
    date: "10 Fev 2025",
    title: "O papel do síndico na segurança técnica da edificação",
    excerpt: "Responsabilidades legais e como a assessoria de engenharia apoia o síndico nas decisões certas.",
  },
]

export function Blog() {
  return (
    <section className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Conteúdo técnico
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Conhecimento que ajuda a decidir
            </h2>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {articles.map((a) => (
            <article
              key={a.title}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={a.image || "/placeholder.svg"}
                  alt={a.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 text-xs">
                  <span className="rounded-full bg-accent/10 px-2.5 py-1 font-semibold text-accent">
                    {a.category}
                  </span>
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {a.date}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground">
                  {a.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {a.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors group-hover:text-accent-orange">
                  Ler artigo
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
