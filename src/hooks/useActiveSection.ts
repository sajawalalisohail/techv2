'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import type { SectionId } from '@/types'

interface UseActiveSectionOptions {
  threshold?: number
  rootMargin?: string
}

/**
 * Hook to track which section is currently most visible in the viewport
 * Uses IntersectionObserver for efficient tracking
 */
export function useActiveSection(
  options: UseActiveSectionOptions = {}
): SectionId {
  const { threshold = 0.3, rootMargin = '-10% 0px -10% 0px' } = options
  const [activeSection, setActiveSection] = useState<SectionId>('hero')
  const sectionsRef = useRef<Map<SectionId, IntersectionObserverEntry>>(
    new Map()
  )

  const updateActiveSection = useCallback(() => {
    const entries = Array.from(sectionsRef.current.entries())

    // Find the section with the highest intersection ratio
    let maxRatio = 0
    let mostVisible: SectionId = 'hero'

    for (const [sectionId, entry] of entries) {
      if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
        maxRatio = entry.intersectionRatio
        mostVisible = sectionId
      }
    }

    // Only update if we found an intersecting section
    if (maxRatio > 0) {
      setActiveSection(mostVisible)
    }
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const sectionId = entry.target.getAttribute(
            'data-section'
          ) as SectionId
          if (sectionId) {
            sectionsRef.current.set(sectionId, entry)
          }
        })
        updateActiveSection()
      },
      {
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
        rootMargin,
      }
    )

    // Observe all sections with data-section attribute
    const sections = document.querySelectorAll('[data-section]')
    sections.forEach((section) => observer.observe(section))

    return () => {
      observer.disconnect()
      sectionsRef.current.clear()
    }
  }, [threshold, rootMargin, updateActiveSection])

  return activeSection
}

/**
 * Hook to register a section for tracking
 * Returns props to spread on the section element
 */
export function useSectionRef(sectionId: SectionId) {
  return {
    'data-section': sectionId,
  }
}
