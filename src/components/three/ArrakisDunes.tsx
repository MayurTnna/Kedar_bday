"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ArrakisDunesProps {
  visible: boolean;
  particleScale: number;
}

const duneVertexShader = `
  uniform float uTime;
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

  void main() {
    vUv = uv;
    vec3 pos = position;

    float wave1 = sin(pos.x * 0.28 + pos.y * 0.14 + uTime * 0.08) * 0.85;
    float wave2 = abs(sin(pos.x * 0.45 - pos.y * 0.25)) * 0.65;
    float ridge = noise(pos.xy * 0.18 + vec2(uTime * 0.03, 0.0)) * 1.45;
    float ripple = sin(pos.x * 3.5 + pos.y * 1.2) * 0.04;

    float elev = wave1 + wave2 + ridge + ripple;
    pos.z += elev;
    vElevation = elev;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const duneFragmentShader = `
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    vec3 shadowSand = vec3(0.14, 0.08, 0.03);
    vec3 midSand = vec3(0.56, 0.36, 0.14);
    vec3 sunlitSand = vec3(0.92, 0.72, 0.34);

    float lightMix = clamp((vElevation + 0.4) / 2.6, 0.0, 1.0);
    vec3 col = mix(shadowSand, midSand, smoothstep(0.0, 0.55, lightMix));
    col = mix(col, sunlitSand, smoothstep(0.55, 1.0, lightMix));

    // Distance horizon fade into warm amber dusk
    float distFade = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
    float edgeFade = smoothstep(0.0, 0.15, vUv.x) * smoothstep(1.0, 0.85, vUv.x);
    float alpha = distFade * edgeFade * 0.92;

    if (alpha < 0.02) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

export function ArrakisDunes({ visible, particleScale }: ArrakisDunesProps) {
  const shaderRef = useRef<THREE.ShaderMaterial>(null);
  const sandRef = useRef<THREE.Points>(null);

  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  const sandCount = Math.max(150, Math.round(450 * particleScale));
  const sandPositions = useMemo(() => {
    const arr = new Float32Array(sandCount * 3);
    for (let i = 0; i < sandCount; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 1] = Math.random() * 5 - 2;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 14 - 3;
    }
    return arr;
  }, [sandCount]);

  useFrame((state, delta) => {
    if (!visible) return;
    if (shaderRef.current) {
      shaderRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
    if (sandRef.current) {
      const pos = sandRef.current.geometry.attributes.position
        .array as Float32Array;
      for (let i = 0; i < sandCount; i++) {
        pos[i * 3] += delta * 1.4;
        if (pos[i * 3] > 10) pos[i * 3] = -10;
      }
      sandRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  if (!visible) return null;

  return (
    <group>
      {/* Distant volumetric solar disc */}
      <mesh position={[0, 2.4, -15]}>
        <circleGeometry args={[3.1, 48]} />
        <meshBasicMaterial
          color="#fcd34d"
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 2.4, -15.2]}>
        <circleGeometry args={[6.2, 48]} />
        <meshBasicMaterial
          color="#b45309"
          transparent
          opacity={0.14}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Procedural GLSL Sand Dunes */}
      <mesh position={[0, -2.5, -7.5]} rotation={[-Math.PI / 2.25, 0, 0]}>
        <planeGeometry args={[28, 20, 96, 64]} />
        <shaderMaterial
          ref={shaderRef}
          vertexShader={duneVertexShader}
          fragmentShader={duneFragmentShader}
          uniforms={uniforms}
          transparent
        />
      </mesh>

      {/* Sweeping desert dust / spice particles */}
      <points ref={sandRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[sandPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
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

