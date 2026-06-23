import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, CalendarDays, Tag } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { WhatsappFloat } from "@/components/whatsapp-float"
import { CtaBand } from "@/components/cta-band"
import { articles, getArticleBySlug } from "@/lib/articles"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) return {}
  return {
    title: `${article.title} | Master Engenharia Condominial`,
    description: article.excerpt,
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero */}
        <div className="relative h-72 w-full overflow-hidden sm:h-96 lg:h-[28rem]">
          <Image
            src={article.image || "/placeholder.svg"}
            alt={article.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/40 to-primary/80" />
          <div className="absolute inset-0 flex items-end">
            <div className="mx-auto w-full max-w-3xl px-4 pb-10 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 text-sm">
                <span className="rounded-full bg-accent-orange px-3 py-1 font-semibold text-accent-orange-foreground">
                  {article.category}
                </span>
                <span className="flex items-center gap-1.5 text-white/80">
                  <CalendarDays className="h-4 w-4" />
                  {article.date}
                </span>
              </div>
              <h1 className="mt-4 text-balance text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                {article.title}
              </h1>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
          <Link
            href="/#blog"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para o blog
          </Link>

          <p className="text-lg leading-relaxed text-foreground/80 sm:text-xl">
            {article.excerpt}
          </p>

          <div className="mt-10 space-y-8 text-base leading-relaxed text-foreground/80">
            {article.content.map((section, i) => (
              <div key={i}>
                {section.heading && (
                  <h2 className="mb-3 text-xl font-semibold text-foreground">
                    {section.heading}
                  </h2>
                )}
                {section.body.split("\n").map((line, j) =>
                  line === "" ? null : (
                    <p key={j} className="mb-2 last:mb-0">
                      {line}
                    </p>
                  ),
                )}
              </div>
            ))}
          </div>

          {/* Tag */}
          <div className="mt-12 flex items-center gap-2 border-t border-border pt-8 text-sm text-muted-foreground">
            <Tag className="h-4 w-4" />
            <span>{article.category}</span>
          </div>
        </div>

        <CtaBand />
      </main>
      <SiteFooter />
      <WhatsappFloat />
    </>
  )
}
