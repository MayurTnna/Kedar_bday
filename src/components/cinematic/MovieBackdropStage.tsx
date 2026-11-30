"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CHAPTERS,
  MOVIE_INSPIRATIONS,
  type ChapterId,
  type MovieInspiration,
} from "@/config/experience";
import { withBasePath } from "@/lib/assetPath";

interface MovieBackdropStageProps {
  activeChapter: ChapterId;
  selectedMovieId: string | null;
}

function MovieTitlePlate({ movie }: { movie: MovieInspiration }) {
  const renderStyledTitle = () => {
    switch (movie.titleStyle) {
      case "dune":
        return (
          <div className="flex items-center gap-2.5 text-xl font-light tracking-[0.45em] text-amber-200/85 sm:text-2xl md:text-3xl">
            <span>D</span>
            <span className="inline-block scale-x-90 border-b-2 border-amber-300/60 pb-0.5">
              U
            </span>
            <span>N</span>
            <span>E</span>
          </div>
        );
      case "godfather":
        return (
          <div className="font-serif-cinema relative inline-block text-xl font-semibold tracking-[0.08em] text-amber-100/90 sm:text-2xl md:text-3xl">
            <span className="text-[10px] uppercase tracking-[0.36em] text-amber-300/75 block mb-0.5">
              The
            </span>
            <span className="relative">
              Godfather
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-gradient-to-r from-amber-400/70 via-amber-200/40 to-transparent"
              />
            </span>
          </div>
        );
      case "interstellar":
        return (
          <p className="font-sans-cinema text-lg font-light tracking-[0.36em] text-blue-100/85 uppercase sm:text-2xl md:text-[28px]">
            {movie.title}
          </p>
        );
      case "darkknight":
        return (
          <p className="font-display-cinema text-lg font-bold tracking-[0.22em] text-slate-200/85 uppercase sm:text-2xl md:text-[28px] drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
            {movie.title}
          </p>
        );
      case "ironman":
        return (
          <p className="font-display-cinema bg-gradient-to-r from-sky-200 via-cyan-100 to-amber-300 bg-clip-text text-lg font-bold tracking-[0.26em] text-transparent uppercase sm:text-2xl md:text-[28px]">
            {movie.title}
          </p>
        );
      case "strange":
        return (
          <p className="font-display-cinema bg-gradient-to-b from-amber-100 via-amber-300 to-orange-400 bg-clip-text text-lg font-semibold tracking-[0.22em] text-transparent uppercase sm:text-2xl md:text-[28px]">
            {movie.title}
          </p>
        );
      case "panther":
        return (
          <p className="font-display-cinema bg-gradient-to-r from-violet-200 via-slate-100 to-amber-300 bg-clip-text text-lg font-semibold tracking-[0.24em] text-transparent uppercase sm:text-2xl md:text-[28px]">
            {movie.title}
          </p>
        );
      case "rapjazz":
        return (
          <p className="font-display-cinema bg-gradient-to-r from-emerald-300 via-amber-200 to-emerald-200 bg-clip-text text-lg font-semibold tracking-[0.24em] text-transparent uppercase sm:text-2xl md:text-[28px]">
            {movie.title}
          </p>
        );
      default:
        return (
          <p className="font-display-cinema text-lg font-semibold tracking-[0.22em] text-slate-100/85 uppercase sm:text-2xl md:text-[28px]">
            {movie.title}
          </p>
        );
    }
  };

  return (
    <motion.div
      key={movie.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.8 }}
      className="pointer-events-none fixed bottom-20 right-8 z-[4] hidden max-w-sm rounded-xl border border-white/10 bg-[#03050a]/60 px-5 py-3.5 text-right backdrop-blur-md xl:block"
    >
      <div className="space-y-1.5">
        <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-amber-300/85">
          Archetype // {movie.character}
        </p>
        {renderStyledTitle()}
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400/90">
          {movie.qualities.join(" · ")}
        </p>
      </div>
    </motion.div>
  );
}

export function MovieBackdropStage({
  activeChapter,
  selectedMovieId,
}: MovieBackdropStageProps) {
  const chapterMovies = useMemo(() => {
    if (activeChapter === "opening") {
      return [MOVIE_INSPIRATIONS[0]]; // Interstellar overture
    }
    if (activeChapter === "journey" || activeChapter === "finale") {
      return [];
    }
    const list = MOVIE_INSPIRATIONS.filter(
      (m) => m.chapterId === activeChapter
    );
    return list.length > 0 ? list : [MOVIE_INSPIRATIONS[0]];
  }, [activeChapter]);

  const [cycleIndex, setCycleIndex] = useState(0);

  useEffect(() => {
    setCycleIndex(0);
    if (chapterMovies.length <= 1) return;
    const timer = window.setInterval(() => {
      setCycleIndex((i) => (i + 1) % chapterMovies.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [activeChapter, chapterMovies.length]);

  const activeMovie = useMemo(() => {
    if (selectedMovieId) {
      const picked = MOVIE_INSPIRATIONS.find((m) => m.id === selectedMovieId);
      if (picked) return picked;
    }
    return chapterMovies[cycleIndex % Math.max(1, chapterMovies.length)] ?? null;
  }, [activeChapter, chapterMovies, cycleIndex, selectedMovieId]);

  const chapterMeta =
    CHAPTERS.find((c) => c.id === activeChapter) ?? CHAPTERS[0];

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] overflow-hidden transition-colors duration-[1400ms] ease-out"
        style={{ backgroundColor: chapterMeta.bgTone }}
      >
        <AnimatePresence mode="sync">
          {activeMovie && (
            <motion.div
              key={activeMovie.id}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{
                opacity: activeChapter === "opening" ? 0.42 : 0.56,
                scale: 1.0,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <img
                src={withBasePath(activeMovie.sceneImage)}
                alt=""
                className={
                  activeMovie.id === "godfather"
                    ? "h-full w-full object-contain object-right pr-4 sm:pr-12 opacity-90"
                    : "h-full w-full object-cover object-center"
                }
              />
              {/* Atmospheric readability gradient so foreground storytelling stays sharp */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#03050a]/88 via-[#03050a]/55 to-[#03050a]/40" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#03050a]/90 via-transparent to-[#03050a]/65" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Original-style Movie Title & Character Plate (only shown on wide opening viewport to avoid content collision) */}
      <AnimatePresence mode="wait">
        {activeMovie && activeChapter === "opening" && (
          <MovieTitlePlate movie={activeMovie} />
        )}
      </AnimatePresence>
    </>
  );
}

