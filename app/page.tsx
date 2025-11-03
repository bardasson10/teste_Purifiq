"use client"

import Header from "@/components/header"
import Hero from "@/components/hero"
import SalesTriggers from "@/components/sales-triggers"
import DryCleaningHero from "@/components/dry-cleaning-hero"
import About from "@/components/about"
import Services from "@/components/services"
import GalleryServices from "@/components/gallery-services"
import Testimonials from "@/components/testimonials"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <SalesTriggers />
        <DryCleaningHero />
        <About />
        <Services />
        <GalleryServices />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
