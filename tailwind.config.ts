import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Base dark palette
        base: {
          DEFAULT: '#070A10',
          50: '#0A0E16',
          100: '#0D121C',
          200: '#121822',
          300: '#1A2030',
          400: '#242C3E',
        },
        // Accent blue with glow variants
        accent: {
          DEFAULT: '#3B82F6',
          dim: '#2563EB',
          bright: '#60A5FA',
          glow: 'rgba(59, 130, 246, 0.15)',
          'glow-strong': 'rgba(59, 130, 246, 0.25)',
        },
        // Text hierarchy
        text: {
          primary: '#F8FAFC',
          secondary: '#94A3B8',
          muted: '#64748B',
        },
        // Border colors
        border: {
          subtle: 'rgba(255, 255, 255, 0.06)',
          DEFAULT: 'rgba(255, 255, 255, 0.08)',
          hover: 'rgba(255, 255, 255, 0.12)',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-space-mono)', 'monospace'],
      },
      spacing: {
        '18': '4.5rem',
        'section-mobile': '3.5rem',
        'section-tablet': '4.5rem',
        'section-desktop': '6rem',
      },
      maxWidth: {
        'container': '1280px',
        'container-wide': '1400px',
        'container-narrow': '896px',
        'prose': '65ch',
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        'card-hover': '0 8px 32px rgba(59, 130, 246, 0.08)',
        'glow-sm': '0 0 20px rgba(59, 130, 246, 0.15)',
        'glow-md': '0 0 40px rgba(59, 130, 246, 0.1)',
        'glow-lg': '0 0 60px rgba(59, 130, 246, 0.15)',
      },
      animation: {
        'nebula-drift': 'nebula-drift 30s ease-in-out infinite',
        'nebula-drift-alt': 'nebula-drift-alt 25s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
      },
      keyframes: {
        'nebula-drift': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '25%': { transform: 'translate(-5%, 3%) scale(1.05)' },
          '50%': { transform: 'translate(3%, -2%) scale(0.98)' },
          '75%': { transform: 'translate(-2%, -4%) scale(1.02)' },
        },
        'nebula-drift-alt': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(4%, -3%) scale(1.03)' },
          '66%': { transform: 'translate(-3%, 2%) scale(0.97)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '0.8' },
        },
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}

export default config
