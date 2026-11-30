"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ChapterId } from "@/config/experience";
import { CHAPTERS } from "@/config/experience";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { WebGLErrorBoundary } from "@/components/cinematic/WebGLErrorBoundary";
import { CosmosBackdrop } from "./CosmosBackdrop";
import { SingularityScene } from "./SingularityScene";
import { IntelligenceConstruct } from "./IntelligenceConstruct";
import { GuardianSkyline } from "./GuardianSkyline";
import { FamilySanctuary } from "./FamilySanctuary";
import { ArrakisDunes } from "./ArrakisDunes";
import { ChronosSanctuary } from "./ChronosSanctuary";
import { MountainHorizon } from "./MountainHorizon";

interface CinematicUniverseCanvasProps {
  activeChapter: ChapterId;
  scrollProgress: number;
}

function CameraRig({
  activeChapter,
  scrollProgress,
  prefersReducedMotion,
}: {
  activeChapter: ChapterId;
  scrollProgress: number;
  prefersReducedMotion: boolean;
}) {
  const targetPos = useMemo(() => new THREE.Vector3(0, 0, 5), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const chapterOffsets: Record<ChapterId, [number, number, number]> = {
      opening: [0, 0.15, 5.2],
      coincidence: [0.35, -0.1, 4.4],
      intelligence: [-0.25, 0.25, 4.1],
      guardian: [0, 0.3, 4.8],
      family: [0.15, 0, 4.5],
      destiny: [0, 0.4, 4.6],
      constant: [-0.15, 0.1, 4.3],
      rhythm: [0.22, 0.12, 4.65],
      journey: [0, 0.55, 4.9],
      finale: [0, 0.25, 5.4],
    };

    const [cx, cy, cz] = chapterOffsets[activeChapter];
    const pointerX = prefersReducedMotion ? 0 : state.pointer.x * 0.28;
    const pointerY = prefersReducedMotion ? 0 : state.pointer.y * 0.18;
    const floatY = prefersReducedMotion ? 0 : Math.sin(t * 0.35) * 0.08;

    targetPos.set(
      cx + pointerX,
      cy + pointerY + floatY - scrollProgress * 0.15,
      cz
    );
    const smoothing = 1 - Math.exp(-2.8 * Math.min(delta, 0.05));
    state.camera.position.lerp(targetPos, smoothing);
    state.camera.lookAt(0, 0, -4.5);
  });

  return null;
}

function FogController({ bgTone }: { bgTone: string }) {
  const fogRef = useRef<THREE.FogExp2>(null);
  const targetColor = useMemo(() => new THREE.Color(bgTone), [bgTone]);

  useFrame((_, delta) => {
    if (fogRef.current) {
      fogRef.current.color.lerp(targetColor, Math.min(1, delta * 2.0));
    }
  });

  return <fogExp2 ref={fogRef} attach="fog" args={[bgTone, 0.03]} />;
}

export function CinematicUniverseCanvas({
  activeChapter,
  scrollProgress,
}: CinematicUniverseCanvasProps) {
  const caps = useDeviceCapabilities();

  const chapterConfig = useMemo(
    () => CHAPTERS.find((c) => c.id === activeChapter) ?? CHAPTERS[0],
    [activeChapter]
  );

  if (!caps.webglSupported) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 transition-colors duration-1000"
        style={{
          background: `radial-gradient(ellipse at 50% 35%, ${chapterConfig.accentColor}1f 0%, ${chapterConfig.bgTone} 65%, #03050a 100%)`,
        }}
      />
    );
  }

  return (
    <WebGLErrorBoundary>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[2]"
      >
        <Canvas
          className="h-full w-full"
          style={{ width: "100%", height: "100%" }}
          dpr={caps.dpr}
          camera={{ position: [0, 0, 5.2], fov: 52, near: 0.1, far: 120 }}
          gl={{
            antialias: !caps.isMobile,
            powerPreference: "high-performance",
            alpha: true,
          }}
        >
          <FogController bgTone={chapterConfig.bgTone} />

          <ambientLight intensity={0.45} />
          <CameraRig
            activeChapter={activeChapter}
            scrollProgress={scrollProgress}
            prefersReducedMotion={caps.prefersReducedMotion}
          />

          <Suspense fallback={null}>
            <CosmosBackdrop
              particleScale={caps.particleScale}
              accentColor={chapterConfig.accentColor}
            />

            <SingularityScene
              visible={
                activeChapter === "opening" || activeChapter === "coincidence"
              }
              mode={activeChapter === "opening" ? "opening" : "coincidence"}
            />

            <IntelligenceConstruct
              visible={activeChapter === "intelligence"}
            />

            <GuardianSkyline
              visible={activeChapter === "guardian"}
              particleScale={caps.particleScale}
            />

            <FamilySanctuary
              visible={activeChapter === "family"}
              particleScale={caps.particleScale}
            />

            <ArrakisDunes
              visible={activeChapter === "destiny"}
              particleScale={caps.particleScale}
            />

            <ChronosSanctuary visible={activeChapter === "constant"} />

            <MountainHorizon
              visible={activeChapter === "journey" || activeChapter === "finale"}
            />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}

