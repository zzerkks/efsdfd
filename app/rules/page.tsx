"use client"

import EnhancedNavigation from "@/components/enhanced-navigation"
import RulesSection from "@/components/rules-section"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"

export default function RulesPage() {
  return (
    <>
      <EnhancedNavigation />
      <main className="min-h-screen bg-background pt-20">
        <RulesSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
