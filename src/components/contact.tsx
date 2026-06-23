"use client"

import { useState } from "react"
import { MapPin, Mail, Phone, MessageCircle, Send, Clock } from "lucide-react"
import { site, whatsappLink } from "@/lib/site"

const services = [
  "Inspeção Predial",
  "Laudos Técnicos",
  "Fiscalização de Obras",
  "Assessoria a Síndicos",
  "Laudo de Fachadas",
  "Patologias e Infiltrações",
  "Outro",
]

const contactInfo = [
  { icon: Phone, label: "Telefone", value: site.phoneDisplay, href: `tel:+${site.whatsapp}` },
  { icon: Mail, label: "E-mail", value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, label: "Endereço", value: site.address },
  { icon: Clock, label: "Atendimento", value: "Seg. a Sex. · 8h às 18h" },
]

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    condo: "",
    service: services[0],
    message: "",
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const message = `Olá! Gostaria de solicitar um orçamento.%0A%0A*Nome:* ${form.name}%0A*Telefone:* ${form.phone}%0A*Condomínio:* ${form.condo}%0A*Serviço:* ${form.service}%0A*Mensagem:* ${form.message}`
    window.open(whatsappLink(decodeURIComponent(message)), "_blank")
  }

  const inputClass =
    "w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent focus:ring-2 focus:ring-accent/20"

  return (
    <section id="contato" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: info */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Fale conosco
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Solicite seu orçamento sem compromisso
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Preencha o formulário ou fale diretamente pelo WhatsApp. Nossa
              equipe técnica responde rapidamente com a melhor solução para o
              seu condomínio.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {contactInfo.map((c) => {
                const content = (
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        {c.label}
                      </p>
                      <p className="mt-0.5 font-medium text-foreground">{c.value}</p>
                    </div>
                  </div>
                )
                return c.href ? (
                  <a key={c.label} href={c.href} className="transition-opacity hover:opacity-80">
                    {content}
                  </a>
                ) : (
                  <div key={c.label}>{content}</div>
                )
              })}
            </div>

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-accent-orange px-7 py-3.5 text-base font-semibold text-accent-orange-foreground shadow-sm transition-all hover:brightness-110"
            >
              <MessageCircle className="h-5 w-5" />
              Conversar no WhatsApp
            </a>
          </div>

          {/* Right: form */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <form onSubmit={handleSubmit} className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
                    Nome completo
                  </label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Seu nome"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-foreground">
                    Telefone / WhatsApp
                  </label>
                  <input
                    id="phone"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="(11) 90000-0000"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="condo" className="mb-1.5 block text-sm font-medium text-foreground">
                  Nome do condomínio
                </label>
                <input
                  id="condo"
                  value={form.condo}
                  onChange={(e) => setForm({ ...form, condo: e.target.value })}
                  placeholder="Ex: Edifício Aurora"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-foreground">
                  Serviço de interesse
                </label>
                <select
                  id="service"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className={inputClass}
                >
                  {services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Conte-nos um pouco sobre a necessidade do condomínio..."
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-sm transition-all hover:bg-accent"
              >
                <Send className="h-5 w-5" />
                Enviar solicitação
              </button>
              <p className="text-center text-xs text-muted-foreground">
                Ao enviar, você será direcionado ao nosso WhatsApp com os dados preenchidos.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
