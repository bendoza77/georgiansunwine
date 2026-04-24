import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'

function CTAScene() {
  const sphereRef = useRef()
  const wireRef   = useRef()
  const ring1     = useRef()
  const ring2     = useRef()
  const ring3     = useRef()

  useFrame((_, delta) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.07
      sphereRef.current.rotation.x += delta * 0.03
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.05
    }
    if (ring1.current) ring1.current.rotation.z += delta * 0.14
    if (ring2.current) ring2.current.rotation.z -= delta * 0.09
    if (ring3.current) ring3.current.rotation.z += delta * 0.06
  })

  return (
    <>
      <ambientLight intensity={0.2} color="#7f1e31" />
      <pointLight position={[ 5,  5, 3]} intensity={3.0} color="#c8435f" distance={35} />
      <pointLight position={[-3, -2, 1]} intensity={1.5} color="#e8b84b" distance={25} />

      {/* Large atmospheric sphere */}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[4, 32, 32]} />
        <meshPhysicalMaterial
          color="#7f1e31"
          metalness={0.9}
          roughness={0.1}
          transparent
          opacity={0.08}
        />
      </mesh>

      <mesh ref={wireRef} scale={1.015}>
        <sphereGeometry args={[4, 18, 18]} />
        <meshBasicMaterial color="#c8435f" wireframe transparent opacity={0.05} />
      </mesh>

      {/* Decorative rings */}
      <mesh ref={ring1} rotation={[0.5, 0, 0]}>
        <torusGeometry args={[5.8, 0.018, 8, 120]} />
        <meshStandardMaterial color="#e8b84b" emissive="#e8b84b" emissiveIntensity={0.8} transparent opacity={0.12} />
      </mesh>
      <mesh ref={ring2} rotation={[-0.3, 0.6, 0]}>
        <torusGeometry args={[7.2, 0.015, 8, 140]} />
        <meshStandardMaterial color="#c8435f" emissive="#c8435f" emissiveIntensity={0.6} transparent opacity={0.08} />
      </mesh>
      <mesh ref={ring3} rotation={[1.0, -0.3, 0.4]}>
        <torusGeometry args={[4.4, 0.014, 8, 100]} />
        <meshStandardMaterial color="#f5d882" emissive="#f5d882" emissiveIntensity={0.5} transparent opacity={0.09} />
      </mesh>
    </>
  )
}

export function CTABackground3D() {
  const [dpr, setDpr] = useState(1.5)

  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2 }}>
      <Canvas
        camera={{ position: [0, 0, 12], fov: 55 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={dpr}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)}>
          <CTAScene />
        </PerformanceMonitor>
      </Canvas>
    </div>
  )
}
