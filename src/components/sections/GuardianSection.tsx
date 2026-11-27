"use client";

import { motion } from "framer-motion";
import { CHAPTER_CONTENT } from "@/config/experience";
import { ChapterShell } from "@/components/ui/ChapterShell";

interface SectionSelectionProps {
  selectedMovieId?: string | null;
  onSelectMovie?: (movieId: string) => void;
}

export function GuardianSection({
  selectedMovieId,
  onSelectMovie,
}: SectionSelectionProps) {
  return (
    <ChapterShell
      id="guardian"
      className="flex items-center"
      selectedMovieId={selectedMovieId}
      onSelectMovie={onSelectMovie}
    >
      <div className="space-y-14">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.95 }}
          className="max-w-3xl space-y-8"
        >
          <p className="text-xs uppercase tracking-[0.34em] text-slate-400">
            {CHAPTER_CONTENT.guardian.lead}
          </p>

          <p className="font-serif-cinema whitespace-pre-line text-3xl font-light leading-snug text-slate-100 sm:text-4xl md:text-5xl">
            {CHAPTER_CONTENT.guardian.body}
          </p>

          <div className="border-l-2 border-amber-300/60 pl-6 py-1">
            <p className="font-serif-cinema text-2xl italic text-amber-100 sm:text-3xl">
              {CHAPTER_CONTENT.guardian.closing}
            </p>
          </div>
        </motion.div>

        {/* Three quiet pillars of gratitude */}
        <div className="grid gap-5 md:grid-cols-3">
          {CHAPTER_CONTENT.guardian.pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: idx * 0.1 }}
              className="border border-white/10 bg-[#05070c]/75 p-6 backdrop-blur-md"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-slate-400">
                0{idx + 1} · {pillar.label}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </ChapterShell>
  );
}

