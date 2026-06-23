import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { Process } from "@/components/process"
import { Projects } from "@/components/projects"
import { Testimonials } from "@/components/testimonials"
import { Blog } from "@/components/blog"
import { CtaBand } from "@/components/cta-band"
import { Contact } from "@/components/contact"
import { SiteFooter } from "@/components/site-footer"
import { WhatsappFloat } from "@/components/whatsapp-float"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <Projects />
        <Testimonials />
        <Blog />
        <CtaBand />
        <Contact />
      </main>
      <SiteFooter />
      <WhatsappFloat />
    </>
  )
}
