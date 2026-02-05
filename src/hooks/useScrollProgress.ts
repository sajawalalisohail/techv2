'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

interface UseScrollProgressOptions {
  /**
   * Start progress when element top reaches this % from viewport top
   * Default: 0 (starts when element enters viewport)
   */
  start?: number
  /**
   * End progress when element bottom reaches this % from viewport top
   * Default: 1 (ends when element leaves viewport)
   */
  end?: number
}

/**
 * Hook to track scroll progress through a section (0 to 1)
 * Returns ref to attach to the element and current progress value
 */
export function useScrollProgress(options: UseScrollProgressOptions = {}) {
  const { start = 0, end = 1 } = options
  const ref = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(0)

  const updateProgress = useCallback(() => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const windowHeight = window.innerHeight
    const elementHeight = rect.height

    // Calculate progress based on element position
    // 0 = element just entering viewport
    // 1 = element just leaving viewport
    const startPoint = windowHeight * (1 - start)
    const endPoint = -elementHeight + windowHeight * end

    const rawProgress = (startPoint - rect.top) / (startPoint - endPoint)
    const clampedProgress = Math.max(0, Math.min(1, rawProgress))

    setProgress(clampedProgress)
  }, [start, end])

  useEffect(() => {
    if (typeof window === 'undefined') return

    // Initial calculation
    updateProgress()

    // Use passive scroll listener for performance
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [updateProgress])

  return { ref, progress }
}

/**
 * Hook to get scroll progress for a pinned section
 * Used with GSAP ScrollTrigger pinned elements
 */
export function usePinnedScrollProgress(
  triggerRef: React.RefObject<HTMLElement>,
  scrollDistance: number
) {
  const [progress, setProgress] = useState(0)

  const updateProgress = useCallback(() => {
    if (!triggerRef.current) return

    const rect = triggerRef.current.getBoundingClientRect()
    const windowHeight = window.innerHeight

    // For pinned elements, progress is based on how far past the pin start we've scrolled
    // The trigger element stays fixed while we scroll through scrollDistance
    if (rect.top <= 0 && rect.top >= -scrollDistance) {
      // We're in the pinned zone
      const pinProgress = Math.abs(rect.top) / scrollDistance
      setProgress(Math.max(0, Math.min(1, pinProgress)))
    } else if (rect.top > 0) {
      // Before pin
      setProgress(0)
    } else {
      // After pin
      setProgress(1)
    }
  }, [triggerRef, scrollDistance])

  useEffect(() => {
    if (typeof window === 'undefined') return

    updateProgress()

    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [updateProgress])

  return progress
}
