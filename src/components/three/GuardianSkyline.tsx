"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface GuardianSkylineProps {
  visible: boolean;
  particleScale: number;
}

export function GuardianSkyline({
  visible,
  particleScale,
}: GuardianSkylineProps) {
  const rainRef = useRef<THREE.Points>(null);
  const searchlightRef = useRef<THREE.Group>(null);

  const buildings = useMemo(() => {
    const items: {
      pos: [number, number, number];
      scale: [number, number, number];
      tone: string;
    }[] = [];

    // Deterministic brutalist Gotham-inspired monoliths
    for (let i = 0; i < 28; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const lane = Math.floor(i / 2);
      const x = side * (2.6 + (lane % 4) * 1.45 + ((i * 7) % 10) * 0.12);
      const z = -3.5 - lane * 1.35;
      const h = 4.2 + ((i * 19) % 11) * 0.65;
      const w = 0.85 + ((i * 13) % 5) * 0.25;
      const d = 0.9 + ((i * 11) % 4) * 0.25;
      items.push({
        pos: [x, h / 2 - 4.2, z],
        scale: [w, h, d],
        tone: i % 3 === 0 ? "#0f172a" : "#090d16",
      });
    }
    return items;
  }, []);

  const rainCount = Math.max(220, Math.round(750 * particleScale));
  const rainPositions = useMemo(() => {
    const arr = new Float32Array(rainCount * 3);
    for (let i = 0; i < rainCount; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = Math.random() * 14 - 4;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 14 - 3;
    }
    return arr;
  }, [rainCount]);

  useFrame((state, delta) => {
    if (!visible) return;
    const t = state.clock.elapsedTime;

    if (searchlightRef.current) {
      searchlightRef.current.rotation.z = Math.sin(t * 0.32) * 0.35 - 0.15;
      searchlightRef.current.rotation.x = Math.cos(t * 0.21) * 0.12;
    }

    if (rainRef.current) {
      const pos = rainRef.current.geometry.attributes.position
        .array as Float32Array;
      const fallSpeed = delta * 14;
      const windDrift = delta * 1.6;
      for (let i = 0; i < rainCount; i++) {
        pos[i * 3] -= windDrift;
        pos[i * 3 + 1] -= fallSpeed;
        if (pos[i * 3 + 1] < -4.5) {
          pos[i * 3 + 1] = 9.5;
          pos[i * 3] = (Math.random() - 0.5) * 18;
        }
      }
      rainRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  if (!visible) return null;

  return (
    <group>
      {/* Atmospheric night lights */}
      <pointLight position={[0, 4.5, -5]} intensity={1.8} color="#cbd5e1" />
      <directionalLight
        position={[-4, 8, -3]}
        intensity={0.9}
        color="#64748b"
      />

      {/* Original brutalist architectural towers */}
      {buildings.map((b, idx) => (
        <mesh key={idx} position={b.pos} scale={b.scale}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color={b.tone}
            roughness={0.75}
            metalness={0.35}
          />
        </mesh>
      ))}

      {/* Distant sweeping spotlight cone in the sky */}
      <group ref={searchlightRef} position={[2.2, -3.2, -11]}>
        <mesh position={[0, 6.5, 0]}>
          <coneGeometry args={[2.1, 14, 32, 1, true]} />
          <meshBasicMaterial
            color="#e2e8f0"
            transparent
            opacity={0.08}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Atmospheric rain */}
      <points ref={rainRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[rainPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color="#94a3b8"
          transparent
          opacity={0.48}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

