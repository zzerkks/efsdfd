"use client"

import EnhancedNavigation from "@/components/enhanced-navigation"
import ApplicationsSection from "@/components/applications-section"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"

export default function ApplicationsPage() {
  return (
    <>
      <EnhancedNavigation />
      <main className="min-h-screen bg-background pt-20">
        <ApplicationsSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
