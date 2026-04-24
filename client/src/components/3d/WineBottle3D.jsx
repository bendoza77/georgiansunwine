import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

// ─── Bordeaux bottle profile: [radius, height] from base to top ───────────────
const BOTTLE_PROFILE = [
  [0.000, 0.000],   // centre bottom (LatheGeometry pivot)
  [0.940, 0.000],   // base edge
  [0.985, 0.055],   // base bevel
  [0.985, 0.100],   // body start
  [0.985, 1.870],   // body cylinder end
  [0.975, 1.980],   // shoulder bevel start
  [0.500, 2.155],   // shoulder curve
  [0.400, 2.395],   // shoulder to neck taper
  [0.445, 2.560],   // neck base
  [0.445, 3.245],   // neck shaft
  [0.465, 3.305],   // neck bevel out
  [0.405, 3.360],   // neck rim
  [0.100, 2.400],   // top
]

// ─── Label canvas texture ─────────────────────────────────────────────────────
function createLabelTexture() {
  const W = 600, H = 600
  const c = document.createElement('canvas')
  c.width = W; c.height = H
  const ctx = c.getContext('2d')

  // Parchment background
  const bg = ctx.createLinearGradient(0, 0, W * 0.6, H)
  bg.addColorStop(0.0, '#faf0dc')
  bg.addColorStop(0.45, '#f4e5c6')
  bg.addColorStop(1.0, '#ebcfa4')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Paper grain
  for (let i = 0; i < 5000; i++) {
    const v = Math.random()
    ctx.fillStyle = `rgba(${v > 0.5 ? 155 : 205},${100 + Math.random() * 50},${50 + Math.random() * 30},0.013)`
    ctx.fillRect(Math.random() * W, Math.random() * H, 2, 1)
  }

  // Outer double border
  ctx.strokeStyle = '#52151f'
  ctx.lineWidth = 2.6
  ctx.strokeRect(14, 14, W - 28, H - 28)
  ctx.lineWidth = 0.9
  ctx.strokeRect(22, 22, W - 44, H - 44)

  // Corner diamond ornaments
  ;[[28, 28], [W - 28, 28], [28, H - 28], [W - 28, H - 28]].forEach(([x, y]) => {
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(Math.PI / 4)
    ctx.strokeStyle = '#52151f'
    ctx.lineWidth = 0.8
    ctx.strokeRect(-4, -4, 8, 8)
    ctx.restore()
  })

  // ── Sun logo ──
  const sx = W / 2, sy = 82
  ctx.strokeStyle = '#52151f'
  ctx.lineWidth = 1.4
  ctx.beginPath(); ctx.arc(sx, sy, 20, 0, Math.PI * 2); ctx.stroke()
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2
    ctx.beginPath()
    ctx.moveTo(sx + Math.cos(a) * 24, sy + Math.sin(a) * 24)
    ctx.lineTo(sx + Math.cos(a) * 34, sy + Math.sin(a) * 34)
    ctx.stroke()
  }
  ctx.fillStyle = '#52151f'
  ctx.beginPath(); ctx.arc(sx, sy, 5.5, 0, Math.PI * 2); ctx.fill()

  // ── GEORGIANSUN ──
  ctx.fillStyle = '#22060c'
  ctx.font = '700 34px Georgia, "Times New Roman", serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  try { ctx.letterSpacing = '5px' } catch (_) {}
  ctx.fillText('GEORGIANSUN', W / 2, 152)

  // Rule
  ctx.strokeStyle = '#7a2030'
  ctx.lineWidth = 0.7
  ctx.beginPath(); ctx.moveTo(50, 168); ctx.lineTo(W - 50, 168); ctx.stroke()

  // ESTATE WINE
  ctx.fillStyle = '#7a2030'
  ctx.font = '11px Georgia, serif'
  try { ctx.letterSpacing = '7px' } catch (_) {}
  ctx.fillText('ESTATE  WINE', W / 2, 185)

  // Heavy separator
  ctx.strokeStyle = '#52151f'
  ctx.lineWidth = 2.2
  ctx.beginPath(); ctx.moveTo(40, 205); ctx.lineTo(W - 40, 205); ctx.stroke()
  ctx.lineWidth = 0.5
  ctx.beginPath(); ctx.moveTo(40, 210); ctx.lineTo(W - 40, 210); ctx.stroke()

  // ── SAPERAVI ──
  ctx.fillStyle = '#16040a'
  ctx.font = 'bold 66px Georgia, "Times New Roman", serif'
  try { ctx.letterSpacing = '2px' } catch (_) {}
  ctx.fillText('SAPERAVI', W / 2, 285)

  // RESERVE
  ctx.fillStyle = '#52151f'
  ctx.font = 'italic 25px Georgia, serif'
  try { ctx.letterSpacing = '11px' } catch (_) {}
  ctx.fillText('RESERVE', W / 2, 326)

  // Separator bottom of variety
  ctx.strokeStyle = '#52151f'
  ctx.lineWidth = 0.5
  ctx.beginPath(); ctx.moveTo(40, 348); ctx.lineTo(W - 40, 348); ctx.stroke()
  ctx.lineWidth = 2.2
  ctx.beginPath(); ctx.moveTo(40, 353); ctx.lineTo(W - 40, 353); ctx.stroke()

  // ── Floral vine flourish ──
  ctx.strokeStyle = '#7a3040'
  ctx.lineWidth = 0.9
  // Left curl
  ctx.beginPath()
  ctx.moveTo(50, 390)
  ctx.bezierCurveTo(80, 380, 115, 400, 150, 388)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(74, 380, 3, 0, Math.PI * 2)
  ctx.fillStyle = '#7a3040'; ctx.fill()
  // Right curl
  ctx.beginPath()
  ctx.moveTo(W - 50, 390)
  ctx.bezierCurveTo(W - 80, 380, W - 115, 400, W - 150, 388)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(W - 74, 380, 3, 0, Math.PI * 2); ctx.fill()
  // Centre diamond
  ctx.save()
  ctx.translate(W / 2, 390)
  ctx.rotate(Math.PI / 4)
  ctx.strokeStyle = '#52151f'; ctx.lineWidth = 1
  ctx.strokeRect(-5, -5, 10, 10)
  ctx.restore()

  // ── 2021 ──
  ctx.fillStyle = '#16040a'
  ctx.font = 'bold 56px Georgia, serif'
  try { ctx.letterSpacing = '8px' } catch (_) {}
  ctx.fillText('2021', W / 2, 444)

  // Light rule
  ctx.strokeStyle = '#8b3040'
  ctx.lineWidth = 0.9
  ctx.beginPath(); ctx.moveTo(52, 464); ctx.lineTo(W - 52, 464); ctx.stroke()

  // ── KAKHETI · GEORGIA ──
  ctx.fillStyle = '#52151f'
  ctx.font = '12.5px Georgia, serif'
  try { ctx.letterSpacing = '4px' } catch (_) {}
  ctx.fillText('KAKHETI · GEORGIA', W / 2, 483)

  // Fine rule
  ctx.strokeStyle = '#8b3040'
  ctx.lineWidth = 0.5
  ctx.beginPath(); ctx.moveTo(52, 498); ctx.lineTo(W - 52, 498); ctx.stroke()

  // Fine print
  ctx.fillStyle = '#9a6055'
  ctx.font = '10.5px Georgia, serif'
  try { ctx.letterSpacing = '2px' } catch (_) {}
  ctx.fillText('750 ml  ·  13.5% vol', W / 2, 517)

  // Bottom curl ornament
  ctx.strokeStyle = '#6a2530'
  ctx.lineWidth = 0.8
  ctx.beginPath()
  ctx.moveTo(W / 2 - 38, 542)
  ctx.bezierCurveTo(W / 2 - 16, 534, W / 2 + 16, 534, W / 2 + 38, 542)
  ctx.stroke()
  ctx.fillStyle = '#6a2530'
  ctx.beginPath(); ctx.arc(W / 2, 534, 2.5, 0, Math.PI * 2); ctx.fill()

  const tex = new THREE.CanvasTexture(c)
  tex.needsUpdate = true
  return tex
}

