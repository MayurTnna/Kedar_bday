"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, Play, Sparkles } from "lucide-react";
import {
  CHAPTER_CONTENT,
  EXPERIENCE_META,
  MOVIE_INSPIRATIONS,
} from "@/config/experience";
import { audioEngine } from "@/lib/audioEngine";
import { withBasePath } from "@/lib/assetPath";

interface OpeningSectionProps {
  onEnterExperience: () => void;
  onSkipIntro: () => void;
}

const MONTAGE_FRAMES = MOVIE_INSPIRATIONS.filter((m) => m.id !== "rap-jazz");

export function OpeningSection({
  onEnterExperience,
  onSkipIntro,
}: OpeningSectionProps) {
  /**
   * phase:
   * - "standby": Shows Play Opening button so Marvel Opening Theme unlocks cleanly on user click
   * - "montage": Marvel-Studios-style rapid hero/cinema flipbook montage (~9.5s)
   * - "complete": Montage finished -> reveals KEDAR SONEJI + ENTER EXPERIENCE button
   */
  const [phase, setPhase] = useState<"standby" | "montage" | "complete">(
    "standby"
  );
  const [frameIdx, setFrameIdx] = useState(0);

  // Preload & pre-seek Marvel Opening Theme while user is on standby so audio starts instantaneously
  useEffect(() => {
    audioEngine.preload("opening");
  }, []);

  useEffect(() => {
    if (phase !== "montage") return;

    let step = 0;
    const totalFlips = 18;
    const flipTimer = window.setInterval(() => {
      step += 1;
      setFrameIdx((prev) => (prev + 1) % MONTAGE_FRAMES.length);
      if (step >= totalFlips) {
        window.clearInterval(flipTimer);
      }
    }, 520);

    const finishTimer = window.setTimeout(() => {
      setPhase("complete");
    }, 9800);

    return () => {
      window.clearInterval(flipTimer);
      window.clearTimeout(finishTimer);
    };
  }, [phase]);

  const startOpeningSequence = () => {
    audioEngine.unlockAndPlay("opening");
    setFrameIdx(0);
    setPhase("montage");
  };

  const currentHero = MONTAGE_FRAMES[frameIdx % MONTAGE_FRAMES.length];

  return (
    <section
      id="chapter-opening"
      data-chapter="opening"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 py-24 text-center"
    >
      {/* Skip intro always accessible */}
      <button
        type="button"
        onClick={onSkipIntro}
        className="absolute right-6 bottom-8 sm:top-20 sm:bottom-auto z-30 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-slate-300 backdrop-blur-sm transition hover:border-amber-300/50 hover:text-amber-200"
      >
        {CHAPTER_CONTENT.opening.skipLabel} →
      </button>

      {/* PHASE 1: Standby Launch Gate (guarantees Marvel Opening Theme plays in sync) */}
      {phase === "standby" && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 mx-auto max-w-2xl space-y-8"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.36em] text-amber-300/85">
            {EXPERIENCE_META.birthdayDate} · A Film By{" "}
            {EXPERIENCE_META.creatorName}
          </p>

          <h1 className="font-display-cinema bg-gradient-to-b from-white via-slate-100 to-amber-200/80 bg-clip-text text-4xl font-semibold tracking-[0.24em] text-transparent sm:text-6xl">
            {EXPERIENCE_META.projectTitle}
          </h1>

          <p className="font-serif-cinema text-lg italic text-slate-300 sm:text-xl">
            Turn up your sound for the Marvel-style opening montage.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={startOpeningSequence}
              className="group inline-flex items-center gap-3 rounded-full border border-red-400/55 bg-gradient-to-r from-red-700/35 via-amber-500/20 to-red-700/35 px-9 py-4 text-xs font-semibold uppercase tracking-[0.28em] text-white backdrop-blur-md transition-all duration-300 hover:border-amber-300 hover:shadow-[0_0_48px_rgba(220,38,38,0.4)]"
            >
              <Play className="h-4 w-4 fill-amber-300 text-amber-300 transition-transform group-hover:scale-110" />
              <span>Play Opening Sequence</span>
            </button>
          </div>
        </motion.div>
      )}

      {/* PHASE 2: Marvel-Studios-Style Hero Flipbook Montage */}
      {phase === "montage" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-25 flex flex-col items-center justify-center bg-[#030408]/90 px-6"
        >
          {/* Rapidly flipping widescreen cinema frames with dramatic crimson-gold Marvel tint */}
          <div className="relative h-[58vh] w-full max-w-5xl overflow-hidden rounded-xl border border-amber-300/25 shadow-[0_0_120px_rgba(185,28,28,0.35)]">
            <AnimatePresence mode="sync">
              <motion.div
                key={currentHero.id + "-" + frameIdx}
                initial={{ opacity: 0.25, scale: 1.14, rotateX: 6 }}
                animate={{ opacity: 0.9, scale: 1.0, rotateX: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.38, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <img
                  src={withBasePath(currentHero.sceneImage)}
                  alt=""
                  className="h-full w-full object-cover object-center"
                />
                {/* Iconic Marvel crimson/gold kinetic color wash */}
                <div className="absolute inset-0 bg-gradient-to-tr from-red-900/55 via-transparent to-amber-500/25 mix-blend-screen" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030408] via-[#030408]/35 to-[#030408]/70" />
              </motion.div>
            </AnimatePresence>

            {/* Giant Monumental Block Title Overlay */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center p-6">
              <motion.p
                key={currentHero.character}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-3 font-mono text-[11px] uppercase tracking-[0.38em] text-amber-300"
              >
                {currentHero.character} // {currentHero.title}
              </motion.p>

              <div className="border-y-2 border-amber-200/70 bg-red-800/75 px-6 py-3 backdrop-blur-sm sm:px-10 sm:py-4 shadow-[0_0_40px_rgba(185,28,28,0.65)]">
                <h2 className="font-display-cinema text-3xl font-bold tracking-[0.24em] text-white sm:text-5xl md:text-6xl">
                  KEDAR SONEJI
                </h2>
              </div>

              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.34em] text-slate-200/85">
                {currentHero.qualities.join(" · ")}
              </p>
            </div>
          </div>

          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.34em] text-amber-300/75">
            Assembling Universe · Standby for Entry
          </p>
        </motion.div>
      )}

      {/* PHASE 3: Post-Animation Title Lockup + ENTER EXPERIENCE */}
      {phase === "complete" && (
        <div className="relative z-20 mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
            className="font-serif-cinema space-y-1.5 text-lg font-light tracking-wide text-slate-300 sm:text-xl md:text-2xl"
          >
            {CHAPTER_CONTENT.opening.preludeLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
            className="mt-8 text-xs uppercase tracking-[0.32em] text-amber-300/90 sm:text-sm"
          >
            {CHAPTER_CONTENT.opening.dateLine}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10"
          >
            <div className="gold-hairline mx-auto mb-6 max-w-xs" />
            <h1 className="font-display-cinema bg-gradient-to-b from-white via-slate-100 to-amber-200/80 bg-clip-text text-4xl font-semibold tracking-[0.26em] text-transparent sm:text-6xl md:text-7xl">
              {EXPERIENCE_META.recipientName}
            </h1>
            <p className="mt-4 text-[11px] uppercase tracking-[0.35em] text-slate-400">
              Directed &amp; Crafted by {EXPERIENCE_META.creatorName}
            </p>
            <div className="gold-hairline mx-auto mt-6 max-w-xs" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.8 }}
            className="mt-12 flex flex-col items-center gap-4"
          >
            <button
              type="button"
              onClick={onEnterExperience}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-amber-300/50 bg-amber-400/10 px-8 py-4 text-xs font-medium uppercase tracking-[0.28em] text-amber-100 backdrop-blur-md transition-all duration-500 hover:border-amber-200 hover:bg-amber-400/20 hover:shadow-[0_0_40px_rgba(212,175,55,0.28)]"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-300 transition-transform duration-500 group-hover:rotate-45" />
              <span>{CHAPTER_CONTENT.opening.ctaLabel}</span>
              <ArrowDown className="h-3.5 w-3.5 text-amber-300 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
            <button
              type="button"
              onClick={startOpeningSequence}
              className="text-[10px] font-mono uppercase tracking-[0.26em] text-slate-500 transition hover:text-amber-300"
            >
              ↻ Replay Opening Montage
            </button>
          </motion.div>
        </div>
      )}
    </section>
  );
}
