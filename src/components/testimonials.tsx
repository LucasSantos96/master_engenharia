"use client"

import { useState } from "react"
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const testimonials = [
  {
    name: "Carlos Mendes",
    role: "Síndico · Ed. Aurora",
    rating: 5,
    text: "A Master nos entregou um laudo extremamente detalhado que facilitou a aprovação das obras em assembleia. Profissionalismo do início ao fim.",
  },
  {
    name: "Fernanda Lima",
    role: "Administradora · Grupo Vista",
    rating: 5,
    text: "A fiscalização de obra independente economizou recursos do condomínio e garantiu que tudo fosse executado conforme o contrato. Recomendo!",
  },
  {
    name: "Roberto Alves",
    role: "Síndico · Cond. Central Park",
    rating: 5,
    text: "Diagnóstico técnico preciso das patologias da garagem. A equipe é atenciosa e explica cada etapa com clareza. Total segurança.",
  },
  {
    name: "Patrícia Souza",
    role: "Síndica · Res. Vista Mar",
    rating: 5,
    text: "Resolveram um problema de infiltração que se arrastava há anos. Suporte técnico de alto nível e atendimento humano.",
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)

  const prev = () => setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1))
  const next = () => setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1))

  const active = testimonials[index]

  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Depoimentos
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            O que síndicos e administradoras dizem
          </h2>
        </div>

        <div className="relative mt-12 rounded-2xl border border-border bg-card p-8 shadow-sm sm:p-12">
          <Quote className="h-10 w-10 text-accent/20" aria-hidden />
          <div className="mt-4 flex gap-1" aria-label={`${active.rating} de 5 estrelas`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "h-5 w-5",
                  i < active.rating ? "fill-accent-orange text-accent-orange" : "text-muted-foreground/30",
                )}
              />
            ))}
          </div>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-foreground sm:text-xl">
            “{active.text}”
          </p>
          <div className="mt-6">
            <p className="font-semibold text-foreground">{active.name}</p>
            <p className="text-sm text-accent">{active.role}</p>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <div className="flex gap-2" role="tablist" aria-label="Selecionar depoimento">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Depoimento ${i + 1}`}
                  aria-selected={i === index}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    i === index ? "w-6 bg-accent" : "w-2 bg-border",
                  )}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Depoimento anterior"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Próximo depoimento"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
