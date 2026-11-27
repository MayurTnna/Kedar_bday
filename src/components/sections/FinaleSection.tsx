"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import {
  AUDIO_CONFIG,
  CHAPTER_CONTENT,
  EXPERIENCE_META,
} from "@/config/experience";

interface FinaleSectionProps {
  onReplay: () => void;
}

export function FinaleSection({ onReplay }: FinaleSectionProps) {
  return (
    <section
      id="chapter-finale"
      data-chapter="finale"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 py-28 md:px-12 md:py-36"
    >
      {/* Subtle lingering cinematic mountain photograph background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src={EXPERIENCE_META.photo.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[50%_28%] opacity-[0.13] blur-[2px]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(3,5,10,0.68)_0%,_#03050a_78%)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.1 }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-amber-300/85">
          {EXPERIENCE_META.birthdayDate} · {EXPERIENCE_META.projectTitle}
        </p>

        <h2 className="font-display-cinema mt-5 bg-gradient-to-b from-white via-amber-50 to-amber-200/85 bg-clip-text text-3xl font-semibold tracking-[0.12em] text-transparent sm:text-5xl md:text-6xl">
          {CHAPTER_CONTENT.finale.title}
        </h2>

        <div className="gold-hairline mx-auto my-8 max-w-xs" />

        <div className="font-serif-cinema space-y-6 text-lg leading-relaxed text-slate-200/95 sm:text-xl md:text-[23px]">
          {CHAPTER_CONTENT.finale.paragraphs.map((paragraph, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.75, delay: Math.min(idx * 0.06, 0.35) }}
              className={`whitespace-pre-line ${
                paragraph === "You would always be one of them."
                  ? "text-amber-200 font-normal italic text-2xl sm:text-3xl"
                  : ""
              }`}
            >
              {paragraph}
            </motion.p>
          ))}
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

        <p className="mt-12 text-[11px] tracking-wide text-slate-500">
          {AUDIO_CONFIG.attribution}
        </p>
      </motion.div>
    </section>
  );
}

