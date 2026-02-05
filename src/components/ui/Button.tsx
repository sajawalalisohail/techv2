'use client'

import { ReactNode, forwardRef } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'
import { buttonGlowVariants, tapVariants } from '@/lib/animations'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  loading?: boolean
  href?: string
  className?: string
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: `
    bg-accent hover:bg-accent-dim text-white
    shadow-glow-sm hover:shadow-glow-md
    border border-accent/50
  `,
  secondary: `
    bg-base-200 hover:bg-base-300 text-text-primary
    border border-border hover:border-border-hover
  `,
  ghost: `
    bg-transparent hover:bg-base-200 text-text-secondary
    hover:text-text-primary
  `,
  outline: `
    bg-transparent border border-border text-text-primary
    hover:border-border-hover hover:bg-base-100
  `,
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm gap-2',
  md: 'h-11 px-6 text-base gap-2',
  lg: 'h-14 px-8 text-lg gap-3',
}

/**
 * Button component with variants, sizes, and motion effects
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      icon,
      iconPosition = 'right',
      loading = false,
      href,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseClasses = `
      inline-flex items-center justify-center
      font-medium rounded-xl
      transition-colors duration-200 ease-smooth
      focus-ring
      disabled:opacity-50 disabled:cursor-not-allowed
    `

    const content = (
      <>
        {icon && iconPosition === 'left' && (
          <span className="flex-shrink-0">{icon}</span>
        )}
        <span>{children}</span>
        {icon && iconPosition === 'right' && (
          <span className="flex-shrink-0">{icon}</span>
        )}
        {loading && (
          <svg
            className="animate-spin h-4 w-4 ml-2"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
      </>
    )

    // If href is provided, render as anchor
    if (href) {
      return (
        <motion.a
          href={href}
          className={cn(
            baseClasses,
            variantClasses[variant],
            sizeClasses[size],
            className
          )}
          initial="rest"
          whileHover="hover"
          whileTap="tap"
          variants={{
            ...buttonGlowVariants,
            ...tapVariants,
          }}
        >
          {content}
        </motion.a>
      )
    }

    return (
      <motion.button
        ref={ref}
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        disabled={disabled || loading}
        initial="rest"
        whileHover={!disabled ? 'hover' : undefined}
        whileTap={!disabled ? 'tap' : undefined}
        variants={{
          ...buttonGlowVariants,
          ...tapVariants,
        }}
        {...props}
      >
        {content}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'
