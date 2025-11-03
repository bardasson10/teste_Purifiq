"use client"

export default function About() {
  return (
    <section id="about" className="py-20 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Visual Column */}
          <div className="rounded-lg overflow-hidden shadow-lg">
            <img src="/german-extraction-machine-cleaning.jpg" alt="Máquina de extração Purifiq" className="w-full h-auto" />
          </div>

          {/* Text Column */}
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-balance">O Padrão Purifiq: Força, Tecnologia e Cuidado.</h2>

            <p className="text-lg text-muted-foreground">
              Panos e aspiradores comuns não conseguem remover a sujeira incrustada. Eles apenas espalham alérgenos e
              dão uma falsa sensação de limpeza.
            </p>

            <p className="text-lg text-muted-foreground">
              Nossa tecnologia alemã funciona por extração pressurizada. Ela injeta uma solução de limpeza segura e
              imediatamente suga 99,9% da sujeira, ácaros e umidade, purificando seu ambiente na raiz.
            </p>

            <p className="text-xl font-semibold text-primary pt-4">
              Não é apenas limpo. É Purifiq. Um lar saudável para sua família.
            </p>

            <div className="pt-4 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 mt-1 text-sm font-bold">
                  ✓
                </div>
                <span className="text-lg">Tecnologia alemã de extração pressurizada</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 mt-1 text-sm font-bold">
                  ✓
                </div>
                <span className="text-lg">Remove 99,9% de sujeira, ácaros e umidade</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 mt-1 text-sm font-bold">
                  ✓
                </div>
                <span className="text-lg">Produtos de limpeza seguros para sua família</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
