"use client";

import { motion } from "framer-motion";
import { CHAPTER_CONTENT } from "@/config/experience";
import { ChapterShell } from "@/components/ui/ChapterShell";

interface SectionSelectionProps {
  selectedMovieId?: string | null;
  onSelectMovie?: (movieId: string) => void;
}

export function DestinySection({
  selectedMovieId,
  onSelectMovie,
}: SectionSelectionProps) {
  return (
    <ChapterShell
      id="destiny"
      className="flex items-center"
      selectedMovieId={selectedMovieId}
      onSelectMovie={onSelectMovie}
    >
      <div className="max-w-3xl space-y-12">
        {CHAPTER_CONTENT.destiny.statements.map((statement, idx) => (
          <motion.div
            key={statement}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: idx * 0.12 }}
            className={
              idx === 2
                ? "border-l-2 border-amber-400/70 pl-6 py-2"
                : ""
            }
          >
            <p
              className={`font-serif-cinema leading-snug ${
                idx === 0
                  ? "text-3xl font-light text-amber-50 sm:text-4xl md:text-5xl"
                  : idx === 1
                    ? "text-2xl font-light text-amber-200/95 sm:text-3xl md:text-4xl"
                    : "text-xl italic leading-relaxed text-slate-100 sm:text-2xl md:text-[28px]"
              }`}
            >
              {statement}
            </p>
          </motion.div>
        ))}
      </div>
    </ChapterShell>
  );
}

