"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface FamilySanctuaryProps {
  visible: boolean;
  particleScale: number;
}

export function FamilySanctuary({
  visible,
  particleScale,
}: FamilySanctuaryProps) {
  const shieldRef = useRef<THREE.Group>(null);
  const embersRef = useRef<THREE.Points>(null);

  const emberCount = Math.max(90, Math.round(280 * particleScale));
  const emberPositions = useMemo(() => {
    const arr = new Float32Array(emberCount * 3);
    for (let i = 0; i < emberCount; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8 - 4;
    }
    return arr;
  }, [emberCount]);

  useFrame((state, delta) => {
    if (!visible) return;
    const t = state.clock.elapsedTime;
    if (shieldRef.current) {
      shieldRef.current.rotation.z += delta * 0.08;
      shieldRef.current.rotation.y = Math.sin(t * 0.25) * 0.22;
    }
    if (embersRef.current) {
      embersRef.current.position.y = Math.sin(t * 0.2) * 0.35;
      embersRef.current.rotation.y += delta * 0.03;
    }
  });

  if (!visible) return null;

  return (
    <group>
      {/* Godfather warm chiaroscuro gold lighting */}
      <pointLight position={[0, 2.5, -2.5]} intensity={3.2} color="#f59e0b" />
      <pointLight position={[-3.5, -1.5, -3]} intensity={1.2} color="#3b82f6" />

      {/* Concentric Brotherhood / Honor Emblem (Godfather gold + Captain America concentric resolve) */}
      <group ref={shieldRef} position={[0, 0, -4.6]}>
        <mesh>
          <torusGeometry args={[2.1, 0.045, 20, 120]} />
          <meshStandardMaterial
            color="#d4af37"
            metalness={0.85}
            roughness={0.22}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[1.6, 0.03, 18, 96]} />
          <meshStandardMaterial
            color="#93c5fd"
            metalness={0.75}
            roughness={0.3}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[1.08, 0.035, 18, 96]} />
          <meshStandardMaterial
            color="#d4af37"
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color="#fde68a"
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>
      </group>

      {/* Warm golden embers */}
      <points ref={embersRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[emberPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.065}
          color="#fbbf24"
          transparent
          opacity={0.55}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

