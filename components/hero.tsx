"use client"

export default function Hero() {
  const whatsappLink = "https://wa.me/?text=Olá! Gostaria de solicitar um orçamento para os serviços da Purifiq."

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: "url(/placeholder.svg?height=800&width=1200&query=clean-living-room-sofa)",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight text-balance">
          A Revolução da Limpeza Chegou. A precisão da tecnologia alemã na sua casa.
        </h1>

        <p className="text-lg sm:text-xl text-gray-100 mb-8 max-w-2xl mx-auto text-balance">
          Chega de limpeza superficial. A Purifiq usa equipamentos de extração de alta potência para eliminar ácaros,
          poeira e sujeira profunda que você nem sabia que existia.
        </p>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-4 bg-accent text-accent-foreground rounded-full text-lg font-bold hover:opacity-90 transition transform hover:scale-105"
        >
          FAZER ORÇAMENTO GRÁTIS NO WHATSAPP
        </a>
      </div>
    </section>
  )
}
