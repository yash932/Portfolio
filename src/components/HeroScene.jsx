import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

function ParticleField({ count = 1800 }) {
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
    if (!p) return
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

function FloatingShape({ position, geometry, color, speed = 1 }) {
  const meshRef = useRef()
  useFrame((state, delta) => {
    const m = meshRef.current
    if (!m) return
    m.rotation.x += delta * 0.15 * speed
    m.rotation.y += delta * 0.22 * speed
  })
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1.6}>
      <mesh ref={meshRef} position={position}>
        {geometry}
        <meshStandardMaterial color={color} wireframe emissive={color} emissiveIntensity={0.5} />
      </mesh>
    </Float>
  )
}

function CameraRig() {
  useFrame((state) => {
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 0.7, 0.03)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, state.pointer.y * 0.5, 0.03)
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 55 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.4} color="#a78bfa" />
        <pointLight position={[-10, -6, -8]} intensity={1} color="#7dd3fc" />
        <ParticleField count={1800} />
        <FloatingShape
          position={[-3.4, 1.2, -2]}
          geometry={<icosahedronGeometry args={[1.15, 0]} />}
          color="#7dd3fc"
          speed={0.8}
        />
        <FloatingShape
          position={[3.6, -1, -3]}
          geometry={<torusGeometry args={[1, 0.35, 16, 64]} />}
          color="#a78bfa"
          speed={1.1}
        />
        <FloatingShape
          position={[1.6, 2.4, -4]}
          geometry={<octahedronGeometry args={[0.85, 0]} />}
          color="#f472b6"
          speed={0.6}
        />
        <CameraRig />
      </Suspense>
    </Canvas>
  )
}
