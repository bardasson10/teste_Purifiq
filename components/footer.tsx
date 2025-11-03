"use client"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src="/logo-palavras.svg" alt="Purifiq" className="h-10 w-auto" />
            <span className="text-2xl font-bold">Purifiq</span>
          </div>

          <div className="text-center md:text-right">
            <p className="text-sm opacity-90">© {currentYear} Purifiq - Todos os direitos reservados.</p>
            <p className="text-xs opacity-75 mt-1">Limpeza profunda com tecnologia alemã</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
