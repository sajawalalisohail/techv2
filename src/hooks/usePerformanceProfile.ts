'use client'

import { useMemo } from 'react'
import { useReducedMotion } from './useReducedMotion'
import { useGPUTier } from './useGPUTier'
import type { PerformanceProfile, GPUTier } from '@/types'

// Tier-specific configuration
const TIER_CONFIG = {
  0: {
    particles: 0,
    postprocessing: false,
    dpr: 1,
  },
  1: {
    particles: 500,
    postprocessing: false,
    dpr: 1,
  },
  2: {
    particles: 2000,
    postprocessing: true,
    dpr: 1.5,
  },
} as const

/**
 * Hook that combines GPU tier and reduced motion preference
 * to provide a unified performance profile
 *
 * CRITICAL: Reduced motion OVERRIDES GPU tier
 */
export function usePerformanceProfile(): PerformanceProfile {
  const prefersReducedMotion = useReducedMotion()
  const { tier: gpuTier, isLoading } = useGPUTier()

  return useMemo(() => {
    // CRITICAL: Reduced motion forces Tier 0
    const effectiveTier: GPUTier = prefersReducedMotion ? 0 : gpuTier

    // Use tier 1 config while loading (safer than full features)
    const tierConfig = isLoading ? TIER_CONFIG[1] : TIER_CONFIG[effectiveTier]

    return {
      gpuTier,
      prefersReducedMotion,
      effectiveTier,
      canUseWebGL: effectiveTier > 0,
      canUsePostprocessing: effectiveTier === 2 && tierConfig.postprocessing,
      maxParticles: tierConfig.particles,
      dprCap: tierConfig.dpr,
    }
  }, [gpuTier, prefersReducedMotion, isLoading])
}
