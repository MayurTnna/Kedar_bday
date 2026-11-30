"use client";

import { type ReactNode } from "react";
import {
  CHAPTERS,
  MOVIE_INSPIRATIONS,
  type ChapterId,
} from "@/config/experience";

interface ChapterShellProps {
  id: ChapterId;
  children: ReactNode;
  className?: string;
  selectedMovieId?: string | null;
  onSelectMovie?: (movieId: string) => void;
}

export function ChapterShell({
  id,
  children,
  className = "",
  selectedMovieId,
  onSelectMovie,
}: ChapterShellProps) {
  const chapter = CHAPTERS.find((c) => c.id === id) ?? CHAPTERS[0];
  const chapterMovies = MOVIE_INSPIRATIONS.filter((m) => m.chapterId === id);
  const featuredMovie =
    chapterMovies.find((m) => m.id === selectedMovieId) ?? chapterMovies[0];

  return (
    <section
      id={`chapter-${id}`}
      data-chapter={id}
      className={`relative min-h-screen w-full px-6 pt-28 pb-36 md:px-12 md:pt-36 md:pb-40 lg:px-24 ${className}`}
    >
      <div className="mx-auto max-w-4xl">
        {/* Chapter header marker + interactive film theme switcher */}
        <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-3">
          <span
            className="font-mono text-xs tracking-[0.28em] uppercase"
            style={{ color: chapter.accentColor }}
          >
            Chapter {chapter.indexLabel}
          </span>
          <span className="h-[1px] w-10 bg-white/25" />
          <span className="font-display-cinema text-xs tracking-[0.24em] text-slate-200 uppercase">
            {chapter.fullTitle}
          </span>

          <div className="ml-auto flex flex-wrap gap-2">
            {chapterMovies.length > 0
              ? chapterMovies.map((m) => {
                  const isSelected = featuredMovie?.id === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onSelectMovie?.(m.id)}
                      className={`rounded-full border px-3.5 py-1.5 text-[10px] uppercase tracking-[0.18em] backdrop-blur-md transition ${
                        isSelected
                          ? "border-amber-300/70 bg-amber-400/20 text-amber-100"
                          : "border-white/15 bg-[#050812]/65 text-slate-300 hover:border-amber-300/45 hover:text-white"
                      }`}
                    >
                      {m.title} · {m.character}
                    </button>
                  );
                })
              : chapter.movies.map((m) => (
                  <span
                    key={m}
                    className="rounded-full border border-white/15 bg-[#050812]/65 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-slate-300 backdrop-blur-md"
                  >
                    {m}
                  </span>
                ))}
          </div>
        </div>

        {/* Inline non-overlapping Movie Title & Character Archetype Banner */}
        {featuredMovie && (
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-300/85">
                Archetype // {featuredMovie.character}
              </span>
              <h3 className="font-display-cinema mt-1 text-lg tracking-[0.26em] text-slate-100/90 uppercase sm:text-xl">
                {featuredMovie.title}
              </h3>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
              {featuredMovie.qualities.join(" · ")}
            </p>
          </div>
        )}

        {children}
      </div>
    </section>
  );
}
