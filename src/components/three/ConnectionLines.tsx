'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface ConnectionLinesProps {
  nodeCount?: number
  mouseX?: number
  mouseY?: number
  opacity?: number
}

// Max 100 connections, distance threshold 2.5 units
const MAX_CONNECTIONS = 100
const DISTANCE_THRESHOLD = 2.5

/**
 * Connection lines using LineSegments with LineBasicMaterial
 */
export function ConnectionLines({ nodeCount = 40, mouseX = 0, mouseY = 0, opacity = 0.12 }: ConnectionLinesProps) {
  const linesRef = useRef<THREE.LineSegments>(null)
  const geometryRef = useRef<THREE.BufferGeometry>(null)
  const materialRef = useRef<THREE.LineBasicMaterial>(null)

  const safeCount = Math.min(60, Math.max(10, nodeCount))

  // Generate node positions (matching NetworkNodes)
  const nodePositions = useMemo(() => {
    const pos = new Float32Array(safeCount * 3)

    for (let i = 0; i < safeCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4 - 2
    }

    return pos
  }, [safeCount])

  // Store initial positions for drift animation reference
  const initialNodePositions = useMemo(() => {
    return new Float32Array(nodePositions)
  }, [nodePositions])

  // Current animated positions
  const currentNodePositions = useMemo(() => {
    return new Float32Array(nodePositions)
  }, [nodePositions])

  // Build connections between nearby nodes (max 100)
  const { linePositions, connectionCount } = useMemo(() => {
    const connections: number[] = []
    let count = 0

    for (let i = 0; i < safeCount && count < MAX_CONNECTIONS; i++) {
      for (let j = i + 1; j < safeCount && count < MAX_CONNECTIONS; j++) {
        const dx = nodePositions[i * 3] - nodePositions[j * 3]
        const dy = nodePositions[i * 3 + 1] - nodePositions[j * 3 + 1]
        const dz = nodePositions[i * 3 + 2] - nodePositions[j * 3 + 2]
        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz)

        if (distance < DISTANCE_THRESHOLD) {
          // Line from node i to node j
          connections.push(
            nodePositions[i * 3], nodePositions[i * 3 + 1], nodePositions[i * 3 + 2],
            nodePositions[j * 3], nodePositions[j * 3 + 1], nodePositions[j * 3 + 2]
          )
          count++
        }
      }
    }

    // Return empty array if no connections found
    if (connections.length === 0) {
      return { linePositions: new Float32Array(6), connectionCount: 0 }
    }

    return {
      linePositions: new Float32Array(connections),
      connectionCount: count,
    }
  }, [nodePositions, safeCount])

  // Store connection indices for updating positions
  const connectionIndices = useMemo(() => {
    const indices: Array<[number, number]> = []
    let count = 0

    for (let i = 0; i < safeCount && count < MAX_CONNECTIONS; i++) {
      for (let j = i + 1; j < safeCount && count < MAX_CONNECTIONS; j++) {
        const dx = nodePositions[i * 3] - nodePositions[j * 3]
        const dy = nodePositions[i * 3 + 1] - nodePositions[j * 3 + 1]
        const dz = nodePositions[i * 3 + 2] - nodePositions[j * 3 + 2]
        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz)

        if (distance < DISTANCE_THRESHOLD) {
          indices.push([i, j])
          count++
        }
      }
    }

    return indices
  }, [nodePositions, safeCount])

  // Animation: update line positions to follow drifting nodes
  useFrame((state) => {
    if (!linesRef.current || !geometryRef.current || connectionCount === 0) return

    const time = state.clock.elapsedTime

    // Update current node positions with same drift as NetworkNodes
    for (let i = 0; i < safeCount; i++) {
      currentNodePositions[i * 3] = initialNodePositions[i * 3] + Math.cos(time * 0.3 + i * 0.5) * 0.05
      currentNodePositions[i * 3 + 1] = initialNodePositions[i * 3 + 1] + Math.sin(time * 0.5 + i) * 0.15
      currentNodePositions[i * 3 + 2] = initialNodePositions[i * 3 + 2]
    }

    // Update line positions based on current node positions
    const posAttr = geometryRef.current.attributes.position as THREE.BufferAttribute
    const positions = posAttr.array as Float32Array

    for (let c = 0; c < connectionIndices.length; c++) {
      const [i, j] = connectionIndices[c]
      const lineIdx = c * 6

      // Point 1 (node i)
      positions[lineIdx] = currentNodePositions[i * 3]
      positions[lineIdx + 1] = currentNodePositions[i * 3 + 1]
      positions[lineIdx + 2] = currentNodePositions[i * 3 + 2]

      // Point 2 (node j)
      positions[lineIdx + 3] = currentNodePositions[j * 3]
      positions[lineIdx + 4] = currentNodePositions[j * 3 + 1]
      positions[lineIdx + 5] = currentNodePositions[j * 3 + 2]
    }

    posAttr.needsUpdate = true

    // Mouse parallax (same as nodes - 0.5x)
    linesRef.current.position.x += (mouseX * 0.5 - linesRef.current.position.x) * 0.03
    linesRef.current.position.y += (mouseY * 0.5 - linesRef.current.position.y) * 0.03

    // Smooth opacity transitions
    if (materialRef.current) {
      materialRef.current.opacity += (opacity - materialRef.current.opacity) * 0.05
    }
  })

  if (connectionCount === 0) return null

  return (
    <lineSegments ref={linesRef} frustumCulled={false}>
      <bufferGeometry ref={geometryRef}>
        <bufferAttribute
          attach="attributes-position"
          array={linePositions}
          count={connectionCount * 2}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial
        ref={materialRef}
        color="#3B82F6"
        transparent={true}
        opacity={opacity}
        depthWrite={false}
      />
    </lineSegments>
  )
}
