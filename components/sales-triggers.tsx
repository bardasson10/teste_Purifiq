"use client"

export default function SalesTriggers() {
  const triggers = [
    {
      icon: "🏠",
      title: "Atendimento a Domicílio",
      description: "6 meses de garantia",
    },
    {
      icon: "💳",
      title: "Parcelado",
      description: "Até 12x sem juros",
    },
    {
      icon: "✓",
      title: "Garantia Pós-Limpeza",
      description: "15 dias de satisfação garantida",
    },
  ]

  return (
    <section className="py-12 bg-gradient-to-r from-primary/5 to-accent/5 border-y border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {triggers.map((trigger, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="text-4xl">{trigger.icon}</div>
              <div>
                <p className="font-bold text-lg text-foreground">{trigger.title}</p>
                <p className="text-muted-foreground text-sm">{trigger.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
