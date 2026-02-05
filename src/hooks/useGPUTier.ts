'use client'

import { useState, useEffect } from 'react'
import { getGPUTier, TierResult } from 'detect-gpu'
import type { GPUTier } from '@/types'

interface UseGPUTierResult {
  tier: GPUTier
  isLoading: boolean
  isMobile: boolean
  gpu: string | undefined
}

/**
 * Hook to detect GPU capabilities and return appropriate tier
 * Tier 0: Low power / mobile - no WebGL
 * Tier 1: Integrated GPU - lite WebGL
 * Tier 2: Discrete GPU - full WebGL
 */
export function useGPUTier(): UseGPUTierResult {
  const [result, setResult] = useState<UseGPUTierResult>({
    tier: 1, // Default to tier 1 while loading
    isLoading: true,
    isMobile: false,
    gpu: undefined,
  })

  useEffect(() => {
    let mounted = true

    async function detectTier() {
      try {
        const gpuTier: TierResult = await getGPUTier({
          failIfMajorPerformanceCaveat: true,
          desktopTiers: [0, 15, 30, 60],
          mobileTiers: [0, 15, 30, 60],
        })

        if (!mounted) return

        // Map detect-gpu tiers to our simplified tiers
        // detect-gpu: 0=blocklisted, 1=>=15fps, 2=>=30fps, 3=>=60fps
        // our tiers:  0=no WebGL, 1=lite, 2=full
        let tier: GPUTier

        if (gpuTier.tier === 0 || gpuTier.isMobile) {
          // Blocklisted or mobile device
          tier = 0
        } else if (gpuTier.tier <= 2) {
          // Low to medium performance
          tier = 1
        } else {
          // High performance
          tier = 2
        }

        setResult({
          tier,
          isLoading: false,
          isMobile: gpuTier.isMobile ?? false,
          gpu: gpuTier.gpu,
        })
      } catch {
        // WebGL not available or detection failed
        if (!mounted) return

        setResult({
          tier: 0,
          isLoading: false,
          isMobile: false,
          gpu: undefined,
        })
      }
    }

    detectTier()

    return () => {
      mounted = false
    }
  }, [])

  return result
}
