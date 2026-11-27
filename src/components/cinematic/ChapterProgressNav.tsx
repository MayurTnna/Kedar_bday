"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { CHAPTERS, type ChapterId } from "@/config/experience";

interface ChapterProgressNavProps {
  activeChapter: ChapterId;
  scrollProgress: number;
  onSelectChapter: (id: ChapterId) => void;
}

export function ChapterProgressNav({
  activeChapter,
  scrollProgress,
  onSelectChapter,
}: ChapterProgressNavProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const currentChapter =
    CHAPTERS.find((c) => c.id === activeChapter) ?? CHAPTERS[0];

  return (
    <>
      {/* Top minimal cinema header */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-4 md:px-10 md:py-6">
        <div className="pointer-events-auto flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(212,175,55,0.8)]" />
          <span className="font-display-cinema text-[11px] tracking-[0.28em] text-slate-200/90 uppercase">
            Project Kedar
          </span>
          <span className="hidden sm:inline text-[11px] tracking-[0.2em] text-slate-400">
            / {currentChapter.indexLabel} · {currentChapter.shortTitle}
          </span>
        </div>

        {/* Mobile / Compact chapter index button */}
        <button
          type="button"
          onClick={() => setDrawerOpen((v) => !v)}
          aria-label="Toggle chapter index"
          className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/15 bg-[#060913]/75 px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] text-slate-200 backdrop-blur-md transition hover:border-amber-300/50"
        >
          {drawerOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          <span>Chapters</span>
        </button>
      </header>

      {/* Top hairline progress bar */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-[2px] bg-white/5"
      >
        <div
          className="h-full bg-gradient-to-r from-blue-400 via-amber-300 to-amber-500 transition-[width] duration-150"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Desktop vertical chapter rail */}
      <nav
        aria-label="Chapter progress"
        className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3.5 lg:flex"
      >
        {CHAPTERS.map((chapter) => {
          const isActive = chapter.id === activeChapter;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onSelectChapter(chapter.id)}
              className="group flex items-center gap-3 text-right focus:outline-none"
            >
              <span
                className={`text-[10px] uppercase tracking-[0.22em] transition-all duration-300 ${
                  isActive
                    ? "translate-x-0 opacity-100 text-amber-300"
                    : "translate-x-2 opacity-0 text-slate-300 group-hover:translate-x-0 group-hover:opacity-90"
                }`}
              >
                {chapter.indexLabel} · {chapter.shortTitle}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "h-2.5 w-6 bg-amber-300 shadow-[0_0_12px_rgba(212,175,55,0.8)]"
                    : "h-1.5 w-1.5 bg-slate-500/60 group-hover:w-3 group-hover:bg-slate-200"
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Chapter drawer overlay (mobile & desktop quick-jump) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#020409]/90 p-6 backdrop-blur-xl">
          <div className="w-full max-w-lg rounded-2xl border border-amber-300/20 bg-[#070b16]/95 p-6 md:p-8 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-amber-300/80">
                  Sequence Index
                </p>
                <h2 className="font-display-cinema mt-1 text-lg tracking-[0.16em] text-white">
                  CHAPTERS 00 — 08
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close chapter index"
                className="rounded-full border border-white/15 p-2 text-slate-300 hover:border-amber-300/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-2">
              {CHAPTERS.map((ch) => {
                const isActive = ch.id === activeChapter;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      onSelectChapter(ch.id);
                      setDrawerOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                      isActive
                        ? "border-amber-300/50 bg-amber-400/10 text-amber-100"
                        : "border-white/5 bg-white/[0.02] text-slate-300 hover:border-white/20 hover:bg-white/[0.05]"
                    }`}
                  >
                    <div>
                      <span className="mr-3 text-[11px] font-mono text-amber-300/80">
                        {ch.indexLabel}
                      </span>
                      <span className="text-sm font-medium tracking-wide">
                        {ch.fullTitle}
                      </span>
                    </div>
                    <span className="hidden sm:inline text-[10px] uppercase tracking-[0.18em] text-slate-400">
                      {ch.movies[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

