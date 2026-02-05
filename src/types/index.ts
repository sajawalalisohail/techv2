// ================================
// GPU Tier Types
// ================================

export type GPUTier = 0 | 1 | 2

export interface GPUCapabilities {
  tier: GPUTier
  reason: 'low-power' | 'integrated' | 'discrete' | 'no-webgl' | 'reduced-motion'
}

export interface PerformanceProfile {
  gpuTier: GPUTier
  prefersReducedMotion: boolean
  effectiveTier: GPUTier
  canUseWebGL: boolean
  canUsePostprocessing: boolean
  maxParticles: number
  dprCap: number
}

// ================================
// Section Types
// ================================

export type SectionId =
  | 'hero'
  | 'trust'
  | 'services'
  | 'process'
  | 'work'
  | 'standards'
  | 'faq'
  | 'cta'
  | 'footer'

export interface SectionMood {
  particleDensity: number
  particleSpeed: number
  networkOpacity: number
  colorPrimary: string
  colorSecondary: string
  bloomIntensity: number
}

// ================================
// Component Props Types
// ================================

export interface ServiceItem {
  number: string
  title: string
  description: string
  bullets?: string[]
  icon?: string
  featured?: boolean
}

export interface ProcessStep {
  number: number
  title: string
  description: string
  icon?: string
}

export interface CaseStudy {
  title: string
  client: string
  description: string
  metrics: Array<{
    value: string
    label: string
  }>
  image?: string
  tags?: string[]
  href?: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface NavigationLink {
  label: string
  href: string
}

export interface NavigationColumn {
  title: string
  links: NavigationLink[]
}

export interface SocialLink {
  platform: string
  href: string
  icon: string
}

// ================================
// Scene Mode Types
// ================================

export type SceneMode = 'DEFAULT' | 'FOCUS_MODE' | 'INTRO'

// ================================
// Background State Types
// ================================

export interface BackgroundState {
  activeSection: SectionId
  current: SectionMood
  target: SectionMood
  transitionProgress: number
  // New: Scene mode for special effects
  sceneMode: SceneMode
  introComplete: boolean
  cameraZ: number
  targetCameraZ: number
  starfieldOpacity: number
  networkLineOpacity: number
}

export interface BackgroundActions {
  setActiveSection: (section: SectionId) => void
  tick: (delta: number) => void
  // New: Mode controls
  setSceneMode: (mode: SceneMode) => void
  setIntroComplete: () => void
}

export type BackgroundStore = BackgroundState & BackgroundActions
