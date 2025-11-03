"use client"
import BeforeAfter from "./before-after"

export default function GalleryServices() {
  const beforeAfterItems = [
    {
      title: "Sofá Premium",
      description: "Higienização profunda com extração alemã",
      before: "/dirty-sofa-before.jpg",
      after: "/clean-sofa-after.jpg",
    },
    {
      title: "Tapete Persa",
      description: "Restauração completa de tapetes antigos",
      before: "/dirty-carpet-before.jpg",
      after: "/clean-carpet-after.jpg",
    },
    {
      title: "Limpeza Pós-Obra",
      description: "Remoção total de resíduos e poeira",
      before: "/post-construction-dirty.jpg",
      after: "/post-construction-clean.jpg",
    },
  ]

  return (
    <>
      <BeforeAfter items={beforeAfterItems} />
    </>
  )
}
