import React, { useMemo } from "react";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";

export function Lights({ hover = 0 }) {
  useMemo(() => {
    // Needed once for RectAreaLight.
    RectAreaLightUniformsLib.init();
  }, []);

  return (
    <>
      {/* Soft ambient to avoid crushed blacks */}
      <ambientLight intensity={0.18} color="#f7eadd" />

      {/* Key (warm) */}
      <rectAreaLight
        position={[2.6, 2.8, 2.7]}
        rotation={[-0.45, 0.72, 0]}
        width={2.8}
        height={2.0}
        intensity={20 + hover * 6}
        color="#fff2df"
      />

      {/* Fill (cool) */}
      <rectAreaLight
        position={[-2.6, 1.6, 2.2]}
        rotation={[-0.15, -0.7, 0]}
        width={3.0}
        height={2.2}
        intensity={9}
        color="#d7e6ff"
      />

      {/* Rim (gold) */}
      <spotLight
        position={[0.3, 3.0, -3.2]}
        intensity={5.8 + hover * 2.4}
        angle={0.26}
        penumbra={0.7}
        color="#f6d68b"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.00018}
      />

      {/* Wine glow from behind */}
      <pointLight
        position={[-0.4, 0.6, -2.6]}
        intensity={1.7 + hover * 0.6}
        color="#a1151f"
      />
    </>
  );
}

