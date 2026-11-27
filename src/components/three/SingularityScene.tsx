"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SingularitySceneProps {
  visible: boolean;
  mode: "opening" | "coincidence";
}

const accretionVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const accretionFragmentShader = `
  uniform float uTime;
  uniform vec3 uInnerColor;
  uniform vec3 uOuterColor;
  uniform float uOpacity;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 centered = vUv - 0.5;
    float r = length(centered) * 2.0;
    float angle = atan(centered.y, centered.x);

    float ringMask = smoothstep(0.26, 0.36, r) * (1.0 - smoothstep(0.62, 0.98, r));
    float swirl = noise(vec2(r * 10.0 - uTime * 0.25, angle * 3.0 + uTime * 0.65));
    float streak = 0.55 + 0.45 * sin(angle * 4.0 - uTime * 1.1 + r * 12.0);
    float photonEdge = exp(-abs(r - 0.33) * 28.0) * 1.35;

    float intensity = (ringMask * (0.45 + 0.55 * swirl) * streak) + photonEdge;
    vec3 col = mix(uOuterColor, uInnerColor, smoothstep(0.85, 0.32, r));
    col += vec3(1.0, 0.92, 0.72) * photonEdge * 0.6;

    float alpha = clamp(intensity * uOpacity, 0.0, 1.0);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

export function SingularityScene({ visible, mode }: SingularitySceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const cubesRef = useRef<THREE.Group>(null);
  const shaderRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uInnerColor: { value: new THREE.Color("#f6d365") },
      uOuterColor: { value: new THREE.Color("#1d4ed8") },
      uOpacity: { value: 0.9 },
    }),
    []
  );

  useFrame((state, delta) => {
    if (!visible) return;
    const t = state.clock.elapsedTime;
    if (shaderRef.current) {
      shaderRef.current.uniforms.uTime.value = t;
      shaderRef.current.uniforms.uOpacity.value = THREE.MathUtils.lerp(
        shaderRef.current.uniforms.uOpacity.value,
        mode === "opening" ? 0.85 : 0.95,
        delta * 2
      );
    }
    if (groupRef.current) {
      groupRef.current.rotation.z = Math.sin(t * 0.12) * 0.08;
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        mode === "opening" ? 0.1 : -0.25,
        delta * 2
      );
    }
    if (cubesRef.current) {
      cubesRef.current.rotation.y += delta * 0.08;
      cubesRef.current.rotation.x = Math.sin(t * 0.18) * 0.15;
    }
  });

  if (!visible) return null;

  return (
    <group ref={groupRef} position={[0, 0, -4.5]}>
      {/* Event horizon core */}
      <mesh>
        <sphereGeometry args={[1.05, 48, 48]} />
        <meshBasicMaterial color="#020307" />
      </mesh>

      {/* Photon lensing halo */}
      <mesh>
        <sphereGeometry args={[1.14, 48, 48]} />
        <meshBasicMaterial
          color="#f3d27a"
          transparent
          opacity={0.14}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Accretion disk shader plane */}
      <mesh rotation={[-Math.PI / 2.45, 0.22, 0]}>
        <planeGeometry args={[8.5, 8.5, 1, 1]} />
        <shaderMaterial
          ref={shaderRef}
          vertexShader={accretionVertexShader}
          fragmentShader={accretionFragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Inception-inspired folded spatial wireframes in Chapter 01 */}
      {mode === "coincidence" && (
        <group ref={cubesRef}>
          {[2.8, 3.8, 4.9].map((radius, idx) => (
            <mesh
              key={radius}
              rotation={[idx * 0.5, idx * 0.8, 0]}
              scale={radius}
            >
              <octahedronGeometry args={[1, 0]} />
              <meshBasicMaterial
                color={idx % 2 === 0 ? "#60a5fa" : "#d4af37"}
                wireframe
                transparent
                opacity={0.16}
              />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

