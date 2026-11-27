"use client";

import { motion } from "framer-motion";
import { CHAPTER_CONTENT } from "@/config/experience";
import { ChapterShell } from "@/components/ui/ChapterShell";

interface SectionSelectionProps {
  selectedMovieId?: string | null;
  onSelectMovie?: (movieId: string) => void;
}

export function ConstantSection({
  selectedMovieId,
  onSelectMovie,
}: SectionSelectionProps) {
  return (
    <ChapterShell
      id="constant"
      className="flex items-center"
      selectedMovieId={selectedMovieId}
      onSelectMovie={onSelectMovie}
    >
      <div className="space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.95 }}
          className="max-w-3xl space-y-8"
        >
          <p className="font-serif-cinema whitespace-pre-line text-2xl font-light leading-relaxed text-slate-200 sm:text-3xl md:text-4xl">
            {CHAPTER_CONTENT.constant.opening}
          </p>

          <p className="font-serif-cinema text-2xl font-light text-amber-200 sm:text-3xl">
            {CHAPTER_CONTENT.constant.middle}
          </p>
        </motion.div>

        {/* Central Emotional Truth of the Entire Experience */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.0 }}
          className="relative border border-amber-300/30 bg-[#070812]/80 p-8 backdrop-blur-lg md:p-12 shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
        >
          <div className="gold-hairline mb-6 max-w-xs" />
          <p className="font-serif-cinema whitespace-pre-line text-2xl font-normal leading-relaxed text-white sm:text-3xl md:text-[34px]">
            {CHAPTER_CONTENT.constant.centralTruth}
          </p>
          <div className="gold-hairline mt-6 max-w-xs" />
        </motion.div>

        {/* Four film resonances: Interstellar, The Prestige, Shawshank, Black Panther */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CHAPTER_CONTENT.constant.resonances.map((item, idx) => {
            const movieIdMap: Record<string, string> = {
              Interstellar: "interstellar",
              "The Prestige": "prestige",
              "The Shawshank Redemption": "shawshank",
              "Black Panther": "black-panther",
            };
            const targetId = movieIdMap[item.movie];
            const isSelected = selectedMovieId === targetId;
            return (
              <button
                key={item.movie}
                type="button"
                onClick={() => targetId && onSelectMovie?.(targetId)}
                className={`text-left border p-5 backdrop-blur-sm transition ${
                  isSelected
                    ? "border-amber-300/60 bg-amber-400/12"
                    : "border-white/10 bg-[#050812]/65 hover:border-amber-300/40"
                }`}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-300/85">
                  {item.movie}
                </p>
                <h3 className="font-display-cinema mt-1.5 text-sm tracking-[0.12em] text-slate-100">
                  {item.trait}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                  {item.note}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </ChapterShell>
  );
}

