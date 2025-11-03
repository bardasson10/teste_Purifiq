"use client"

import { Mail, Phone, Instagram } from "lucide-react"

export default function Contact() {
  const whatsappLink = "https://wa.me/?text=Olá! Gostaria de solicitar um orçamento para os serviços da Purifiq."

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold mb-4 text-balance">Pronto para ter um lar verdadeiramente limpo?</h2>

        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Chega de adiar. Fale com um especialista da Purifiq agora mesmo e receba um orçamento detalhado em minutos. É
          rápido e sem compromisso.
        </p>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-10 py-4 bg-primary text-primary-foreground rounded-full text-lg font-bold hover:opacity-90 transition transform hover:scale-105 mb-12"
        >
          QUERO MINHA CASA PURIFICADA (VIA WHATSAPP)
        </a>

        {/* Contact Info */}
        <div className="grid sm:grid-cols-3 gap-8 pt-12 border-t border-border">
          <a
            href="mailto:contato@purifiq.com"
            className="flex flex-col items-center gap-3 p-6 hover:bg-muted rounded-lg transition"
          >
            <Mail size={28} className="text-primary" />
            <span className="font-semibold">contato@purifiq.com</span>
          </a>

          <a
            href="tel:+5511999999999"
            className="flex flex-col items-center gap-3 p-6 hover:bg-muted rounded-lg transition"
          >
            <Phone size={28} className="text-primary" />
            <span className="font-semibold">(11) 9 9999-9999</span>
          </a>

          <a
            href="https://instagram.com/purifiq"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 p-6 hover:bg-muted rounded-lg transition"
          >
            <Instagram size={28} className="text-primary" />
            <span className="font-semibold">@purifiq</span>
          </a>
        </div>
      </div>
    </section>
  )
}
