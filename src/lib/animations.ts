import { Variants } from 'framer-motion'

// Custom easing curve - smooth and premium feel
export const easeSmooth = [0.22, 1, 0.36, 1] as const

// Duration presets
export const duration = {
  micro: 0.15,
  standard: 0.3,
  emphasis: 0.5,
  slow: 0.8,
} as const

// ================================
// Reveal Animations
// ================================

/**
 * Fade up reveal - most common animation
 */
export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: duration.emphasis,
      ease: easeSmooth,
    },
  },
}

/**
 * Fade in only (no movement)
 */
export const fadeInVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: duration.standard,
      ease: 'easeOut',
    },
  },
}

/**
 * Scale up from slightly smaller
 */
export const scaleUpVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: duration.standard,
      ease: easeSmooth,
    },
  },
}

/**
 * Slide in from left
 */
export const slideInLeftVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -24,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: duration.emphasis,
      ease: easeSmooth,
    },
  },
}

/**
 * Slide in from right
 */
export const slideInRightVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 24,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: duration.emphasis,
      ease: easeSmooth,
    },
  },
}

// ================================
// Container Animations (Stagger)
// ================================

/**
 * Stagger container - standard speed
 */
export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

/**
 * Stagger container - faster for lists
 */
export const staggerFastVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
}

/**
 * Stagger container - slower for emphasis
 */
export const staggerSlowVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

// ================================
// Interactive Animations
// ================================

/**
 * Card hover animation
 */
export const cardHoverVariants: Variants = {
  rest: {
    scale: 1,
    boxShadow: '0 0 0 rgba(59, 130, 246, 0)',
  },
  hover: {
    scale: 1.02,
    boxShadow: '0 8px 32px rgba(59, 130, 246, 0.08)',
    transition: {
      duration: duration.standard,
      ease: 'easeOut',
    },
  },
}

/**
 * Button glow animation
 */
export const buttonGlowVariants: Variants = {
  rest: {
    boxShadow: '0 0 0 rgba(59, 130, 246, 0.3)',
  },
  hover: {
    boxShadow: '0 0 20px rgba(59, 130, 246, 0.4)',
    transition: {
      duration: duration.micro,
    },
  },
}

/**
 * Icon rotation (for expandable items)
 */
export const rotateVariants: Variants = {
  collapsed: {
    rotate: 0,
  },
  expanded: {
    rotate: 180,
    transition: {
      duration: duration.micro,
    },
  },
}

/**
 * Tap scale effect
 */
export const tapVariants: Variants = {
  tap: {
    scale: 0.98,
  },
}

// ================================
// Spring Configurations
// ================================

export const springConfig = {
  gentle: { type: 'spring', stiffness: 100, damping: 15 },
  snappy: { type: 'spring', stiffness: 300, damping: 25 },
  bouncy: { type: 'spring', stiffness: 400, damping: 10 },
} as const

// ================================
// Viewport Options for whileInView
// ================================

export const viewportOptions = {
  once: true,
  margin: '-100px 0px',
} as const

export const viewportOptionsEager = {
  once: true,
  margin: '-50px 0px',
} as const
