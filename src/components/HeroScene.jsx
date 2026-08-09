import { useRef, useMemo, useState, useLayoutEffect, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Points, PointMaterial } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'

// Depth the decorative shapes sit at, and how much clear space to leave
// between them and the hero text (world units).
const SHAPE_Z = -3
const PAD = 1
const MIN_SCALE = 0.4
// Keeps shapes off the viewport edge, and out from under the fixed navbar.
const EDGE_INSET = 0.35
const NAV_CLEAR_PX = 120

function ParticleField({ count = 1800, still = false }) {
  const pointsRef = useRef()

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 8
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [count])

  useFrame((state, delta) => {
    const p = pointsRef.current
    if (!p || still) return
    p.rotation.y += delta * 0.035
    p.rotation.x = THREE.MathUtils.lerp(p.rotation.x, state.pointer.y * 0.15, 0.02)
    p.rotation.z = THREE.MathUtils.lerp(p.rotation.z, state.pointer.x * 0.1, 0.02)
  })

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#7dd3fc"
        size={0.045}
        sizeAttenuation
        depthWrite={false}
        opacity={0.75}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  )
}

function FloatingShape({ position, scale, geometry, color, speed = 1, still = false }) {
  const meshRef = useRef()
  useFrame((state, delta) => {
    const m = meshRef.current
    if (!m || still) return
    m.rotation.x += delta * 0.15 * speed
    m.rotation.y += delta * 0.22 * speed
  })
  return (
    <Float
      speed={still ? 0 : speed}
      rotationIntensity={still ? 0 : 0.5}
      floatIntensity={still ? 0 : 1.2}
    >
      <mesh ref={meshRef} position={position} scale={scale} rotation={still ? [0.4, 0.6, 0] : undefined}>
        {geometry}
        <meshStandardMaterial color={color} wireframe emissive={color} emissiveIntensity={0.5} />
      </mesh>
    </Float>
  )
}

// `radius` is the circumscribed radius used for clearance maths, and `order`
// the bands each shape prefers to occupy.
const SHAPES = [
  {
    key: 'icosahedron',
    radius: 1.15,
    color: '#7dd3fc',
    speed: 0.8,
    geometry: <icosahedronGeometry args={[1.15, 0]} />,
    order: ['left', 'below', 'above', 'right'],
  },
  {
    key: 'torus',
    radius: 1.35,
    color: '#a78bfa',
    speed: 1.1,
    geometry: <torusGeometry args={[1, 0.35, 16, 64]} />,
    order: ['right', 'below', 'left', 'above'],
  },
  {
    key: 'octahedron',
    radius: 0.85,
    color: '#f472b6',
    speed: 0.6,
    geometry: <octahedronGeometry args={[0.85, 0]} />,
    order: ['right', 'above', 'below', 'left'],
  },
]

// Where successive shapes sit along a band, as a fraction of the usable
// half-extent, so two shapes sharing a band don't stack on each other.
const CROSS_SLOTS = [-0.62, 0.58]
// Beyond this, a band gets cluttered — better to drop the shape entirely.
const MAX_PER_BAND = 2

// Measures the hero text block and lays the shapes out in whatever space is
// left around it, so nothing ever sits on top of the copy.
function Decorations({ safeRef, still }) {
  const { size, camera, viewport } = useThree()
  const [rect, setRect] = useState(null)
  const [tick, setTick] = useState(0)

  useLayoutEffect(() => {
    const el = safeRef?.current
    if (!el) {
      // Canvas children mount inside their own root, so the DOM ref may not be
      // assigned yet on the first pass.
      const id = requestAnimationFrame(() => setTick((t) => t + 1))
      return () => cancelAnimationFrame(id)
    }

    const hero = el.parentElement
    const measure = () => {
      const r = el.getBoundingClientRect()
      const h = hero.getBoundingClientRect()
      setRect({ left: r.left - h.left, top: r.top - h.top, width: r.width, height: r.height })
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    ro.observe(hero)
    return () => ro.disconnect()
  }, [safeRef, tick])

  const placements = useMemo(() => {
    if (!rect || !size.width || !size.height) return []

    const vp = viewport.getCurrentViewport(camera, [0, 0, SHAPE_Z])
    const halfW = vp.width / 2
    const halfH = vp.height / 2
    const toWorldX = (px) => ((px / size.width) * 2 - 1) * halfW
    const toWorldY = (py) => -((py / size.height) * 2 - 1) * halfH

    const box = {
      xMin: toWorldX(rect.left),
      xMax: toWorldX(rect.left + rect.width),
      yMax: toWorldY(rect.top),
      yMin: toWorldY(rect.top + rect.height),
    }

    const navClear = (NAV_CLEAR_PX / size.height) * vp.height

    const bands = {
      left: { lo: -halfW + EDGE_INSET, hi: box.xMin - PAD, axis: 'x' },
      right: { lo: box.xMax + PAD, hi: halfW - EDGE_INSET, axis: 'x' },
      below: { lo: -halfH + EDGE_INSET, hi: box.yMin - PAD, axis: 'y' },
      above: { lo: box.yMax + PAD, hi: halfH - navClear, axis: 'y' },
    }

    const used = { left: 0, right: 0, above: 0, below: 0 }

    return SHAPES.map((shape) => {
      for (const name of shape.order) {
        const band = bands[name]
        if (used[name] >= MAX_PER_BAND) continue

        const room = band.hi - band.lo
        if (room <= 0) continue

        const scale = Math.min(1, room / (2 * shape.radius))
        if (scale < MIN_SCALE) continue

        const slot = CROSS_SLOTS[used[name]]
        used[name] += 1

        const center = (band.lo + band.hi) / 2
        const r = shape.radius * scale

        if (band.axis === 'x') {
          const limit = Math.max(0, halfH - r - EDGE_INSET)
          return { ...shape, scale, position: [center, slot * limit, SHAPE_Z] }
        }
        const limit = Math.max(0, halfW - r - EDGE_INSET)
        return { ...shape, scale, position: [slot * limit, center, SHAPE_Z] }
      }
      // No band has room for it — drop it rather than crowd the text.
      return { ...shape, scale: 0, position: [0, 0, SHAPE_Z] }
    })
  }, [rect, size.width, size.height, camera, viewport])

  return (
    <>
      {placements
        .filter((p) => p.scale > 0)
        .map((p) => (
          <FloatingShape
            key={p.key}
            position={p.position}
            scale={p.scale}
            geometry={p.geometry}
            color={p.color}
            speed={p.speed}
            still={still}
          />
        ))}
    </>
  )
}

function CameraRig() {
  useFrame((state) => {
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 0.25, 0.03)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, state.pointer.y * 0.18, 0.03)
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

export default function HeroScene({ safeRef }) {
  // Readers who ask for reduced motion still get the scene, just held still —
  // and `frameloop="demand"` stops it re-rendering every frame.
  const still = useReducedMotion()

  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 55 }}
      dpr={[1, 1.5]}
      frameloop={still ? 'demand' : 'always'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.4} color="#a78bfa" />
        <pointLight position={[-10, -6, -8]} intensity={1} color="#7dd3fc" />
        <ParticleField count={still ? 900 : 1800} still={still} />
        <Decorations safeRef={safeRef} still={still} />
        {!still && <CameraRig />}
      </Suspense>
    </Canvas>
  )
}
