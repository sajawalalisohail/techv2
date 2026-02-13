'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useReducedMotion } from '@/hooks'
import { useBackgroundStore } from '@/stores/backgroundStore'

/**
 * Intro Reveal Layer - Curtain animation on page load
 * - Z-index 100 (above everything)
 * - TechBridge logo with scale animation
 * - Curtain fade/wipe reveal
 * - Unmounts after animation completes
 */
export function IntroOverlay() {
  const introComplete = useBackgroundStore((state) => state.introComplete)
  const setIntroComplete = useBackgroundStore((state) => state.setIntroComplete)

  // Initialize visibility based on store state to prevent re-running
  const [isVisible, setIsVisible] = useState(!introComplete)

  const overlayRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const taglineRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    // If already complete or not visible, do nothing
    if (introComplete || !isVisible) return

    // Prevent scrolling during intro
    document.body.style.overflow = 'hidden'

    // Safety timeout: Ensure overlay is removed even if animation fails
    const safetyTimer = setTimeout(() => {
      document.body.style.overflow = 'auto'
      setIntroComplete()
      setIsVisible(false)
    }, 4000)

    // Skip animation if reduced motion is preferred
    if (prefersReducedMotion) {
      clearTimeout(safetyTimer) // Clear timer if we handle it immediately
      document.body.style.overflow = 'auto'
      setIntroComplete()
      setIsVisible(false)
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          clearTimeout(safetyTimer) // Clear safety timer on success
          document.body.style.overflow = 'auto'
          setIntroComplete()
          setIsVisible(false)
        },
      })

      // Logo animation: scale 1.2 → 1, opacity 0 → 1
      tl.fromTo(
        logoRef.current,
        { scale: 1.2, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: 'power2.out' }
      )

      // Tagline fade in
      tl.fromTo(
        taglineRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
        '-=0.2'
      )

      // Hold briefly
      tl.to({}, { duration: 0.3 })

      // Logo blur/fade out
      tl.to(
        [logoRef.current, taglineRef.current],
        {
          opacity: 0,
          scale: 0.95,
          filter: 'blur(10px)',
          duration: 0.4,
          ease: 'power2.in',
        }
      )

      // Overlay fade out
      tl.to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.4,
          ease: 'power2.out',
        },
        '-=0.2'
      )
    })

    return () => {
      ctx.revert()
      clearTimeout(safetyTimer)
      document.body.style.overflow = 'auto'
    }
  }, [prefersReducedMotion, setIntroComplete, introComplete, isVisible])

  // Don't render if animation is complete
  if (!isVisible) return null

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ backgroundColor: '#070A10' }}
      aria-hidden="true"
    >
      {/* Logo */}
      <div
        ref={logoRef}
        className="flex flex-col items-center gap-2 opacity-0"
      >
        {/* TechBridge Logo Mark */}
        <div className="relative">
          {/* Abstract bridge/connection symbol */}
          <svg
            width="80"
            height="80"
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-accent"
          >
            {/* Left pillar */}
            <rect
              x="12"
              y="20"
              width="8"
              height="44"
              rx="2"
              fill="currentColor"
              fillOpacity="0.8"
            />
            {/* Right pillar */}
            <rect
              x="60"
              y="20"
              width="8"
              height="44"
              rx="2"
              fill="currentColor"
              fillOpacity="0.8"
            />
            {/* Bridge span */}
            <path
              d="M16 28 C16 28 40 12 64 28"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            {/* Connection nodes */}
            <circle cx="16" cy="28" r="4" fill="currentColor" />
            <circle cx="40" cy="18" r="4" fill="currentColor" />
            <circle cx="64" cy="28" r="4" fill="currentColor" />
            {/* Data flow lines */}
            <path
              d="M20 40 L60 40"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4 4"
              strokeOpacity="0.6"
            />
            <path
              d="M20 50 L60 50"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4 4"
              strokeOpacity="0.4"
            />
          </svg>
        </div>

        {/* Logo text */}
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-text-primary">
          Tech<span className="text-accent">Bridge</span>
        </h1>
      </div>

      {/* Tagline */}
      <div
        ref={taglineRef}
        className="mt-4 opacity-0"
      >
        <p className="text-sm md:text-base text-text-secondary tracking-wide">
          Senior Engineering for Founders Who Ship
        </p>
      </div>

      {/* Subtle loading indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
        <div className="w-8 h-0.5 bg-accent/30 rounded-full overflow-hidden">
          <div className="h-full bg-accent animate-[loading_1.2s_ease-in-out_infinite]" />
        </div>
      </div>

      <style jsx>{`
        @keyframes loading {
          0% {
            width: 0%;
            margin-left: 0%;
          }
          50% {
            width: 100%;
            margin-left: 0%;
          }
          100% {
            width: 0%;
            margin-left: 100%;
          }
        }
      `}</style>
    </div>
  )
}
