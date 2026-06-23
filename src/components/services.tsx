"use client"

import useEmblaCarousel from "embla-carousel-react"
import { useCallback, useEffect, useState } from "react"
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
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import Image from "next/image"
import { whatsappLink } from "@/lib/site"

const services = [
  {
    icon: Building2,
    title: "Inspeção Predial",
    image: "/images/projeto-1.png",
  },
  {
    icon: FileSearch,
    title: "Laudos Técnicos",
    image: "/images/projeto-2.png",
  },
  {
    icon: HardHat,
    title: "Fiscalização de Obras",
    image: "/images/projeto-3.png",
  },
  {
    icon: Users,
    title: "Assessoria a Síndicos",
    image: "/images/equipe.png",
  },
  {
    icon: ShieldAlert,
    title: "Laudo de Fachadas",
    image: "/images/blog-1.png",
  },
  {
    icon: ClipboardCheck,
    title: "Plano de Manutenção",
    image: "/images/blog-2.png",
  },
  {
    icon: Ruler,
    title: "Perícia e Vistoria",
    image: "/images/blog-3.png",
  },
  {
    icon: Droplets,
    title: "Patologias e Infiltrações",
    image: "/images/hero-engenharia.png",
  },
]

export function Services() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    breakpoints: {
      "(min-width: 768px)": { slidesToScroll: 1 },
    },
  })

  const [selectedIndex, setSelectedIndex] = useState(0)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(true)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on("select", onSelect)
    emblaApi.on("reInit", onSelect)
    onSelect()
  }, [emblaApi, onSelect])

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  )

  return (
    <section id="servicos" className="bg-secondary py-20 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between gap-4">
          <div className="max-w-xl">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Nossos serviços
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Soluções completas em engenharia condominial
            </h2>
          </div>
          {/* Nav arrows */}
          <div className="hidden sm:flex items-center gap-2 pb-1 shrink-0">
            <button
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              aria-label="Anterior"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-accent hover:text-accent disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={scrollNext}
              disabled={!canScrollNext}
              aria-label="Próximo"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-accent hover:text-accent disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="mt-10 -mx-4 sm:-mx-6 lg:-mx-8">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex gap-4 px-4 sm:px-6 lg:px-8">
              {services.map((s) => (
                <a
                  key={s.title}
                  href={whatsappLink(`Olá! Tenho interesse no serviço de ${s.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex-none w-[260px] sm:w-[300px] h-[370px] rounded-2xl overflow-hidden cursor-pointer"
                >
                  {/* Photo */}
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 260px, 300px"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Bottom content */}
                  <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/90 text-white shrink-0">
                        <s.icon className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-semibold text-white leading-tight">
                        {s.title}
                      </span>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors group-hover:bg-accent">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="mt-6 flex justify-center gap-2">
          {services.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              aria-label={`Ir para slide ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === selectedIndex
                  ? "w-6 bg-accent"
                  : "w-2 bg-border hover:bg-muted-foreground"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