// ─── Main bottle mesh group ───────────────────────────────────────────────────
function BottleScene() {
  const groupRef = useRef()

  const bottleGeo = useMemo(() => {
    const pts = BOTTLE_PROFILE.map(([x, y]) => new THREE.Vector2(x, y))
    return new THREE.LatheGeometry(pts, 96)
  }, [])

  const labelTex = useMemo(() => createLabelTexture(), [])

  // Wine fill — sits inside the straight body section
  const wineGeo = useMemo(() => {
    return new THREE.CylinderGeometry(0.862, 0.862, 1.70, 80, 1, false)
  }, [])

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.28
    }
  })

  // Capsule foil colour
  const foilMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#0e0e0e', metalness: 0.88, roughness: 0.14,
  }), [])

  return (
    <Float speed={1.3} floatIntensity={0.28} rotationIntensity={0}>
      <group ref={groupRef} position={[0, -1.71, 0]}>

        {/* ── Glass bottle body ── */}
        <mesh geometry={bottleGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#0e2e0a"
            transmission={0.88}
            thickness={0.46}
            roughness={0.015}
            metalness={0}
            ior={1.52}
            clearcoat={1.0}
            clearcoatRoughness={0.0}
            envMapIntensity={3.0}
            transparent
            opacity={0.93}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* ── Wine fill ── */}
        <mesh geometry={wineGeo} position={[0, 0.85, 0]}>
          <meshPhysicalMaterial
            color="#320007"
            transmission={0.18}
            roughness={0.06}
            metalness={0}
            thickness={0.55}
            ior={1.34}
            transparent
            opacity={0.93}
          />
        </mesh>

        {/* ── Label (front arc, ≈ 216°) ── */}
        <mesh position={[0, 0.935, 0]}>
          <cylinderGeometry args={[1.0, 1.0, 1.30, 72, 1, true, -Math.PI * 0.60, Math.PI * 1.20]} />
          <meshStandardMaterial
            map={labelTex}
            roughness={0.84}
            metalness={0.0}
            side={THREE.FrontSide}
          />
        </mesh>

        {/* ── Capsule — top disc ── */}
        <mesh position={[0, 3.39, 0]} material={foilMat}>
          <cylinderGeometry args={[0.458, 0.458, 0.042, 48]} />
        </mesh>

        {/* ── Capsule — side wall ── */}
        <mesh position={[0, 3.225, 0]} material={foilMat}>
          <cylinderGeometry args={[0.447, 0.447, 0.33, 48, 1, true]} />
        </mesh>

        {/* ── Cork ── */}
        <mesh position={[0, 3.065, 0]}>
          <cylinderGeometry args={[0.360, 0.360, 0.21, 32]} />
          <meshStandardMaterial color="#c49462" roughness={0.94} metalness={0} />
        </mesh>

      </group>
    </Float>
  )
}

// ─── Exported canvas wrapper ──────────────────────────────────────────────────
export function WineBottle3D() {
  return (
    <Canvas
      camera={{ position: [1.6, 0, 5.4], fov: 33 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 2]}
    >
      {/* Key light — warm top-right */}
      <spotLight
        position={[1.5, 7.0, 4.5]}
        intensity={7}
        angle={0.32}
        penumbra={0.55}
        color="#fff5e4"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      {/* Fill — cool left */}
      <pointLight position={[-4.5, 1.5, 2.5]} intensity={2.0} color="#ccd8e8" />
      {/* Back-rim — wine glow through glass */}
      <pointLight position={[-0.5, 1.2, -3.5]} intensity={2.8} color="#a82818" />
      {/* Top back rim — cool highlight on neck */}
      <pointLight position={[0.8, 5.5, -2.0]} intensity={1.6} color="#ddeeff" />
      {/* Subtle ambient */}
      <ambientLight intensity={0.22} color="#f5ead8" />

      <Environment preset="studio" />

      <BottleScene />

      <ContactShadows
        position={[0, -1.72, 0]}
        opacity={0.42}
        scale={3.2}
        blur={2.8}
        far={0.8}
        color="#1e0408"
      />
    </Canvas>
  )
}
