'use client'

import { Suspense, lazy, Component, ReactNode } from 'react'
import { NebulaAtmosphere } from './NebulaAtmosphere'

// Dynamically import the 3D canvas to avoid SSR issues
const GlobalCanvas = lazy(() =>
  import('@/components/three/GlobalCanvas').then((mod) => ({
    default: mod.GlobalCanvas,
  }))
)

/**
 * Error boundary that falls back to CSS-only on WebGL failure
 */
class CanvasErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch() {
    // Fail silently - CSS nebula will show instead
  }

  render() {
    if (this.state.hasError) {
      return null // CSS nebula is already rendered below
    }
    return this.props.children
  }
}

/**
 * Global background orchestrator
 * - Layer A: CSS Nebula (always on, performant)
 * - Layers B+C: WebGL (with error boundary fallback)
 */
export function GlobalBackground() {
  return (
    <div className="fixed inset-0 -z-10" aria-hidden="true">
      {/* Layer A: CSS Nebula - always renders as base layer */}
      <NebulaAtmosphere />

      {/* Layers B+C: WebGL content - wrapped in error boundary */}
      <CanvasErrorBoundary>
        <Suspense fallback={null}>
          <GlobalCanvas />
        </Suspense>
      </CanvasErrorBoundary>
    </div>
  )
}
