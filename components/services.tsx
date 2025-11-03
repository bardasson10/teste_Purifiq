"use client"

import { Sofa, Bug as Rug, Hammer } from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: Sofa,
      title: "Higienização de Sofás e Poltronas",
      description: "Removemos manchas, odores e ácaros, devolvendo a cor e o frescor do seu estofado.",
    },
    {
      icon: Rug,
      title: "Limpeza Profunda de Tapetes",
      description: "Sua máquina de extração penetra nas fibras mais fundas, removendo poeira e sujeira acumulada.",
    },
    {
      icon: Hammer,
      title: "Limpeza Pós-Obra e Pesada",
      description:
        "Aqui usamos a força total. Removemos resíduos de tinta, gesso e cimento, deixando seu imóvel pronto para morar.",
    },
  ]

  return (
    <section id="services" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-balance">Soluções de Limpeza Profunda para seu Lar</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Escolha o serviço que melhor se adequa às suas necessidades e deixe a Purifiq transformar seu espaço.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="p-8 bg-card rounded-lg border border-border hover:shadow-lg hover:border-primary transition-all duration-300"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Icon size={24} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
