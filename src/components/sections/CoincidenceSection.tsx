"use client";

import { motion } from "framer-motion";
import { CHAPTER_CONTENT } from "@/config/experience";
import { ChapterShell } from "@/components/ui/ChapterShell";

interface SectionSelectionProps {
  selectedMovieId?: string | null;
  onSelectMovie?: (movieId: string) => void;
}

export function CoincidenceSection({
  selectedMovieId,
  onSelectMovie,
}: SectionSelectionProps) {
  return (
    <ChapterShell
      id="coincidence"
      className="flex items-center"
      selectedMovieId={selectedMovieId}
      onSelectMovie={onSelectMovie}
    >
      <div className="space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9 }}
          className="max-w-2xl"
        >
          <p className="font-serif-cinema text-3xl font-light leading-snug text-slate-100 sm:text-4xl md:text-5xl">
            Two orbits sharing the same sky, waiting for one exact coordinate in time.
          </p>
        </motion.div>

        {/* Cinematic vertical timeline */}
        <div className="relative ml-2 border-l border-blue-400/25 pl-8 sm:ml-6 sm:pl-12 space-y-14">
          {CHAPTER_CONTENT.coincidence.timelineBeats.map((beat, idx) => (
            <motion.div
              key={beat.marker}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.8, delay: idx * 0.12 }}
              className="relative"
            >
              {/* Timeline node */}
              <span className="absolute -left-[41px] sm:-left-[57px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-blue-300/60 bg-[#050914]">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
              </span>

              <div className="mb-2 flex items-center gap-3">
                <span className="font-mono text-[10px] tracking-[0.28em] text-blue-300/90 uppercase">
                  {beat.marker}
                </span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-slate-400">
                  {beat.title}
                </span>
              </div>

              <p className="font-serif-cinema whitespace-pre-line text-xl leading-relaxed text-slate-100/95 sm:text-2xl md:text-[26px]">
                {beat.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </ChapterShell>
  );
}

