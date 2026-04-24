import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

// Bordeaux-ish bottle profile: [radius, height] bottom→top (LatheGeometry expects Vector2)
const BOTTLE_PROFILE = [
  [0.0, 0.0],
  [0.94, 0.0],
  [0.985, 0.055],
  [0.985, 0.1],
  [0.985, 1.87],
  [0.975, 1.98],
  [0.5, 2.155],
  [0.4, 2.395],
  [0.445, 2.56],
  [0.445, 3.245],
  [0.465, 3.305],
  [0.405, 3.36],
  [0.1, 2.4],
];

function createGeorgianSunLabelTexture() {
  const W = 800;
  const H = 800;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");

  // Luxury off-white paper with warm gradient
  const bg = ctx.createLinearGradient(0, 0, W * 0.75, H);
  bg.addColorStop(0.0, "#fbf3e4");
  bg.addColorStop(0.5, "#f2dfbd");
  bg.addColorStop(1.0, "#e9c796");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle grain
  for (let i = 0; i < 9000; i++) {
    const v = Math.random();
    const a = 0.012 + Math.random() * 0.008;
    ctx.fillStyle = `rgba(${v > 0.5 ? 150 : 210},${115 + Math.random() * 50},${55 + Math.random() * 30},${a})`;
    ctx.fillRect(Math.random() * W, Math.random() * H, 2, 1);
  }

  // Double border
  ctx.strokeStyle = "#3a0a14";
  ctx.lineWidth = 3;
  ctx.strokeRect(18, 18, W - 36, H - 36);
  ctx.lineWidth = 1;
  ctx.strokeRect(30, 30, W - 60, H - 60);

  // Sun emblem (minimal Georgian feel)
  const sx = W / 2;
  const sy = 116;
  ctx.strokeStyle = "#3a0a14";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(sx, sy, 28, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(sx + Math.cos(a) * 34, sy + Math.sin(a) * 34);
    ctx.lineTo(sx + Math.cos(a) * 46, sy + Math.sin(a) * 46);
    ctx.stroke();
  }
  ctx.fillStyle = "#3a0a14";
  ctx.beginPath();
  ctx.arc(sx, sy, 7, 0, Math.PI * 2);
  ctx.fill();

  // Brand
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#16040a";
  ctx.font = '600 54px "Cormorant Garamond", Georgia, serif';
  ctx.fillText("Georgian Sun", W / 2, 220);

  // Separator
  ctx.strokeStyle = "#6b1a29";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(90, 262);
  ctx.lineTo(W - 90, 262);
  ctx.stroke();

  // Subtitle
  ctx.fillStyle = "#6b1a29";
  ctx.font = '12px "Inter", system-ui, sans-serif';
  ctx.fillText("ESTATE WINE · KAKHETI", W / 2, 290);

  // Variety
  ctx.fillStyle = "#120308";
  ctx.font = '700 86px "Cormorant Garamond", Georgia, serif';
  ctx.fillText("Saperavi", W / 2, 390);

  // Small details
  ctx.fillStyle = "#3a0a14";
  ctx.font = '500 14px "Inter", system-ui, sans-serif';
  ctx.fillText("750 ml  ·  13.5% vol", W / 2, 468);

  // Foil gold stamp hint
  const stamp = ctx.createRadialGradient(W / 2, 560, 10, W / 2, 560, 110);
  stamp.addColorStop(0, "rgba(232, 184, 75, 0.55)");
  stamp.addColorStop(1, "rgba(232, 184, 75, 0.0)");
  ctx.fillStyle = stamp;
  ctx.beginPath();
  ctx.arc(W / 2, 560, 110, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

export function WineBottle({
  rotationRef,
  hover = 0,
  autoRotate = true,
  idle = 0,
}) {
  const group = useRef();

  const bottleGeo = useMemo(() => {
    const pts = BOTTLE_PROFILE.map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 110);
  }, []);

  const innerWineGeo = useMemo(() => {
    // Slightly smaller than inner bottle volume (approx body section)
    return new THREE.CylinderGeometry(0.862, 0.862, 1.68, 96, 1, false);
  }, []);

  const labelTex = useMemo(() => createGeorgianSunLabelTexture(), []);

  const glassMat = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#0b2a0b"),
      transmission: 0.92,
      thickness: 0.5,
      roughness: 0.03,
      metalness: 0.0,
      ior: 1.52,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      envMapIntensity: 2.9,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide,
    });
  }, []);

  const wineMat = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#2a0006"),
      transmission: 0.16,
      roughness: 0.09,
      metalness: 0.0,
      thickness: 0.62,
      ior: 1.34,
      transparent: true,
      opacity: 0.95,
      envMapIntensity: 1.35,
    });
  }, []);

  const foilMat = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#0c0c0c"),
      metalness: 0.95,
      roughness: 0.22,
      clearcoat: 0.35,
      clearcoatRoughness: 0.2,
    });
  }, []);

  const corkMat = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#c79a68",
      roughness: 0.95,
      metalness: 0.0,
    });
  }, []);

  const labelMat = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      map: labelTex,
      roughness: 0.82,
      metalness: 0.0,
      clearcoat: 0.25,
      clearcoatRoughness: 0.2,
      envMapIntensity: 0.55,
    });
  }, [labelTex]);

  useFrame(({ clock }, dt) => {
    const g = group.current;
    if (!g) return;

    // External interaction rotation (drag) + optional idle autorotate.
    if (rotationRef?.current) {
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, rotationRef.current.y, 10, dt);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, rotationRef.current.x, 10, dt);
    }

    if (autoRotate) {
      g.rotation.y += dt * (0.18 + idle * 0.14);
    }

    // Premium "hover pop": slightly stronger reflections & crisper highlights.
    glassMat.envMapIntensity = THREE.MathUtils.lerp(2.9, 3.6, hover);
    glassMat.roughness = THREE.MathUtils.lerp(0.03, 0.018, hover);
    glassMat.clearcoatRoughness = THREE.MathUtils.lerp(0.02, 0.008, hover);
  });

  return (
    <Float speed={1.15} floatIntensity={0.22} rotationIntensity={0.0}>
      <group ref={group} position={[0, -1.7, 0]} scale={0.98}>
        {/* Glass bottle */}
        <mesh geometry={bottleGeo} castShadow receiveShadow material={glassMat} />

        {/* Wine liquid */}
        <mesh geometry={innerWineGeo} position={[0, 0.85, 0]}>
          <primitive object={wineMat} attach="material" />
        </mesh>

        {/* Label */}
        <mesh position={[0, 0.93, 0]}>
          <cylinderGeometry
            args={[1.0, 1.0, 1.28, 86, 1, true, -Math.PI * 0.6, Math.PI * 1.2]}
          />
          <primitive object={labelMat} attach="material" />
        </mesh>

        {/* Capsule */}
        <mesh position={[0, 3.39, 0]} material={foilMat} castShadow>
          <cylinderGeometry args={[0.458, 0.458, 0.042, 48]} />
        </mesh>
        <mesh position={[0, 3.225, 0]} material={foilMat} castShadow>
          <cylinderGeometry args={[0.447, 0.447, 0.33, 48, 1, true]} />
        </mesh>

        {/* Cork */}
        <mesh position={[0, 3.065, 0]} material={corkMat} castShadow>
          <cylinderGeometry args={[0.36, 0.36, 0.21, 32]} />
        </mesh>
      </group>
    </Float>
  );
}

