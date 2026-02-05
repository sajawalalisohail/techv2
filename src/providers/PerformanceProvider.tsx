'use client'

import { createContext, useContext, ReactNode } from 'react'
import { usePerformanceProfile } from '@/hooks/usePerformanceProfile'
import type { PerformanceProfile } from '@/types'

// Default context value (tier 1 as safe default)
const defaultProfile: PerformanceProfile = {
  gpuTier: 1,
  prefersReducedMotion: false,
  effectiveTier: 1,
  canUseWebGL: true,
  canUsePostprocessing: false,
  maxParticles: 500,
  dprCap: 1,
}

const PerformanceContext = createContext<PerformanceProfile>(defaultProfile)

interface PerformanceProviderProps {
  children: ReactNode
}

/**
 * Provider that makes performance profile available throughout the app
 * Must be used within a client component boundary
 */
export function PerformanceProvider({ children }: PerformanceProviderProps) {
  const profile = usePerformanceProfile()

  return (
    <PerformanceContext.Provider value={profile}>
      {children}
    </PerformanceContext.Provider>
  )
}

/**
 * Hook to access performance profile from context
 */
export function usePerformance(): PerformanceProfile {
  const context = useContext(PerformanceContext)
  if (!context) {
    throw new Error('usePerformance must be used within a PerformanceProvider')
  }
  return context
}
