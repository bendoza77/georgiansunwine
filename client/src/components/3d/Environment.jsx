import React from "react";
import { Environment as DreiEnvironment, Lightformer } from "@react-three/drei";

export function Environment() {
  // Premium reflections without shipping HDR files.
  return (
    <DreiEnvironment resolution={256} background={false}>
      <Lightformer
        intensity={3.5}
        position={[0, 3.0, -6]}
        rotation={[0, 0, 0]}
        scale={[10, 3, 1]}
        color="#fff6ea"
      />
      <Lightformer
        intensity={2.4}
        position={[-6, 1.2, 0]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[10, 2.5, 1]}
        color="#dbe9ff"
      />
      <Lightformer
        intensity={2.6}
        position={[6, 1.1, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        scale={[10, 2.1, 1]}
        color="#ffffff"
      />
      <Lightformer
        intensity={1.25}
        position={[0, -2.5, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[10, 10, 1]}
        color="#20040a"
      />
    </DreiEnvironment>
  );
}

