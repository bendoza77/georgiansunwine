import { useRef, useMemo, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, PerformanceMonitor } from '@react-three/drei'

function Geo({ type }) {
  if (type === 'icosa') return <icosahedronGeometry args={[1, 0]} />
  if (type === 'octa')  return <octahedronGeometry  args={[1, 0]} />
  if (type === 'torus') return <torusGeometry        args={[1, 0.22, 8, 24]} />
  return <icosahedronGeometry args={[1, 0]} />
}

function Shape({ position, type, color, scale = 1, speed = 1, rotOffset = 0 }) {
  const groupRef = useRef()

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()
    groupRef.current.rotation.x = Math.sin(t * 0.2 * speed + rotOffset) * 0.55
    groupRef.current.rotation.z = Math.cos(t * 0.15 * speed + rotOffset) * 0.35
  })

  return (
    <Float speed={speed * 0.75} floatIntensity={0.55} rotationIntensity={0.15}>
      <group ref={groupRef} position={position} scale={scale}>
        <mesh>
          <Geo type={type} />
          <meshPhysicalMaterial
            color={color}
            metalness={0.95}
            roughness={0.0}
            transparent
            opacity={0.08}
          />
        </mesh>
        <mesh>
          <Geo type={type} />
          <meshBasicMaterial color={color} wireframe transparent opacity={0.22} />
        </mesh>
      </group>
    </Float>
  )
}

function Particles({ count = 400 }) {
  const pointsRef = useRef()

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 26
      arr[i * 3 + 1] = (Math.random() - 0.5) * 15
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.011
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#e8b84b"
        transparent
        opacity={0.28}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function HeroScene() {
  return (
    <>
      <ambientLight intensity={0.3} color="#c8435f" />
      <directionalLight position={[5, 5, 5]} intensity={0.5} color="#a32f47" />
      <pointLight position={[-4, 3, 2]} intensity={1.2} color="#e8b84b" distance={20} />

      <Particles />

      {/* Left cluster — garnet */}
      <Shape position={[-6.2,  2.6, -2]}  type="icosa" color="#c8435f" scale={1.7}  speed={0.72} rotOffset={0}   />
      <Shape position={[-7.5, -0.8, -3]}  type="octa"  color="#a32f47" scale={1.1}  speed={0.88} rotOffset={3.0} />

      {/* Right cluster — amber gold */}
      <Shape position={[ 6.8, -1.5, -3]}  type="octa"  color="#e8b84b" scale={1.45} speed={1.05} rotOffset={1.2} />
      <Shape position={[ 7.8,  1.8, -4]}  type="torus" color="#c8962f" scale={0.82} speed={1.18} rotOffset={1.8} />

      {/* Centre / depth */}
      <Shape position={[-2.8, -3.2, -4]}  type="torus" color="#7f1e31" scale={1.3}  speed={0.62} rotOffset={2.1} />
      <Shape position={[ 4.2,  3.8, -5]}  type="icosa" color="#e8b84b" scale={0.92} speed={1.28} rotOffset={0.7} />
      <Shape position={[ 1.2, -2.2, -6]}  type="icosa" color="#f5d882" scale={0.65} speed={0.9}  rotOffset={4.2} />
    </>
  )
}

export function HeroBackground3D() {
  const [dpr, setDpr] = useState(1.5)

  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}>
      <Canvas
        camera={{ position: [0, 0, 10], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={dpr}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)}>
          <HeroScene />
        </PerformanceMonitor>
      </Canvas>
    </div>
  )
}
