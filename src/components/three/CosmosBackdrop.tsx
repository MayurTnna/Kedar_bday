"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CosmosBackdropProps {
  particleScale: number;
  accentColor: string;
}

export function CosmosBackdrop({
  particleScale,
  accentColor,
}: CosmosBackdropProps) {
  const starsRef = useRef<THREE.Points>(null);
  const dustRef = useRef<THREE.Points>(null);
  const targetColor = useMemo(() => new THREE.Color(accentColor), [accentColor]);
  const dustMaterialRef = useRef<THREE.PointsMaterial>(null);

  const starCount = Math.max(450, Math.round(1600 * particleScale));
  const dustCount = Math.max(120, Math.round(350 * particleScale));

  const starPositions = useMemo(() => {
    const arr = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 18 + Math.random() * 65;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [starCount]);

  const dustPositions = useMemo(() => {
    const arr = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 26;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 22;
    }
    return arr;
  }, [dustCount]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (starsRef.current) {
      starsRef.current.rotation.y += delta * 0.012;
      starsRef.current.rotation.x = Math.sin(t * 0.05) * 0.04;
    }
    if (dustRef.current) {
      dustRef.current.rotation.y -= delta * 0.018;
      dustRef.current.position.y = Math.sin(t * 0.15) * 0.35;
    }
    if (dustMaterialRef.current) {
      dustMaterialRef.current.color.lerp(targetColor, delta * 1.5);
    }
  });

  return (
    <group>
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[starPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.11}
          color="#e2e8f0"
          transparent
          opacity={0.78}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dustPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          ref={dustMaterialRef}
          size={0.075}
          color="#d4af37"
          transparent
          opacity={0.45}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

