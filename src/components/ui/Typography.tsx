import { ReactNode, ElementType, ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/utils'

// ================================
// Heading Component
// ================================

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6

interface HeadingProps {
  level: HeadingLevel
  children: ReactNode
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

const headingClasses: Record<HeadingLevel, string> = {
  1: 'text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance',
  2: 'text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance',
  3: 'text-2xl md:text-3xl font-semibold tracking-tight',
  4: 'text-xl md:text-2xl font-semibold',
  5: 'text-lg md:text-xl font-medium',
  6: 'text-base font-medium',
}

/**
 * Heading component with semantic levels and consistent styling
 */
export function Heading({
  level,
  children,
  className,
  as,
}: HeadingProps) {
  const Tag = as || (`h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6')

  return (
    <Tag className={cn('text-text-primary', headingClasses[level], className)}>
      {children}
    </Tag>
  )
}

// ================================
// Text Component
// ================================

type TextVariant = 'body' | 'lead' | 'small' | 'caption'
type TextColor = 'primary' | 'secondary' | 'muted'

interface TextProps {
  children: ReactNode
  variant?: TextVariant
  color?: TextColor
  className?: string
  as?: 'p' | 'span' | 'div'
}

const textVariantClasses: Record<TextVariant, string> = {
  body: 'text-base leading-relaxed',
  lead: 'text-lg md:text-xl leading-relaxed',
  small: 'text-sm leading-relaxed',
  caption: 'text-xs leading-normal',
}

const textColorClasses: Record<TextColor, string> = {
  primary: 'text-text-primary',
  secondary: 'text-text-secondary',
  muted: 'text-text-muted',
}

/**
 * Text component for body text with variants and colors
 */
export function Text({
  children,
  variant = 'body',
  color = 'primary',
  className,
  as = 'p',
}: TextProps) {
  const Tag = as

  return (
    <Tag
      className={cn(textVariantClasses[variant], textColorClasses[color], className)}
    >
      {children}
    </Tag>
  )
}

// ================================
// Label Component (Space Mono)
// ================================

type LabelSize = 'xs' | 'sm'

interface LabelProps {
  children: ReactNode
  size?: LabelSize
  className?: string
  as?: 'span' | 'div' | 'p'
}

const labelSizeClasses: Record<LabelSize, string> = {
  xs: 'text-[10px]',
  sm: 'text-xs',
}

/**
 * Label component using Space Mono font
 * For tags, numbers, and metric labels
 */
export function Label({
  children,
  size = 'sm',
  className,
  as = 'span',
}: LabelProps) {
  const Tag = as

  return (
    <Tag
      className={cn(
        'font-mono uppercase tracking-wider text-text-muted',
        labelSizeClasses[size],
        className
      )}
    >
      {children}
    </Tag>
  )
}

// ================================
// Gradient Text
// ================================

interface GradientTextProps {
  children: ReactNode
  className?: string
  variant?: 'default' | 'accent'
}

/**
 * Text with gradient effect
 */
export function GradientText({
  children,
  className,
  variant = 'default',
}: GradientTextProps) {
  return (
    <span
      className={cn(
        variant === 'default' ? 'text-gradient' : 'text-gradient-accent',
        className
      )}
    >
      {children}
    </span>
  )
}
