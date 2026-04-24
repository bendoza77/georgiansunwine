import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Html, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { WineBottle } from "./WineBottle";
import { Lights } from "./Lights";
import { Environment } from "./Environment";

function Loader() {
  return (
    <Html center>
      <div className="flex items-center gap-2 text-white/70 text-xs tracking-[0.22em] uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-accent-400 animate-pulse" />
        Loading
      </div>
    </Html>
  );
}

function Rig({ zoomRef, hover }) {
  const { camera, pointer } = useThree();
  const start = useRef(true);
  const t0 = useRef(0);

  useEffect(() => {
    t0.current = performance.now();
  }, []);

  useFrame((_, dt) => {
    const targetZ = zoomRef.current;
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 6.5, dt);

    // Subtle parallax (premium, not gimmicky)
    const targetX = pointer.x * 0.25;
    const targetY = pointer.y * 0.16;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 3.4, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 3.4, dt);
    camera.lookAt(0, 0.25, 0);

    // Cinematic camera ease-in on mount
    if (start.current) {
      const elapsed = (performance.now() - t0.current) / 1000;
      const k = Math.min(1, elapsed / 1.2);
      const ease = 1 - Math.pow(1 - k, 3);
      camera.position.z = THREE.MathUtils.lerp(7.2, targetZ, ease);
      if (k >= 1) start.current = false;
    }

    // Very slow "light sweep" proxy by tiny camera roll (imperceptible but cinematic)
    camera.rotation.z = THREE.MathUtils.damp(camera.rotation.z, (hover ? 0.006 : 0.002), 3, dt);
  });

  return null;
}

function InteractiveBottle({ autoRotate = true }) {
  const rotation = useRef({ x: 0, y: 0 });
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });
  const vel = useRef({ x: 0, y: 0 });

  const [hovered, setHovered] = useState(false);
  const [idle, setIdle] = useState(0);
  const idleT = useRef(0);

  useFrame((_, dt) => {
    // Inertia after drag
    if (!dragging.current) {
      rotation.current.y += vel.current.y * dt;
      rotation.current.x += vel.current.x * dt;
      vel.current.y = THREE.MathUtils.damp(vel.current.y, 0, 4.0, dt);
      vel.current.x = THREE.MathUtils.damp(vel.current.x, 0, 4.0, dt);
    }

    // Clamp x tilt for premium feel
    rotation.current.x = THREE.MathUtils.clamp(rotation.current.x, -0.22, 0.16);

    // Idle detection (for optional auto-rotate boost)
    idleT.current += dt;
    const nextIdle = dragging.current ? 0 : Math.min(1, idleT.current / 1.3);
    setIdle(nextIdle);
  });

  const onPointerDown = (e) => {
    e.stopPropagation();
    dragging.current = true;
    idleT.current = 0;
    last.current.x = e.clientX;
    last.current.y = e.clientY;
    vel.current.x = 0;
    vel.current.y = 0;
    e.target.setPointerCapture?.(e.pointerId);
  };

  const onPointerUp = (e) => {
    e.stopPropagation();
    dragging.current = false;
    idleT.current = 0;
    e.target.releasePointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragging.current) return;
    e.stopPropagation();

    const dx = e.clientX - last.current.x;
    const dy = e.clientY - last.current.y;
    last.current.x = e.clientX;
    last.current.y = e.clientY;

    // Rotation targets
    rotation.current.y += dx * 0.0065;
    rotation.current.x += dy * 0.0035;

    // Velocity for inertia
    vel.current.y = dx * 0.018;
    vel.current.x = dy * 0.01;
  };

  return (
    <group
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      onPointerMove={onPointerMove}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        idleT.current = 0;
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
      }}
    >
      <Lights hover={hovered ? 1 : 0} />
      <Environment />

      {/* Dust / particles */}
      <Sparkles
        count={52}
        speed={0.35}
        opacity={0.18}
        scale={[6.5, 3.6, 4.0]}
        size={2.3}
        color="#ffe9c8"
        position={[0, 0.35, 0]}
      />

      <WineBottle rotationRef={rotation} hover={hovered ? 1 : 0} autoRotate={autoRotate} idle={idle} />

      <ContactShadows
        position={[0, -1.72, 0]}
        opacity={0.44}
        scale={3.2}
        blur={2.8}
        far={0.85}
        color="#1e0408"
      />
    </group>
  );
}

export function Scene({
  className = "",
  autoRotate = true,
  minZoom = 4.4,
  maxZoom = 8.2,
  initialZoom = 5.6,
}) {
  const zoomRef = useRef(initialZoom);
  const wheelCooldown = useRef(0);

  const onWheel = (e) => {
    // smooth zoom on scroll
    e.preventDefault?.();
    const d = Math.sign(e.deltaY);
    const next = zoomRef.current + d * 0.45;
    zoomRef.current = THREE.MathUtils.clamp(next, minZoom, maxZoom);
    wheelCooldown.current = performance.now();
  };

  const glProps = useMemo(
    () => ({ antialias: true, alpha: true, powerPreference: "high-performance" }),
    []
  );

  return (
    <div
      className={className}
      onWheel={onWheel}
      style={{ touchAction: "none" }}
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={glProps}
        camera={{ position: [0, 0, initialZoom], fov: 33, near: 0.1, far: 50 }}
      >
        <Suspense fallback={<Loader />}>
          <color attach="background" args={["#000000"]} />
          <fog attach="fog" args={["#050205", 7, 18]} />
          <Rig zoomRef={zoomRef} hover={0} />
          <InteractiveBottle autoRotate={autoRotate} />
        </Suspense>
      </Canvas>
    </div>
  );
}

