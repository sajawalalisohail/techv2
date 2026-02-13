'use client'

import { GlobalBackground, Header } from '@/components/layout'
import {
  Hero,
  TrustBar,
  Services,
  HowWeWork,
  HorizontalScroll,
  EngineeringCredibility,
  FAQ,
  FinalCTA,
  Footer,
} from '@/components/sections'

/**
 * Homepage - TechBridge LLC
 * Premium B2B website with 3D background system
 */
export default function HomePage() {
  return (
    <>
      {/* Global 3D background - persists across all sections */}
      <GlobalBackground />

      {/* Header */}
      <Header />

      {/* Main content */}
      <main id="main-content" className="relative z-10">
        <Hero />
        <TrustBar />
        <Services />
        <HowWeWork />
        <HorizontalScroll />
        <EngineeringCredibility />
        <FAQ />
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />
    </>
  )
}
