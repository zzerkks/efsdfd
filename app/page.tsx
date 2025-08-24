"use client"

import { useState } from "react"
import LoadingScreen from "@/components/loading-screen"
import EnhancedNavigation from "@/components/enhanced-navigation"
import EnhancedHeroSection from "@/components/enhanced-hero-section"
import AboutSection from "@/components/about-section"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"

export default function HomePage() {
  const [showLoading, setShowLoading] = useState(true)

  const handleLoadingComplete = () => {
    setShowLoading(false)
  }

  return (
    <>
      {showLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {!showLoading && (
        <>
          <EnhancedNavigation />
          <main className="min-h-screen bg-background">
            <EnhancedHeroSection />
            <AboutSection />
          </main>
          <Footer />
          <ScrollToTop />
        </>
      )}
    </>
  )
}
