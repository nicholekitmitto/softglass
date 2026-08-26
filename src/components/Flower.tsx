import { useMemo } from 'react'
import * as THREE from 'three'
import type { ThreeElements } from '@react-three/fiber'

type FlowerProps = ThreeElements['group'] & {
  color?: string
  petals?: number
  /** Outer radius of the petal tips */
  radius?: number
  /** How deep the notches between petals are (0–1 of radius) */
  notch?: number
  /** Extrusion thickness */
  depth?: number
}

function createFlowerShape(petals: number, radius: number, notch: number) {
  const shape = new THREE.Shape()
  const inner = radius * notch
  const step = (Math.PI * 2) / petals

  for (let i = 0; i < petals; i++) {
    const a = i * step - Math.PI / 2
    const aMid = a + step / 2
    const aNext = a + step

    const x0 = Math.cos(a) * inner
    const y0 = Math.sin(a) * inner
    const xt = Math.cos(aMid) * radius
    const yt = Math.sin(aMid) * radius
    const x1 = Math.cos(aNext) * inner
    const y1 = Math.sin(aNext) * inner

    // Fat, rounded petals (like the soft “inflated” sticker look)
    const cp1x = Math.cos(a + step * 0.18) * radius * 0.92
    const cp1y = Math.sin(a + step * 0.18) * radius * 0.92
    const cp2x = Math.cos(aMid - step * 0.12) * radius * 1.02
    const cp2y = Math.sin(aMid - step * 0.12) * radius * 1.02
    const cp3x = Math.cos(aMid + step * 0.12) * radius * 1.02
    const cp3y = Math.sin(aMid + step * 0.12) * radius * 1.02
    const cp4x = Math.cos(aNext - step * 0.18) * radius * 0.92
    const cp4y = Math.sin(aNext - step * 0.18) * radius * 0.92

    if (i === 0) shape.moveTo(x0, y0)
    shape.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, xt, yt)
    shape.bezierCurveTo(cp3x, cp3y, cp4x, cp4y, x1, y1)
  }

  shape.closePath()
  return shape
}

export function Flower({
  color = '#ff6eb4',
  petals = 5,
  radius = 0.85,
  notch = 0.42,
  depth = 0.28,
  ...props
}: FlowerProps) {
  const geometry = useMemo(() => {
    const shape = createFlowerShape(petals, radius, notch)
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth,
      curveSegments: 64,
      bevelEnabled: true,
      bevelThickness: depth * 0.55,
      bevelSize: radius * 0.14,
      bevelOffset: 0,
      bevelSegments: 10,
    })
    geo.center()
    return geo
  }, [petals, radius, notch, depth])

  return (
    <group {...props}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color={color}
          roughness={0.22}
          metalness={0}
          clearcoat={1}
          clearcoatRoughness={0.15}
        />
      </mesh>
    </group>
  )
}
