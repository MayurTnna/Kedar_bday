"use client";

import { motion } from "framer-motion";
import { CHAPTER_CONTENT } from "@/config/experience";
import { ChapterShell } from "@/components/ui/ChapterShell";

interface SectionSelectionProps {
  selectedMovieId?: string | null;
  onSelectMovie?: (movieId: string) => void;
}

export function FamilySection({
  selectedMovieId,
  onSelectMovie,
}: SectionSelectionProps) {
  return (
    <ChapterShell
      id="family"
      className="flex items-center"
      selectedMovieId={selectedMovieId}
      onSelectMovie={onSelectMovie}
    >
      <div className="relative space-y-12">
        {/* Subtle warm gold radial backdrop shift */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-10 -inset-y-12 -z-10 bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.12)_0%,_transparent_68%)]"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.95 }}
          className="max-w-3xl space-y-10"
        >
          <h2 className="font-serif-cinema whitespace-pre-line text-3xl font-light leading-snug text-amber-50 sm:text-4xl md:text-5xl">
            {CHAPTER_CONTENT.family.mainStatement}
          </h2>

          <div className="gold-hairline max-w-md" />

          <p className="font-serif-cinema whitespace-pre-line text-xl leading-relaxed text-slate-200/95 sm:text-2xl md:text-[28px]">
            {CHAPTER_CONTENT.family.secondStatement}
          </p>

          <div className="border border-amber-300/25 bg-[#0c0905]/70 p-7 backdrop-blur-md md:p-9">
            <p className="font-serif-cinema text-xl italic leading-relaxed text-amber-200 sm:text-2xl">
              &ldquo;{CHAPTER_CONTENT.family.closingStatement}&rdquo;
            </p>
          </div>
        </motion.div>
      </div>
    </ChapterShell>
  );
}

