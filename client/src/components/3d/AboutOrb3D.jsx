import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'

function QvevriScene() {
  const sphereRef = useRef()
  const wireRef   = useRef()
  const ring1     = useRef()
  const ring2     = useRef()
  const ring3     = useRef()

  useFrame((_, delta) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.18
      sphereRef.current.rotation.x += delta * 0.06
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.12
      wireRef.current.rotation.x += delta * 0.04
    }
    if (ring1.current) ring1.current.rotation.z += delta * 0.38
    if (ring2.current) ring2.current.rotation.z -= delta * 0.25
    if (ring3.current) {
      ring3.current.rotation.z += delta * 0.16
      ring3.current.rotation.x += delta * 0.08
    }
  })

  return (
    <>
      <ambientLight intensity={0.25} color="#7f1e31" />
      <pointLight position={[ 4,  4, 4]} intensity={2.5} color="#c8435f" distance={22} />
      <pointLight position={[-3, -2, 2]} intensity={1.5} color="#e8b84b" distance={14} />

      {/* Core — deep garnet qvevri */}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshPhysicalMaterial
          color="#3e0c17"
          metalness={0.95}
          roughness={0.05}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Wireframe latitude lines */}
      <mesh ref={wireRef} scale={1.018}>
        <sphereGeometry args={[1.2, 14, 14]} />
        <meshBasicMaterial color="#c8435f" wireframe transparent opacity={0.22} />
      </mesh>

      {/* Ring 1 — amber gold */}
      <mesh ref={ring1}>
        <torusGeometry args={[2.05, 0.022, 8, 80]} />
        <meshStandardMaterial color="#e8b84b" emissive="#e8b84b" emissiveIntensity={1.8} transparent opacity={0.65} />
      </mesh>

      {/* Ring 2 — wine red, tilted */}
      <mesh ref={ring2} rotation={[1.1, 0, 0]}>
        <torusGeometry args={[2.55, 0.018, 8, 80]} />
        <meshStandardMaterial color="#c8435f" emissive="#c8435f" emissiveIntensity={1.2} transparent opacity={0.5} />
      </mesh>

      {/* Ring 3 — pale gold, opposite tilt */}
      <mesh ref={ring3} rotation={[-0.75, 0.45, 0]}>
        <torusGeometry args={[1.65, 0.016, 8, 60]} />
        <meshStandardMaterial color="#f5d882" emissive="#f5d882" emissiveIntensity={1.4} transparent opacity={0.55} />
      </mesh>
    </>
  )
}

export function AboutOrb3D() {
  const [dpr, setDpr] = useState(1.5)

  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={dpr}
      style={{ width: '100%', height: '100%' }}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)}>
        <QvevriScene />
      </PerformanceMonitor>
    </Canvas>
  )
}
