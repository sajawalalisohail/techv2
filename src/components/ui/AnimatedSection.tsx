'use client'

import { ReactNode, useRef } from 'react'
import { motion, useInView, Variants } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks'
import { fadeUpVariants, fadeInVariants, viewportOptions } from '@/lib/animations'

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  delay?: number
  variant?: 'fadeUp' | 'fadeIn'
  once?: boolean
  amount?: number | 'some' | 'all'
}

/**
 * Wrapper component that animates children when they enter the viewport
 * Respects reduced motion preferences
 */
export function AnimatedSection({
  children,
  className,
  delay = 0,
  variant = 'fadeUp',
  once = true,
  amount = 0.2,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, {
    once,
    amount,
    margin: viewportOptions.margin,
  })
  const prefersReducedMotion = useReducedMotion()

  // Use simple fade for reduced motion
  const variants: Variants = prefersReducedMotion
    ? fadeInVariants
    : variant === 'fadeUp'
      ? fadeUpVariants
      : fadeInVariants

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}

// ================================
// Animated Grid for staggered children
// ================================

interface AnimatedGridProps {
  children: ReactNode
  className?: string
  staggerDelay?: number
}

/**
 * Grid container that staggers animation of children
 */
export function AnimatedGrid({
  children,
  className,
  staggerDelay = 0.1,
}: AnimatedGridProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, {
    once: true,
    amount: 0.1,
    margin: viewportOptions.margin,
  })
  const prefersReducedMotion = useReducedMotion()

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : staggerDelay,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants: Variants = prefersReducedMotion
    ? fadeInVariants
    : fadeUpVariants

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={containerVariants}
    >
      {Array.isArray(children)
        ? children.map((child, index) => (
            <motion.div key={index} variants={itemVariants}>
              {child}
            </motion.div>
          ))
        : children}
    </motion.div>
  )
}
