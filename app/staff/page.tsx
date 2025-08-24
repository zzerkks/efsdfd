"use client"

import EnhancedNavigation from "@/components/enhanced-navigation"
import StaffTeamSection from "@/components/staff-team-section"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"

export default function StaffPage() {
  return (
    <>
      <EnhancedNavigation />
      <main className="min-h-screen bg-background pt-20">
        <StaffTeamSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
