"use client"

import EnhancedNavigation from "@/components/enhanced-navigation"
import FAQSection from "@/components/faq-section"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"

export default function FAQPage() {
  return (
    <>
      <EnhancedNavigation />
      <main className="min-h-screen bg-background pt-20">
        <FAQSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
