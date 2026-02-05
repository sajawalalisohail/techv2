'use client'

import { useReducedMotion } from '@/hooks'

/**
 * CSS-only animated nebula background
 * Layer A of the global background system
 *
 * Always renders (even Tier 0) as it's pure CSS and very performant
 * Respects reduced motion preference by disabling animations
 */
export function NebulaAtmosphere() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <>
      {/* Nebula gradients container */}
      <div
        className="nebula-container"
        aria-hidden="true"
        style={{
          // Disable animations if user prefers reduced motion
          animationPlayState: prefersReducedMotion ? 'paused' : 'running',
        }}
      >
        {/* Primary blue gradient - top left */}
        <div
          className="nebula-gradient nebula-gradient-1"
          style={{
            animationPlayState: prefersReducedMotion ? 'paused' : 'running',
          }}
        />

        {/* Secondary purple gradient - bottom right */}
        <div
          className="nebula-gradient nebula-gradient-2"
          style={{
            animationPlayState: prefersReducedMotion ? 'paused' : 'running',
          }}
        />

        {/* Tertiary cyan gradient - center */}
        <div
          className="nebula-gradient nebula-gradient-3"
          style={{
            animationPlayState: prefersReducedMotion ? 'paused' : 'running',
          }}
        />
      </div>

      {/* Vignette overlay for text readability */}
      <div className="vignette-overlay" aria-hidden="true" />

      {/* Subtle noise texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-[-10] noise-overlay opacity-50"
        aria-hidden="true"
      />
    </>
  )
}
