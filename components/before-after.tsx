"use client"

import { useState } from "react"

interface BeforeAfterItem {
  title: string
  before: string
  after: string
  description: string
}

interface BeforeAfterProps {
  items: BeforeAfterItem[]
}

export default function BeforeAfter({ items }: BeforeAfterProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-balance">Veja a Transformação</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Antes e depois dos nossos serviços de limpeza profunda
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`p-6 rounded-lg border-2 transition-all text-left ${
                activeIndex === index ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
              }`}
            >
              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </button>
          ))}
        </div>

        <div className="mt-12 bg-card rounded-lg overflow-hidden border border-border">
          <div className="grid md:grid-cols-2 gap-1 bg-border p-1">
            <div className="bg-background rounded p-6 md:p-8">
              <p className="text-sm font-bold text-primary mb-4 uppercase">Antes</p>
              <img
                src={items[activeIndex].before || "/placeholder.svg"}
                alt="Antes"
                className="w-full h-80 object-cover rounded"
              />
            </div>
            <div className="bg-background rounded p-6 md:p-8">
              <p className="text-sm font-bold text-accent mb-4 uppercase">Depois</p>
              <img
                src={items[activeIndex].after || "/placeholder.svg"}
                alt="Depois"
                className="w-full h-80 object-cover rounded"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
