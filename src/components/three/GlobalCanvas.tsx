'use client'

import { Suspense, Component, ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { BackgroundScene } from './BackgroundScene'

/**
 * Error boundary to catch WebGL errors and fail silently
 */
class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback?: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback?: ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch() {
    // Fail silently in production - no console errors or toasts
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null
    }
    return this.props.children
  }
}

/**
 * Global R3F Canvas with proper camera setup
 * Uses "always" frameloop for continuous animation
 */
export function GlobalCanvas() {
  return (
    <WebGLErrorBoundary fallback={null}>
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      >
        <Canvas
          frameloop="always"
          dpr={[1, 1.5]}
          gl={{
            antialias: false,
            alpha: true,
            powerPreference: 'high-performance',
            stencil: false,
            depth: false,
          }}
          camera={{
            position: [0, 0, 8],
            fov: 60,
            near: 0.1,
            far: 100,
          }}
          style={{
            background: 'transparent',
          }}
          onCreated={({ gl }) => {
            // Suppress WebGL errors in production
            gl.debug.checkShaderErrors = false
          }}
        >
          <Suspense fallback={null}>
            <BackgroundScene />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  )
}
