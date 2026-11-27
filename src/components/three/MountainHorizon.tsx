"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface MountainHorizonProps {
  visible: boolean;
}

const mountainVertexShader = `
  varying float vElevation;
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

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.55;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Valley depression in center + dramatic side peaks
    float valleyFactor = smoothstep(0.0, 5.5, abs(pos.x));
    float ridge = fbm(pos.xy * 0.28 + vec2(2.3, 4.1));
    float peaks = pow(ridge, 1.55) * (1.8 + valleyFactor * 3.6);

    pos.z += peaks;
    vElevation = peaks;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const mountainFragmentShader = `
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    vec3 valleyFloor = vec3(0.05, 0.09, 0.11);
    vec3 alpineSlope = vec3(0.11, 0.18, 0.24);
    vec3 summitGlow = vec3(0.45, 0.58, 0.72);
    vec3 warmRim = vec3(0.85, 0.68, 0.36);

    float h = clamp(vElevation / 3.4, 0.0, 1.0);
    vec3 col = mix(valleyFloor, alpineSlope, smoothstep(0.05, 0.55, h));
    col = mix(col, summitGlow, smoothstep(0.55, 0.92, h));
    col = mix(col, warmRim, smoothstep(0.86, 1.0, h) * 0.45);

    float fadeY = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.75, vUv.y);
    float fadeX = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
    float alpha = fadeY * fadeX * 0.9;
    if (alpha < 0.02) discard;

    gl_FragColor = vec4(col, alpha);
  }
`;

export function MountainHorizon({ visible }: MountainHorizonProps) {
  const groupRef = useRef<THREE.Group>(null);
  const uniforms = useMemo(() => ({}), []);

  useFrame((state, delta) => {
    if (!visible || !groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      -2.3 + Math.sin(t * 0.2) * 0.08,
      delta * 1.5
    );
  });

  if (!visible) return null;

  return (
    <group ref={groupRef} position={[0, -2.5, -7.2]}>
      <mesh rotation={[-Math.PI / 2.22, 0, 0]}>
        <planeGeometry args={[28, 18, 96, 64]} />
        <shaderMaterial
          vertexShader={mountainVertexShader}
          fragmentShader={mountainFragmentShader}
          uniforms={uniforms}
          transparent
        />
      </mesh>
    </group>
  );
}

