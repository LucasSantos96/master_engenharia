import { Building2, Phone, Mail, MapPin, Globe, Share2, AtSign } from "lucide-react"
import { navLinks, site } from "@/lib/site"

const services = [
  "Inspeção Predial",
  "Laudos Técnicos",
  "Fiscalização de Obras",
  "Assessoria a Síndicos",
  "Laudo de Fachadas",
]

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                <Building2 className="h-5 w-5" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-base font-bold">Master</span>
                <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-accent-orange">
                  Engenharia Condominial
                </span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
              Segurança, valorização e conformidade técnica para o seu
              condomínio.
            </p>
            <div className="mt-5 flex gap-3">
              {[Globe, Share2, AtSign].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Rede social"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-accent-orange"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-primary-foreground/90">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-accent-orange"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-primary-foreground/90">
              Serviços
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#servicos"
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-accent-orange"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-primary-foreground/90">
              Contato
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-primary-foreground/70">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-orange" />
                {site.phoneDisplay}
              </li>
              <li className="flex items-start gap-2.5 text-sm text-primary-foreground/70">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-orange" />
                {site.email}
              </li>
              <li className="flex items-start gap-2.5 text-sm text-primary-foreground/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-orange" />
                {site.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-primary-foreground/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Master Engenharia Condominial. Todos os direitos reservados.</p>
          <p>CNPJ 00.000.000/0001-00 · CREA 0000000</p>
        </div>
      </div>
    </footer>
  )
}
