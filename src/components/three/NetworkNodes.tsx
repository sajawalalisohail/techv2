'use client'

import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

interface NetworkNodesProps {
  count?: number
  mouseX?: number
  mouseY?: number
}

/**
 * Network nodes using THREE.Points (not InstancedMesh)
 * Max 60 nodes for performance
 */
export function NetworkNodes({ count = 60, mouseX = 0, mouseY = 0 }: NetworkNodesProps) {
  const pointsRef = useRef<THREE.Points>(null)
  const geometryRef = useRef<THREE.BufferGeometry>(null)

  // Limit to max 60 nodes
  const safeCount = Math.min(60, Math.max(10, count))

  // Generate initial node positions
  const initialPositions = useMemo(() => {
    const pos = new Float32Array(safeCount * 3)

    for (let i = 0; i < safeCount; i++) {
      // Bridge-like distribution - more horizontal spread
      pos[i * 3] = (Math.random() - 0.5) * 12
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4 - 2
    }

    return pos
  }, [safeCount])

  // Create mutable positions array for animation
  const positions = useMemo(() => {
    return new Float32Array(initialPositions)
  }, [initialPositions])

  // Animation: vertical drift + mouse parallax (0.5x)
  useFrame((state) => {
    if (!pointsRef.current || !geometryRef.current) return

    const time = state.clock.elapsedTime

    // Update positions with vertical drift
    for (let i = 0; i < safeCount; i++) {
      // Subtle vertical drift using sin wave
      positions[i * 3 + 1] = initialPositions[i * 3 + 1] + Math.sin(time * 0.5 + i) * 0.15
      // Slight horizontal sway
      positions[i * 3] = initialPositions[i * 3] + Math.cos(time * 0.3 + i * 0.5) * 0.05
    }

    // Update geometry
    const posAttr = geometryRef.current.attributes.position as THREE.BufferAttribute
    posAttr.array = positions
    posAttr.needsUpdate = true

    // Mouse parallax (network moves more - 0.5x for depth)
    pointsRef.current.position.x += (mouseX * 0.5 - pointsRef.current.position.x) * 0.03
    pointsRef.current.position.y += (mouseY * 0.5 - pointsRef.current.position.y) * 0.03
  })

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry ref={geometryRef}>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={safeCount}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        sizeAttenuation={true}
        transparent={true}
        opacity={0.8}
        color="#3B82F6"
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

// Export positions getter for ConnectionLines
export function getNodePositions(count: number): Float32Array {
  const safeCount = Math.min(60, Math.max(10, count))
  const pos = new Float32Array(safeCount * 3)

  for (let i = 0; i < safeCount; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 12
    pos[i * 3 + 1] = (Math.random() - 0.5) * 6
    pos[i * 3 + 2] = (Math.random() - 0.5) * 4 - 2
  }

  return pos
}
