'use client'

import { ReactNode, forwardRef } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'
import { cardHoverVariants } from '@/lib/animations'

type CardVariant = 'default' | 'elevated' | 'bordered' | 'interactive'
type CardPadding = 'none' | 'sm' | 'md' | 'lg'

interface CardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode
  variant?: CardVariant
  padding?: CardPadding
  className?: string
  href?: string
}

const variantClasses: Record<CardVariant, string> = {
  default: 'border border-border bg-base-100',
  elevated: 'border border-border bg-base-100 shadow-lg',
  bordered: 'border-2 border-border bg-base-100',
  interactive: `
    border border-border bg-base-100
    hover:border-border-hover hover:shadow-card-hover
    transition-all duration-300 ease-smooth
  `,
}

const paddingClasses: Record<CardPadding, string> = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

/**
 * Card component with variants and padding options
 * Supports motion effects for interactive variant
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      children,
      variant = 'default',
      padding = 'md',
      className,
      href,
      ...props
    },
    ref
  ) => {
    const isInteractive = variant === 'interactive'

    const cardContent = (
      <motion.div
        ref={ref}
        className={cn(
          'rounded-2xl',
          variantClasses[variant],
          paddingClasses[padding],
          className
        )}
        initial={isInteractive ? 'rest' : undefined}
        whileHover={isInteractive ? 'hover' : undefined}
        variants={isInteractive ? cardHoverVariants : undefined}
        {...props}
      >
        {children}
      </motion.div>
    )

    // If href is provided, wrap in anchor
    if (href) {
      return (
        <a href={href} className="block">
          {cardContent}
        </a>
      )
    }

    return cardContent
  }
)

Card.displayName = 'Card'
