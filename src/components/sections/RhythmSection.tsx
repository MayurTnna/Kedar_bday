"use client";

import { motion } from "framer-motion";
import { Disc3, HeartHandshake, Sparkles } from "lucide-react";
import { CHAPTER_CONTENT } from "@/config/experience";
import { ChapterShell } from "@/components/ui/ChapterShell";

interface SectionSelectionProps {
  selectedMovieId?: string | null;
  onSelectMovie?: (movieId: string) => void;
}

const EQUALIZER_BARS = [0.45, 0.9, 0.65, 1.0, 0.55, 0.85, 0.7, 0.95, 0.5, 0.8, 0.6];

export function RhythmSection({
  selectedMovieId,
  onSelectMovie,
}: SectionSelectionProps) {
  return (
    <ChapterShell
      id="rhythm"
      className="flex items-center"
      selectedMovieId={selectedMovieId}
      onSelectMovie={onSelectMovie}
    >
      <div className="space-y-12">
        {/* Quirky Rap & Jazz Groove Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/10">
              <Disc3 className="h-6 w-6 animate-[spin_5s_linear_infinite] text-emerald-300" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-emerald-300/90">
                {CHAPTER_CONTENT.rhythm.eyebrow}
              </p>
              <div className="mt-1.5 flex items-end gap-1 h-4" aria-hidden="true">
                {EQUALIZER_BARS.map((height, idx) => (
                  <motion.span
                    key={idx}
                    animate={{
                      scaleY: [height * 0.4, height, height * 0.55, height * 0.95],
                    }}
                    transition={{
                      duration: 1.1 + (idx % 4) * 0.2,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut",
                      delay: idx * 0.08,
                    }}
                    style={{ originY: 1 }}
                    className="h-4 w-1 rounded-full bg-gradient-to-t from-emerald-400 to-amber-300"
                  />
                ))}
              </div>
            </div>
          </div>

          <h2 className="font-serif-cinema whitespace-pre-line text-3xl font-light leading-snug text-emerald-50 sm:text-4xl md:text-[44px]">
            {CHAPTER_CONTENT.rhythm.headline}
          </h2>

          <p className="max-w-2xl font-serif-cinema text-xl leading-relaxed text-slate-300 sm:text-2xl">
            {CHAPTER_CONTENT.rhythm.body}
          </p>
        </motion.div>

        {/* Heartfelt + Playful Birthday Wish Combo Card */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden border border-emerald-400/30 bg-[#04100e]/80 p-7 backdrop-blur-lg md:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.26em] text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              {CHAPTER_CONTENT.rhythm.giftTitle}
            </span>
            <HeartHandshake className="h-4 w-4 text-emerald-300/80" />
          </div>

          <p className="font-serif-cinema mt-6 text-2xl font-light leading-relaxed text-white sm:text-3xl">
            {CHAPTER_CONTENT.rhythm.giftMessage}
          </p>

          <div className="mt-7 flex flex-wrap gap-2.5">
            {CHAPTER_CONTENT.rhythm.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </ChapterShell>
  );
}
