"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CHAPTER_CONTENT } from "@/config/experience";
import { ChapterShell } from "@/components/ui/ChapterShell";

interface SectionSelectionProps {
  selectedMovieId?: string | null;
  onSelectMovie?: (movieId: string) => void;
}

const LENS_TO_MOVIE_ID: Record<string, string> = {
  stark: "iron-man",
  strange: "doctor-strange",
  cobb: "inception",
  cooper: "interstellar",
};

export function IntelligenceSection({
  selectedMovieId,
  onSelectMovie,
}: SectionSelectionProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const lenses = CHAPTER_CONTENT.intelligence.lenses;
  const activeLens = lenses[selectedIdx];

  return (
    <ChapterShell
      id="intelligence"
      className="flex items-center"
      selectedMovieId={selectedMovieId}
      onSelectMovie={onSelectMovie}
    >
      <div className="space-y-12">
        <motion.blockquote
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9 }}
          className="font-serif-cinema max-w-3xl whitespace-pre-line text-2xl font-light leading-relaxed text-slate-100 sm:text-4xl md:text-[42px]"
        >
          {CHAPTER_CONTENT.intelligence.headline}
        </motion.blockquote>

        {/* Interactive Futuristic Telemetry / Archetype Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="grid gap-6 lg:grid-cols-12"
        >
          <div className="flex flex-col gap-2.5 lg:col-span-5">
            {lenses.map((lens, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={lens.id}
                  type="button"
                  onClick={() => {
                    setSelectedIdx(idx);
                    const movieId = LENS_TO_MOVIE_ID[lens.id];
                    if (movieId) onSelectMovie?.(movieId);
                  }}
                  className={`group flex items-center justify-between border px-5 py-4 text-left transition-all duration-300 ${
                    active
                      ? "border-sky-400/60 bg-sky-500/10 text-white shadow-[0_0_24px_rgba(56,189,248,0.12)]"
                      : "border-white/10 bg-[#050b16]/60 text-slate-400 hover:border-sky-300/30 hover:text-slate-200"
                  }`}
                >
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.24em] text-sky-300/85">
                      {lens.movie}
                    </p>
                    <p className="mt-1 text-sm font-medium tracking-wide">
                      {lens.label}
                    </p>
                  </div>
                  <span
                    className={`font-mono text-xs transition-transform ${
                      active ? "translate-x-0 text-amber-300" : "-translate-x-1 opacity-40"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Lens Holographic Telemetry Panel */}
          <div className="relative flex flex-col justify-between border border-sky-400/25 bg-[#040a15]/75 p-7 backdrop-blur-md lg:col-span-7 md:p-10">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-sky-300">
                Analytical Resonance // 0{selectedIdx + 1}
              </span>
              <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8]" />
            </div>

            <div className="my-8">
              <p className="text-xs uppercase tracking-[0.26em] text-amber-300/90">
                {activeLens.movie}
              </p>
              <h3 className="font-display-cinema mt-2 text-2xl tracking-[0.12em] text-white sm:text-3xl">
                {activeLens.label}
              </h3>
              <p className="font-serif-cinema mt-4 text-xl leading-relaxed text-slate-200 sm:text-2xl">
                {activeLens.detail}
              </p>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-slate-500">
              <span>Move pointer to shift 3D construct</span>
              <span>Vector Stable</span>
            </div>
          </div>
        </motion.div>
      </div>
    </ChapterShell>
  );
}

