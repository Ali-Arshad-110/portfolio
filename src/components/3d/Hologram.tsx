"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Icosahedron, MeshDistortMaterial, Float } from "@react-three/drei";
import { Mesh } from "three";

function HolographicAvatar() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={2}>
      {/* Outer Wireframe Hologram */}
      <Icosahedron args={[2, 2]} ref={meshRef}>
        <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.3} />
      </Icosahedron>
      
      {/* Inner Distorted Core */}
      <Icosahedron args={[1.5, 3]}>
        <MeshDistortMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={0.5}
          distort={0.4}
          speed={2}
          transparent
          opacity={0.8}
        />
      </Icosahedron>
    </Float>
  );
}

export function Hologram() {
  return (
    <div className="h-[400px] w-full max-w-[400px] mx-auto relative">
      <div className="absolute inset-0 bg-cyan-500/10 rounded-full blur-3xl" />
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <HolographicAvatar />
      </Canvas>
      
      {/* Platform/Base for the Hologram */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 h-4 w-48 rounded-[100%] border border-cyan-500/50 bg-cyan-500/10 shadow-[0_0_20px_theme('colors.cyan.500')] blur-[2px]" />
    </div>
  );
}
