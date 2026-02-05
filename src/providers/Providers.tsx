'use client'

import { ReactNode } from 'react'
import { PerformanceProvider } from './PerformanceProvider'

interface ProvidersProps {
  children: ReactNode
}

/**
 * Combined providers wrapper
 * Wraps the app with all necessary context providers
 */
export function Providers({ children }: ProvidersProps) {
  return <PerformanceProvider>{children}</PerformanceProvider>
}
