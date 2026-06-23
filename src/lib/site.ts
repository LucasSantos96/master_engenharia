export const site = {
  name: "Master Engenharia Condominial",
  shortName: "Master Engenharia",
  phoneDisplay: "(22) 98107-3895",
  // WhatsApp number in international format (no symbols)
  whatsapp: "5522981073895",
  email: "contato@masterengenharia.com.br",
  address: "Av. Paulista, 1000 — São Paulo, SP",
}

export function whatsappLink(message?: string) {
  const text = encodeURIComponent(
    message ??
      "Olá! Gostaria de solicitar um orçamento com a Master Engenharia Condominial.",
  )
  return `https://wa.me/${site.whatsapp}?text=${text}`
}

export const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Processo", href: "#processo" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
]
