"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import { CHAPTER_CONTENT, EXPERIENCE_META } from "@/config/experience";

interface OpeningSectionProps {
  onEnterExperience: () => void;
  onSkipIntro: () => void;
}

export function OpeningSection({
  onEnterExperience,
  onSkipIntro,
}: OpeningSectionProps) {
  const [stage, setStage] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      setStage(2);
      return;
    }
    const t1 = window.setTimeout(() => setStage(1), 900);
    const t2 = window.setTimeout(() => setStage(2), 2000);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  return (
    <section
      id="chapter-opening"
      data-chapter="opening"
      className="relative flex min-h-screen w-full flex-col items-center justify-center px-6 py-24 text-center"
    >
      {/* Skip intro button always accessible immediately */}
      <button
        type="button"
        onClick={onSkipIntro}
        className="absolute right-6 bottom-8 sm:top-20 sm:bottom-auto z-20 rounded-full border border-white/15 bg-white/[0.03] px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-slate-300 backdrop-blur-sm transition hover:border-amber-300/50 hover:text-amber-200"
      >
        {CHAPTER_CONTENT.opening.skipLabel} →
      </button>

      <div className="mx-auto max-w-3xl">
        {/* Prelude Lines */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="font-serif-cinema space-y-1.5 text-lg font-light tracking-wide text-slate-300 sm:text-xl md:text-2xl"
        >
          {CHAPTER_CONTENT.opening.preludeLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </motion.div>

        {/* Date Line */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: stage >= 1 ? 1 : 0, y: stage >= 1 ? 0 : 12 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="mt-8 text-xs uppercase tracking-[0.32em] text-amber-300/90 sm:text-sm"
        >
          {CHAPTER_CONTENT.opening.dateLine}
        </motion.p>

        {/* Hollywood Title Reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, letterSpacing: "0.42em" }}
          animate={{
            opacity: stage >= 2 ? 1 : 0,
            scale: stage >= 2 ? 1 : 0.96,
            letterSpacing: stage >= 2 ? "0.26em" : "0.42em",
          }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10"
        >
          <div className="gold-hairline mx-auto mb-6 max-w-xs" />
          <h1 className="font-display-cinema bg-gradient-to-b from-white via-slate-100 to-amber-200/80 bg-clip-text text-4xl font-semibold text-transparent sm:text-6xl md:text-7xl">
            {EXPERIENCE_META.recipientName}
          </h1>
          <p className="mt-4 text-[11px] uppercase tracking-[0.35em] text-slate-400">
            Directed &amp; Crafted by {EXPERIENCE_META.creatorName}
          </p>
          <div className="gold-hairline mx-auto mt-6 max-w-xs" />
        </motion.div>

        {/* Enter Experience CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: stage >= 2 ? 1 : 0, y: stage >= 2 ? 0 : 14 }}
          transition={{ duration: 0.8, delay: 0.2 }}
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
          <span className="text-[11px] tracking-[0.18em] text-slate-500">
            Activates ambient score · Or scroll freely anytime
          </span>
        </motion.div>
      </div>
    </section>
  );
}

