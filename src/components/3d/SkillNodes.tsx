"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text, Html } from "@react-three/drei";
import { Group } from "three";

const skills = [
  { name: "React", position: [-2, 1.5, 0], color: "#61dafb" },
  { name: "Next.js", position: [2, 1, 1], color: "#ffffff" },
  { name: "TypeScript", position: [-1, -1.5, 2], color: "#3178c6" },
  { name: "Three.js", position: [1.5, -1, -1], color: "#00f0ff" },
  { name: "Node.js", position: [0, 2, -2], color: "#339933" },
  { name: "Python", position: [0, -2, 0], color: "#ffde57" },
  { name: "AWS", position: [-2.5, 0, -1], color: "#ff9900" },
  { name: "Docker", position: [2.5, -0.5, 0], color: "#2496ed" },
];

function SkillNode({ name, position, color }: { name: string; position: [number, number, number]; color: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group position={position}>
        <mesh
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <sphereGeometry args={[hovered ? 0.6 : 0.5, 32, 32]} />
          <meshStandardMaterial 
            color={hovered ? color : "#00f0ff"} 
            emissive={hovered ? color : "#00f0ff"}
            emissiveIntensity={hovered ? 0.8 : 0.2}
            wireframe={!hovered}
            transparent
            opacity={0.8}
          />
        </mesh>
        
        {/* Simple Label */}
        <Text
          position={[0, 0.8, 0]}
          fontSize={0.3}
          color={hovered ? "#ffffff" : "#a1a1aa"}
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#000000"
        >
          {name}
        </Text>

        {/* HTML Tooltip on hover */}
        {hovered && (
          <Html position={[0, -0.8, 0]} center zIndexRange={[100, 0]}>
            <div className="bg-black/80 backdrop-blur-md border border-cyan-500/50 rounded px-2 py-1 text-xs text-white whitespace-nowrap pointer-events-none">
              Initialize {name} Module
            </div>
          </Html>
        )}
      </group>
    </Float>
  );
}

function SkillNetwork() {
  const groupRef = useRef<Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {skills.map((skill, index) => (
        <SkillNode key={index} {...skill} position={skill.position as [number, number, number]} />
      ))}
      
      {/* Central Core */}
      <Float speed={3} rotationIntensity={1} floatIntensity={2}>
        <mesh>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#00f0ff" wireframe emissive="#00f0ff" emissiveIntensity={0.5} />
        </mesh>
      </Float>
    </group>
  );
}

export function Skills3D() {
  return (
    <div className="h-[500px] w-full relative">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <SkillNetwork />
      </Canvas>
    </div>
  );
}
