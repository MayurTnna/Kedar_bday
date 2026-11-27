"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ChronosSanctuaryProps {
  visible: boolean;
}

export function ChronosSanctuary({ visible }: ChronosSanctuaryProps) {
  const outerGearRef = useRef<THREE.Mesh>(null);
  const innerGearRef = useRef<THREE.Mesh>(null);
  const orbitRingRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!visible) return;
    const t = state.clock.elapsedTime;
    if (outerGearRef.current) {
      outerGearRef.current.rotation.z += delta * 0.14;
    }
    if (innerGearRef.current) {
      innerGearRef.current.rotation.z -= delta * 0.24;
    }
    if (orbitRingRef.current) {
      orbitRingRef.current.rotation.y += delta * 0.12;
      orbitRingRef.current.rotation.x = Math.sin(t * 0.25) * 0.18;
    }
    if (pulseRef.current) {
      const s = 1 + (Math.sin(t * 1.4) * 0.5 + 0.5) * 0.22;
      pulseRef.current.scale.set(s, s, 1);
    }
  });

  if (!visible) return null;

  return (
    <group position={[0, 0, -5]}>
      {/* Shawshank-inspired warm golden light shaft breaking through darkness */}
      <mesh position={[0, 1.5, -1.2]} rotation={[0, 0, -0.18]}>
        <coneGeometry args={[3.2, 12, 32, 1, true]} />
        <meshBasicMaterial
          color="#fde68a"
          transparent
          opacity={0.075}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* The Prestige interlocking brass clockwork rings */}
      <mesh ref={outerGearRef}>
        <torusGeometry args={[2.35, 0.04, 12, 16]} />
        <meshStandardMaterial
          color="#d97706"
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>
      <mesh ref={innerGearRef} position={[0.45, -0.3, 0.2]}>
        <torusGeometry args={[1.35, 0.035, 12, 12]} />
        <meshStandardMaterial
          color="#fbbf24"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Interstellar celestial time-dilation rings */}
      <group ref={orbitRingRef}>
        <mesh rotation={[Math.PI / 3, 0.3, 0]}>
          <torusGeometry args={[2.9, 0.015, 12, 96]} />
          <meshBasicMaterial
            color="#93c5fd"
            transparent
            opacity={0.42}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 3.2, -0.4, 0]}>
          <torusGeometry args={[2.55, 0.015, 12, 96]} />
          <meshBasicMaterial
            color="#fde68a"
            transparent
            opacity={0.35}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Black Panther kinetic dignity resonance pulse */}
      <mesh ref={pulseRef} position={[0, 0, -0.4]}>
        <ringGeometry args={[1.72, 1.78, 64]} />
        <meshBasicMaterial
          color="#a78bfa"
          transparent
          opacity={0.28}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <pointLight position={[0, 2, 1]} intensity={2.6} color="#fbbf24" />
      <pointLight position={[-3, -1, 0]} intensity={1.4} color="#8b5cf6" />
    </group>
  );
}

