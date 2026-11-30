"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Music2, PenTool, RotateCcw } from "lucide-react";
import {
  AUDIO_CONFIG,
  CHAPTER_CONTENT,
  EXPERIENCE_META,
} from "@/config/experience";
import { audioEngine } from "@/lib/audioEngine";
import { useAudioState } from "@/hooks/useAudioState";
import { withBasePath } from "@/lib/assetPath";

interface FinaleSectionProps {
  onReplay: () => void;
}

function PencilWritingLine({
  text,
  active,
  delay,
  duration,
  className = "",
}: {
  text: string;
  active: boolean;
  delay: number;
  duration: number;
  className?: string;
}) {
  return (
    <div className="relative mx-auto inline-block max-w-full py-1">
      {/* Revealed handwritten cursive text */}
      <motion.p
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={
          active
            ? { clipPath: "inset(0 0% 0 0)" }
            : { clipPath: "inset(0 100% 0 0)" }
        }
        transition={{ duration, delay, ease: "easeInOut" }}
        className={`font-script-cinema ${className}`}
      >
        {text}
      </motion.p>

      {/* Moving pencil / nib tip sweeping across the line */}
      {active && (
        <motion.span
          aria-hidden="true"
          initial={{ left: "0%", opacity: 0 }}
          animate={{
            left: ["0%", "100%"],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration,
            delay,
            ease: "easeInOut",
            times: [0, 0.08, 0.9, 1],
          }}
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1 text-amber-300 drop-shadow-[0_0_10px_rgba(251,191,36,0.95)]"
        >
          <PenTool className="h-4 w-4 -rotate-45" />
        </motion.span>
      )}
    </div>
  );
}

export function FinaleSection({ onReplay }: FinaleSectionProps) {
  const [handwritingKey, setHandwritingKey] = useState(0);
  const dedicationRef = useRef<HTMLDivElement>(null);
  const isDedicationInView = useInView(dedicationRef, {
    once: true,
    amount: 0.2,
  });
  const { activeChapter } = useAudioState();

  return (
    <section
      id="chapter-finale"
      data-chapter="finale"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 py-28 md:px-12 md:py-36"
    >
      {/* Subtle lingering cinematic mountain photograph background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <img
          suppressHydrationWarning
          src={withBasePath(EXPERIENCE_META.photo.src)}
          alt=""
          className="h-full w-full object-cover object-[50%_28%] opacity-[0.13] blur-[2px]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(3,5,10,0.68)_0%,_#03050a_78%)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-2xl text-center"
      >
        {/* Pencil-Written Cursive Song Dedication Intro */}
        <div
          ref={dedicationRef}
          key={handwritingKey}
          className="mb-14 rounded-2xl border border-amber-200/20 bg-[#050811]/75 px-6 py-8 backdrop-blur-md sm:px-10 sm:py-10 shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
        >
          <div className="flex flex-col items-center space-y-4">
            <PencilWritingLine
              text={CHAPTER_CONTENT.finale.dedicationIntroLine1}
              active={isDedicationInView || handwritingKey > 0}
              delay={0.2}
              duration={2.0}
              className="text-2xl text-slate-100 sm:text-3xl md:text-4xl"
            />
            <PencilWritingLine
              text={CHAPTER_CONTENT.finale.dedicationIntroLine2}
              active={isDedicationInView || handwritingKey > 0}
              delay={2.25}
              duration={2.0}
              className="text-2xl text-amber-100 sm:text-3xl md:text-4xl"
            />
            <div className="pt-2">
              <PencilWritingLine
                text={CHAPTER_CONTENT.finale.dedicationName}
                active={isDedicationInView || handwritingKey > 0}
                delay={4.35}
                duration={1.3}
                className="text-5xl font-bold tracking-wide text-amber-300 drop-shadow-[0_0_24px_rgba(251,191,36,0.4)] sm:text-6xl md:text-7xl"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setHandwritingKey((k) => k + 1)}
              className="text-[10px] font-mono uppercase tracking-[0.24em] text-slate-400 transition hover:text-amber-300"
            >
              ↻ Replay Pencil Dedication
            </button>
            <button
              type="button"
              onClick={() =>
                audioEngine.unlockAndPlay(
                  activeChapter === "finale-perfect"
                    ? "finale"
                    : "finale-perfect"
                )
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-400/10 px-3.5 py-1 text-[10px] font-mono uppercase tracking-[0.2em] text-amber-200 transition hover:border-amber-300/60"
            >
              <Music2 className="h-3 w-3" />
              <span>
                {activeChapter === "finale-perfect"
                  ? "Switch to Tere Jaisa Yaar Kahan"
                  : "Play Dedicated Song: Perfect"}
              </span>
            </button>
          </div>
        </div>

        <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-amber-300/85">
          {EXPERIENCE_META.birthdayDate} · {EXPERIENCE_META.projectTitle}
        </p>

        <h2 className="font-display-cinema mt-5 bg-gradient-to-b from-white via-amber-50 to-amber-200/85 bg-clip-text text-3xl font-semibold tracking-[0.12em] text-transparent sm:text-5xl md:text-6xl">
          {CHAPTER_CONTENT.finale.title}
        </h2>

        <div className="gold-hairline mx-auto my-8 max-w-xs" />

        <div className="font-serif-cinema space-y-6 text-lg leading-relaxed text-slate-200/95 sm:text-xl md:text-[23px]">
          {CHAPTER_CONTENT.finale.paragraphs.map((paragraph, idx) => {
            const isKrishnaLine = paragraph.includes("Krishna to a Sudama");
            const isAlwaysLine =
              paragraph === "You would always be one of them.";
            return (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{
                  duration: 0.75,
                  delay: Math.min(idx * 0.05, 0.3),
                }}
                className={`whitespace-pre-line ${
                  isKrishnaLine
                    ? "rounded-xl border border-amber-300/25 bg-amber-400/[0.06] px-5 py-4 text-amber-100 italic"
                    : isAlwaysLine
                      ? "text-amber-200 font-normal italic text-2xl sm:text-3xl"
                      : ""
                }`}
              >
                {paragraph}
              </motion.p>
            );
          })}
        </div>

        <p className="font-display-cinema mt-10 text-lg tracking-[0.2em] text-amber-300">
          {CHAPTER_CONTENT.finale.signature}
        </p>

        <div className="gold-hairline mx-auto my-10 max-w-xs" />

        <p className="font-serif-cinema text-base italic tracking-wider text-slate-400 sm:text-lg">
          {CHAPTER_CONTENT.finale.epilogue}
        </p>

        <div className="mt-12">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-2.5 rounded-full border border-amber-300/40 bg-amber-400/10 px-7 py-3.5 text-xs uppercase tracking-[0.26em] text-amber-100 backdrop-blur-md transition-all duration-300 hover:border-amber-200 hover:bg-amber-400/20 hover:shadow-[0_0_32px_rgba(212,175,55,0.25)]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-amber-300" />
            <span>{CHAPTER_CONTENT.finale.replayLabel}</span>
          </button>
        </div>

        {AUDIO_CONFIG.attribution && (
          <p className="mt-12 text-[11px] tracking-wide text-slate-500">
            {AUDIO_CONFIG.attribution}
          </p>
        )}
      </motion.div>
    </section>
  );
}
