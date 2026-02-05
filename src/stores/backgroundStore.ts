import { create } from 'zustand'
import type { SectionId, SectionMood, BackgroundStore, SceneMode } from '@/types'
import { lerp } from '@/lib/utils'

// Section mood definitions - how the background should look for each section
export const SECTION_MOODS: Record<SectionId, SectionMood> = {
  hero: {
    particleDensity: 1.0,
    particleSpeed: 0.3,
    networkOpacity: 0.8,
    colorPrimary: '#3B82F6', // Blue
    colorSecondary: '#8B5CF6', // Purple
    bloomIntensity: 0.4,
  },
  trust: {
    particleDensity: 0.6,
    particleSpeed: 0.15,
    networkOpacity: 0.4,
    colorPrimary: '#3B82F6',
    colorSecondary: '#06B6D4', // Cyan
    bloomIntensity: 0.2,
  },
  services: {
    particleDensity: 0.7,
    particleSpeed: 0.2,
    networkOpacity: 0.5,
    colorPrimary: '#0EA5E9', // Sky
    colorSecondary: '#3B82F6',
    bloomIntensity: 0.25,
  },
  process: {
    particleDensity: 0.5,
    particleSpeed: 0.25,
    networkOpacity: 0.6,
    colorPrimary: '#10B981', // Emerald
    colorSecondary: '#06B6D4',
    bloomIntensity: 0.2,
  },
  work: {
    particleDensity: 0.8,
    particleSpeed: 0.15,
    networkOpacity: 0.5,
    colorPrimary: '#8B5CF6', // Purple
    colorSecondary: '#3B82F6',
    bloomIntensity: 0.3,
  },
  standards: {
    particleDensity: 0.4,
    particleSpeed: 0.1,
    networkOpacity: 0.3,
    colorPrimary: '#06B6D4',
    colorSecondary: '#3B82F6',
    bloomIntensity: 0.15,
  },
  faq: {
    particleDensity: 0.5,
    particleSpeed: 0.15,
    networkOpacity: 0.4,
    colorPrimary: '#3B82F6',
    colorSecondary: '#8B5CF6',
    bloomIntensity: 0.2,
  },
  cta: {
    particleDensity: 0.9,
    particleSpeed: 0.2,
    networkOpacity: 0.7,
    colorPrimary: '#3B82F6',
    colorSecondary: '#8B5CF6',
    bloomIntensity: 0.35,
  },
  footer: {
    particleDensity: 0.3,
    particleSpeed: 0.1,
    networkOpacity: 0.2,
    colorPrimary: '#3B82F6',
    colorSecondary: '#64748B',
    bloomIntensity: 0.1,
  },
}

// Scene mode opacity configurations
const SCENE_MODE_CONFIG: Record<SceneMode, { starfieldOpacity: number; networkLineOpacity: number; cameraZ: number }> = {
  INTRO: {
    starfieldOpacity: 0.3,
    networkLineOpacity: 0.12,
    cameraZ: 5,
  },
  DEFAULT: {
    starfieldOpacity: 0.6,
    networkLineOpacity: 0.12,
    cameraZ: 8,
  },
  FOCUS_MODE: {
    starfieldOpacity: 0.3,
    networkLineOpacity: 0.4,
    cameraZ: 8,
  },
}

// Lerp factor for smooth transitions (lower = smoother)
const LERP_FACTOR = 0.05

/**
 * Lerp a SectionMood object
 */
function lerpMood(current: SectionMood, target: SectionMood, factor: number): SectionMood {
  return {
    particleDensity: lerp(current.particleDensity, target.particleDensity, factor),
    particleSpeed: lerp(current.particleSpeed, target.particleSpeed, factor),
    networkOpacity: lerp(current.networkOpacity, target.networkOpacity, factor),
    colorPrimary: target.colorPrimary, // Colors transition instantly
    colorSecondary: target.colorSecondary,
    bloomIntensity: lerp(current.bloomIntensity, target.bloomIntensity, factor),
  }
}

/**
 * Check if two moods are approximately equal
 */
function moodsEqual(a: SectionMood, b: SectionMood, threshold = 0.01): boolean {
  return (
    Math.abs(a.particleDensity - b.particleDensity) < threshold &&
    Math.abs(a.particleSpeed - b.particleSpeed) < threshold &&
    Math.abs(a.networkOpacity - b.networkOpacity) < threshold &&
    Math.abs(a.bloomIntensity - b.bloomIntensity) < threshold
  )
}

/**
 * Zustand store for background state
 * Handles section-driven parameter morphing and scene modes
 */
export const useBackgroundStore = create<BackgroundStore>((set, get) => ({
  activeSection: 'hero',
  current: { ...SECTION_MOODS.hero },
  target: { ...SECTION_MOODS.hero },
  transitionProgress: 1,
  // Scene mode state
  sceneMode: 'INTRO' as SceneMode,
  introComplete: false,
  cameraZ: SCENE_MODE_CONFIG.INTRO.cameraZ,
  targetCameraZ: SCENE_MODE_CONFIG.DEFAULT.cameraZ,
  starfieldOpacity: SCENE_MODE_CONFIG.INTRO.starfieldOpacity,
  networkLineOpacity: SCENE_MODE_CONFIG.INTRO.networkLineOpacity,

  setActiveSection: (section: SectionId) => {
    const newTarget = SECTION_MOODS[section]
    set({
      activeSection: section,
      target: newTarget,
      transitionProgress: 0,
    })
  },

  setSceneMode: (mode: SceneMode) => {
    const config = SCENE_MODE_CONFIG[mode]
    set({
      sceneMode: mode,
      targetCameraZ: config.cameraZ,
      starfieldOpacity: config.starfieldOpacity,
      networkLineOpacity: config.networkLineOpacity,
    })
  },

  setIntroComplete: () => {
    const config = SCENE_MODE_CONFIG.DEFAULT
    set({
      introComplete: true,
      sceneMode: 'DEFAULT',
      targetCameraZ: config.cameraZ,
      starfieldOpacity: config.starfieldOpacity,
      networkLineOpacity: config.networkLineOpacity,
    })
  },

  tick: (delta: number) => {
    const state = get()

    // Lerp camera Z position
    if (Math.abs(state.cameraZ - state.targetCameraZ) > 0.01) {
      set({
        cameraZ: lerp(state.cameraZ, state.targetCameraZ, LERP_FACTOR * delta * 60),
      })
    }

    // Skip mood lerp if already at target
    if (moodsEqual(state.current, state.target)) {
      if (state.transitionProgress !== 1) {
        set({ transitionProgress: 1 })
      }
      return
    }

    // Lerp towards target
    const newCurrent = lerpMood(state.current, state.target, LERP_FACTOR * delta * 60)
    const newProgress = Math.min(state.transitionProgress + LERP_FACTOR * delta * 60, 1)

    set({
      current: newCurrent,
      transitionProgress: newProgress,
    })
  },
}))
