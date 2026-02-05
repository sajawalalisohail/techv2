'use client'

import { useState, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Starfield } from './Starfield'
import { NetworkNodes } from './NetworkNodes'
import { ConnectionLines } from './ConnectionLines'
import { useBackgroundStore } from '@/stores/backgroundStore'

/**
 * Main background scene with mouse tracking and parallax
 * Integrates with background store for scene mode transitions
 */
export function BackgroundScene() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const { camera } = useThree()

  // Get state from background store
  const targetCameraZ = useBackgroundStore((state) => state.targetCameraZ)
  const starfieldOpacity = useBackgroundStore((state) => state.starfieldOpacity)
  const networkLineOpacity = useBackgroundStore((state) => state.networkLineOpacity)

  // Track mouse position (normalized -1 to 1)
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1
      const y = -(event.clientY / window.innerHeight) * 2 + 1
      setMouse({ x, y })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Camera parallax based on mouse + smooth z position transitions
  useFrame(() => {
    // Subtle camera offset based on mouse position
    camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.05
    camera.position.y += (mouse.y * 0.3 - camera.position.y) * 0.05

    // Smooth camera Z transition for intro/mode changes
    camera.position.z += (targetCameraZ - camera.position.z) * 0.03

    camera.lookAt(0, 0, 0)
  })

  return (
    <>
      {/* Ambient light */}
      <ambientLight intensity={0.5} />

      {/* Starfield - distant layer, slow parallax (0.2x) */}
      <Starfield
        count={800}
        mouseX={mouse.x}
        mouseY={mouse.y}
        opacity={starfieldOpacity}
      />

      {/* Network nodes - mid layer, medium parallax (0.5x) */}
      <NetworkNodes count={50} mouseX={mouse.x} mouseY={mouse.y} />

      {/* Connection lines - follows network nodes */}
      <ConnectionLines
        nodeCount={50}
        mouseX={mouse.x}
        mouseY={mouse.y}
        opacity={networkLineOpacity}
      />
    </>
  )
}
