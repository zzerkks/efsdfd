"use client"

import EnhancedNavigation from "@/components/enhanced-navigation"
import GroupInfoSection from "@/components/group-info-section"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"

export default function GroupInfoPage() {
  return (
    <>
      <EnhancedNavigation />
      <main className="min-h-screen bg-background pt-20">
        <GroupInfoSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
