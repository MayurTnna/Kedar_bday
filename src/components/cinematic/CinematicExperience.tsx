"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CHAPTERS, type ChapterId } from "@/config/experience";
import { audioEngine } from "@/lib/audioEngine";
import { PreloaderOverlay } from "@/components/cinematic/PreloaderOverlay";
import { CinematicCursor } from "@/components/cinematic/CinematicCursor";
import { ChapterProgressNav } from "@/components/cinematic/ChapterProgressNav";
import { MovieBackdropStage } from "@/components/cinematic/MovieBackdropStage";
import { AudioController } from "@/components/audio/AudioController";
import { OpeningSection } from "@/components/sections/OpeningSection";
import { CoincidenceSection } from "@/components/sections/CoincidenceSection";
import { IntelligenceSection } from "@/components/sections/IntelligenceSection";
import { GuardianSection } from "@/components/sections/GuardianSection";
import { FamilySection } from "@/components/sections/FamilySection";
import { DestinySection } from "@/components/sections/DestinySection";
import { ConstantSection } from "@/components/sections/ConstantSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { FinaleSection } from "@/components/sections/FinaleSection";

const CinematicUniverseCanvas = dynamic(
  () =>
    import("@/components/three/CinematicUniverseCanvas").then(
      (mod) => mod.CinematicUniverseCanvas
    ),
  { ssr: false }
);

gsap.registerPlugin(ScrollTrigger);

export function CinematicExperience() {
  const [activeChapter, setActiveChapter] = useState<ChapterId>("opening");
  const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReduced) {
      const lenis = new Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      lenisRef.current = lenis;

      lenis.on("scroll", ScrollTrigger.update);

      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
      };
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? window.scrollY / docHeight : 0;
      setScrollProgress(Math.max(0, Math.min(1, pct)));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[data-chapter]")
    );

    const observer = new IntersectionObserver(
      (entries) => {
        let best: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (
            entry.isIntersecting &&
            (!best || entry.intersectionRatio > best.intersectionRatio)
          ) {
            best = entry;
          }
        }
        if (best) {
          const id = best.target.getAttribute("data-chapter") as ChapterId | null;
          if (id) {
            setActiveChapter(id);
          }
        }
      },
      {
        threshold: [0.22, 0.45, 0.65],
        rootMargin: "-12% 0px -12% 0px",
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    setSelectedMovieId(null);
    const chapter = CHAPTERS.find((c) => c.id === activeChapter);
    if (chapter) {
      audioEngine.transitionTo(chapter.audioTrackKey);
    }
  }, [activeChapter]);

  const scrollToChapter = useCallback((id: ChapterId) => {
    const el = document.getElementById(`chapter-${id}`);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.4 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleEnterExperience = useCallback(() => {
    // Trigger playback synchronously inside user click gesture
    audioEngine.unlockAndPlay("coincidence");
    scrollToChapter("coincidence");
  }, [scrollToChapter]);

  const handleSkipIntro = useCallback(() => {
    scrollToChapter("coincidence");
  }, [scrollToChapter]);

  const handleReplay = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.8 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <div className="relative min-h-screen w-full text-slate-50">
      <PreloaderOverlay />
      <CinematicCursor />

      {/* Layer 1: Original Movie Scene Artworks + Iconic Title/Character Overlays */}
      <MovieBackdropStage
        activeChapter={activeChapter}
        selectedMovieId={selectedMovieId}
      />

      {/* Layer 2: Transparent 3D WebGL Particles, Shaders & Atmospheric Effects */}
      <CinematicUniverseCanvas
        activeChapter={activeChapter}
        scrollProgress={scrollProgress}
      />

      {/* Layer 10: Subtle film grain & cinema vignette */}
      <div aria-hidden="true" className="film-grain z-10" />
      <div aria-hidden="true" className="cinema-vignette fixed inset-0 z-10" />

      {/* Navigation & Audio HUD */}
      <ChapterProgressNav
        activeChapter={activeChapter}
        scrollProgress={scrollProgress}
        onSelectChapter={scrollToChapter}
      />
      <AudioController />

      {/* Layer 20: Continuous Scroll Storyboard */}
      <main className="relative z-20">
        <OpeningSection
          onEnterExperience={handleEnterExperience}
          onSkipIntro={handleSkipIntro}
        />
        <CoincidenceSection
          selectedMovieId={selectedMovieId}
          onSelectMovie={setSelectedMovieId}
        />
        <IntelligenceSection
          selectedMovieId={selectedMovieId}
          onSelectMovie={setSelectedMovieId}
        />
        <GuardianSection
          selectedMovieId={selectedMovieId}
          onSelectMovie={setSelectedMovieId}
        />
        <FamilySection
          selectedMovieId={selectedMovieId}
          onSelectMovie={setSelectedMovieId}
        />
        <DestinySection
          selectedMovieId={selectedMovieId}
          onSelectMovie={setSelectedMovieId}
        />
        <ConstantSection
          selectedMovieId={selectedMovieId}
          onSelectMovie={setSelectedMovieId}
        />
        <JourneySection />
        <FinaleSection onReplay={handleReplay} />
      </main>
    </div>
  );
}
