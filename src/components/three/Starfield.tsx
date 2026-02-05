'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface StarfieldProps {
  count?: number
  mouseX?: number
  mouseY?: number
  opacity?: number
}

/**
 * Starfield using THREE.Points with soft glowing particles
 */
export function Starfield({ count = 800, mouseX = 0, mouseY = 0, opacity = 0.6 }: StarfieldProps) {
  const pointsRef = useRef<THREE.Points>(null)
  const materialRef = useRef<THREE.PointsMaterial>(null)

  // Generate star positions
  const positions = useMemo(() => {
    const safeCount = Math.max(100, count)
    const pos = new Float32Array(safeCount * 3)

    for (let i = 0; i < safeCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15 - 5
    }

    return pos
  }, [count])

  // Animation: slow rotation + mouse parallax (0.2x) + dynamic opacity
  useFrame((state) => {
    if (!pointsRef.current) return

    // Slow ambient rotation
    pointsRef.current.rotation.y += 0.0002
    pointsRef.current.rotation.x += 0.0001

    // Mouse parallax (starfield moves less - 0.2x for depth)
    pointsRef.current.position.x += (mouseX * 0.2 - pointsRef.current.position.x) * 0.02
    pointsRef.current.position.y += (mouseY * 0.2 - pointsRef.current.position.y) * 0.02

    // Smooth opacity transitions
    if (materialRef.current) {
      materialRef.current.opacity += (opacity - materialRef.current.opacity) * 0.05
    }
  })

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={positions.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        size={0.05}
        sizeAttenuation={true}
        transparent={true}
        opacity={opacity}
        color="#ffffff"
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}
