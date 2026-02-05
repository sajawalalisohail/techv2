import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type ContainerSize = 'default' | 'wide' | 'narrow'

interface ContainerProps {
  children: ReactNode
  size?: ContainerSize
  className?: string
  as?: 'div' | 'section' | 'article' | 'main'
}

const sizeClasses: Record<ContainerSize, string> = {
  default: 'max-w-container', // 1280px
  wide: 'max-w-container-wide', // 1400px
  narrow: 'max-w-container-narrow', // 896px
}

/**
 * Container component for consistent max-width and padding
 */
export function Container({
  children,
  size = 'default',
  className,
  as: Component = 'div',
}: ContainerProps) {
  return (
    <Component
      className={cn('mx-auto px-6 md:px-8', sizeClasses[size], className)}
    >
      {children}
    </Component>
  )
}
