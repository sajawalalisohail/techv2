'use client'

import { ReactNode, forwardRef } from 'react'
import { cn } from '@/lib/utils'
import type { SectionId } from '@/types'

type SectionPadding = 'default' | 'compact' | 'none'

interface SectionProps {
  children: ReactNode
  id?: string
  sectionId?: SectionId
  padding?: SectionPadding
  className?: string
  as?: 'section' | 'div' | 'article'
}

const paddingClasses: Record<SectionPadding, string> = {
  default: 'py-14 md:py-18 lg:py-24',
  compact: 'py-10 md:py-14 lg:py-18',
  none: 'py-0',
}

/**
 * Section component with consistent vertical spacing
 * Supports data-section attribute for scroll tracking
 */
export const Section = forwardRef<HTMLElement, SectionProps>(
  (
    {
      children,
      id,
      sectionId,
      padding = 'default',
      className,
      as: Component = 'section',
    },
    ref
  ) => {
    return (
      <Component
        ref={ref as React.Ref<HTMLDivElement>}
        id={id}
        data-section={sectionId}
        className={cn('relative', paddingClasses[padding], className)}
      >
        {children}
      </Component>
    )
  }
)

Section.displayName = 'Section'
