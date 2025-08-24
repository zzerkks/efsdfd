"use client"

import EnhancedNavigation from "@/components/enhanced-navigation"
import LinksSection from "@/components/links-section"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"

export default function LinksPage() {
  return (
    <>
      <EnhancedNavigation />
      <main className="min-h-screen bg-background pt-20">
        <LinksSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
