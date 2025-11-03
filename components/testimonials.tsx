"use client"

import { Star } from "lucide-react"

export default function Testimonials() {
  const testimonials = [
    {
      text: "O sofá ficou parecendo novo! A máquina deles é muito potente. Serviço 10.",
      author: "Maria A.",
    },
    {
      text: "Serviço rápido e profissional. A diferença na limpeza é nítida. Recomendo.",
      author: "João L.",
    },
    {
      text: "Que transformação! Meu tapete voltou à vida. A Purifiq é realmente diferente.",
      author: "Fernanda S.",
    },
  ]

  return (
    <section className="py-20 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-balance">Quem já usou, aprova</h2>
          <p className="text-lg text-muted-foreground">
            Veja o que nossos clientes satisfeitos têm a dizer sobre a Purifiq.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="p-8 bg-background rounded-lg border border-border">
              <div className="flex gap-1 mb-4">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <Star key={i} size={16} className="fill-primary text-primary" />
                  ))}
              </div>
              <p className="text-lg mb-6 text-balance">"{testimonial.text}"</p>
              <p className="font-semibold text-primary">— {testimonial.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
