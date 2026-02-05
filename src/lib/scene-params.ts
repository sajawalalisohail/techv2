import type { SectionId, SectionMood } from '@/types'

/**
 * Section mood definitions for background morphing
 * These parameters control the visual appearance of the 3D background
 * as the user scrolls through different sections
 */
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

/**
 * Get interpolated mood between two sections
 * Useful for smooth transitions during scroll
 */
export function interpolateMoods(
  from: SectionMood,
  to: SectionMood,
  progress: number
): SectionMood {
  const lerp = (a: number, b: number) => a + (b - a) * progress

  return {
    particleDensity: lerp(from.particleDensity, to.particleDensity),
    particleSpeed: lerp(from.particleSpeed, to.particleSpeed),
    networkOpacity: lerp(from.networkOpacity, to.networkOpacity),
    colorPrimary: progress < 0.5 ? from.colorPrimary : to.colorPrimary,
    colorSecondary: progress < 0.5 ? from.colorSecondary : to.colorSecondary,
    bloomIntensity: lerp(from.bloomIntensity, to.bloomIntensity),
  }
}

/**
 * Default mood for initial state
 */
export const DEFAULT_MOOD: SectionMood = SECTION_MOODS.hero
