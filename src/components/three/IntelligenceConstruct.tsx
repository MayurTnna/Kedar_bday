"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface IntelligenceConstructProps {
  visible: boolean;
}

const mandalaVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const mandalaFragmentShader = `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    float a = atan(p.y, p.x);

    // Doctor Strange inspired sacred geometric rings
    float ring1 = smoothstep(0.015, 0.0, abs(r - 0.72));
    float ring2 = smoothstep(0.012, 0.0, abs(r - 0.52));
    float ring3 = smoothstep(0.01, 0.0, abs(r - 0.34));

    // Geometric square rotation (mandala lattice)
    float ca = cos(uTime * 0.25);
    float sa = sin(uTime * 0.25);
    vec2 rp = mat2(ca, -sa, sa, ca) * p;
    float box1 = smoothstep(0.014, 0.0, abs(max(abs(rp.x), abs(rp.y)) - 0.45));

    float ca2 = cos(-uTime * 0.25 + 0.785398);
    float sa2 = sin(-uTime * 0.25 + 0.785398);
    vec2 rp2 = mat2(ca2, -sa2, sa2, ca2) * p;
    float box2 = smoothstep(0.014, 0.0, abs(max(abs(rp2.x), abs(rp2.y)) - 0.45));

    // Radial ticks
    float ticks = smoothstep(0.92, 0.99, cos(a * 24.0 + uTime * 0.4)) *
                  smoothstep(0.55, 0.58, r) * (1.0 - smoothstep(0.68, 0.71, r));

    float goldMask = ring1 + ring2 + box1 + box2 + ticks;
    float cyanMask = ring3;

    vec3 col = vec3(0.96, 0.68, 0.18) * goldMask + vec3(0.22, 0.74, 0.97) * cyanMask;
    float alpha = clamp((goldMask + cyanMask) * 0.65, 0.0, 0.9);
    if (r > 0.96 || alpha < 0.02) discard;

    gl_FragColor = vec4(col, alpha);
  }
`;

export function IntelligenceConstruct({ visible }: IntelligenceConstructProps) {
  const rootRef = useRef<THREE.Group>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const cubesRef = useRef<THREE.Group>(null);
  const mandalaRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  // Interstellar tesseract-like vertical light threads
  const tesseractLines = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 18; i++) {
      const x = ((i % 6) - 2.5) * 1.4;
      const z = (Math.floor(i / 6) - 1) * 1.6 - 3;
      pts.push([x, 0, z]);
    }
    return pts;
  }, []);

  useFrame((state, delta) => {
    if (!visible) return;
    const t = state.clock.elapsedTime;
    if (mandalaRef.current) {
      mandalaRef.current.uniforms.uTime.value = t;
    }
    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        state.pointer.x * 0.25,
        delta * 2
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -state.pointer.y * 0.15,
        delta * 2
      );
    }
    if (ringsRef.current) {
      ringsRef.current.children.forEach((child, i) => {
        child.rotation.z += delta * (i % 2 === 0 ? 0.28 : -0.22);
        child.rotation.x += delta * 0.08 * (i + 1) * 0.3;
      });
    }
    if (cubesRef.current) {
      cubesRef.current.rotation.y += delta * 0.16;
      cubesRef.current.rotation.z -= delta * 0.11;
    }
  });

  if (!visible) return null;

  return (
    <group ref={rootRef} position={[0, 0, -4.2]}>
      {/* Doctor Strange geometric mandala shader */}
      <mesh position={[0, 0, -0.6]}>
        <planeGeometry args={[6.4, 6.4]} />
        <shaderMaterial
          ref={mandalaRef}
          vertexShader={mandalaVertexShader}
          fragmentShader={mandalaFragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Iron Man holographic HUD orbital rings */}
      <group ref={ringsRef}>
        {[1.4, 1.9, 2.5, 3.1].map((rad, i) => (
          <mesh key={rad} rotation={[i * 0.4, i * 0.5, 0]}>
            <torusGeometry args={[rad, 0.012, 12, 96]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? "#38bdf8" : "#60a5fa"}
              transparent
              opacity={0.48}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        ))}
      </group>

      {/* Inception impossible geometric nested polyhedra */}
      <group ref={cubesRef}>
        <mesh>
          <icosahedronGeometry args={[1.05, 0]} />
          <meshBasicMaterial
            color="#93c5fd"
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>
        <mesh rotation={[0.7, 0.7, 0]}>
          <boxGeometry args={[1.55, 1.55, 1.55]} />
          <meshBasicMaterial
            color="#f59e0b"
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>
      </group>

      {/* Interstellar tesseract-inspired vertical dimension filaments */}
      {tesseractLines.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <cylinderGeometry args={[0.006, 0.006, 11, 6]} />
          <meshBasicMaterial
            color={idx % 3 === 0 ? "#fbbf24" : "#38bdf8"}
            transparent
            opacity={0.14}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

