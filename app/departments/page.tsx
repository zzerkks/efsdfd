"use client"

import EnhancedNavigation from "@/components/enhanced-navigation"
import DepartmentsSection from "@/components/departments-section"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"

export default function DepartmentsPage() {
  return (
    <>
      <EnhancedNavigation />
      <main className="min-h-screen bg-background pt-20">
        <DepartmentsSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
