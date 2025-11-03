"use client"

import { Zap, Droplets, Wind, Shield } from "lucide-react"

export default function DryCleaningHero() {
  const features = [
    {
      icon: Zap,
      title: "Aspiração Potente",
      description:
        "Alcança até 20 cm de profundidade em estofados e colchões, removendo pó, ácaros e detritos profundamente retidos.",
    },
    {
      icon: Droplets,
      title: "Filtragem por Água",
      description:
        "Toda sujeira aspirada é direcionada para um reservatório de água. As partículas são imediatamente retidas, sem retornar ao ambiente.",
    },
    {
      icon: Wind,
      title: "Efeito Gêiser Patenteado",
      description:
        "Cria um redemoinho de água que lava completamente o ar. O ar devolvido é 99,9% puro, livre de pó, ácaros, fungos e bactérias.",
    },
    {
      icon: Shield,
      title: "Verdadeira Limpeza Seca",
      description:
        "Sem água ou produtos químicos diretos no tecido. Remove sujeira apenas por aspiração e filtragem na água, permitindo uso imediato.",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5 border-y border-primary/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-6">
            <span className="text-primary font-semibold text-sm">Nossa Maior Força</span>
          </div>
          <h2 className="text-5xl font-bold mb-6 text-balance text-foreground">
            Engenharia Alemã de <span className="text-primary">Limpeza a Seco</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A tecnologia Alemã da Purifiq combinada com potência de sucção com filtragem por água, purifica o ar enquanto remove
            sujeira profunda sem deixar resíduos químicos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="flex flex-col items-start p-6 bg-card rounded-lg border border-border hover:border-primary transition-colors"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4 flex-shrink-0">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-16 p-8 bg-primary/5 rounded-lg border border-primary/20">
          <p className="text-center text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Diferente de métodos tradicionais de limpeza a seco que usam solventes químicos, nosso sistema Purifiq utiliza
            apenas força de sucção e água como barreira natural. Tecnologia patenteada, certificada com padrões europeus
            rigorosos e aprovada por profissionais em todo o mundo.
          </p>
        </div>
      </div>
    </section>
  )
}
