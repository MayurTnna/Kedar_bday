"use client";

import { useState } from "react";
import { Volume2, VolumeX, Disc3, ListMusic, X } from "lucide-react";
import { AUDIO_CONFIG, CHAPTERS } from "@/config/experience";
import { useAudioState } from "@/hooks/useAudioState";

export function AudioController() {
  const {
    isUnlocked,
    isMuted,
    volume,
    activeChapter,
    track,
    toggleMute,
    setVolume,
    unlockAndPlay,
  } = useAudioState();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
      {drawerOpen && (
        <div className="w-80 max-w-[calc(100vw-2.5rem)] rounded-2xl border border-amber-300/25 bg-[#050811]/95 p-4 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-amber-300/90">
                Chapter Soundtrack
              </p>
              <p className="text-xs text-slate-300">
                {track.label} · {track.inspiration}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close soundtrack controls"
              className="rounded-full p-1 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Master volume slider (accessible on both mobile and desktop) */}
          <div className="mb-3 flex items-center gap-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
              Volume
            </span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              aria-label="Master audio volume"
              className="h-1 flex-1 cursor-pointer accent-amber-400"
            />
            <span className="w-8 text-right font-mono text-[10px] text-slate-300">
              {Math.round((isMuted ? 0 : volume) * 100)}%
            </span>
          </div>

          {/* Direct chapter score selector */}
          <div className="max-h-56 space-y-1 overflow-y-auto pr-1">
            {AUDIO_CONFIG.tracks.map((item) => {
              const isCurrent = item.key === activeChapter;
              const chIdx =
                CHAPTERS.find((c) => c.audioTrackKey === item.key)
                  ?.indexLabel ??
                (item.key === "captain"
                  ? "04B"
                  : item.key === "finale-perfect"
                    ? "08B"
                    : "··");
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => void unlockAndPlay(item.key)}
                  className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left transition ${
                    isCurrent
                      ? "border-amber-300/45 bg-amber-400/12 text-amber-100"
                      : "border-transparent bg-white/[0.02] text-slate-300 hover:border-white/10 hover:bg-white/[0.05]"
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <p className="truncate text-xs font-medium">
                      {chIdx} · {item.label}
                    </p>
                    <p className="truncate text-[10px] text-slate-400">
                      {item.inspiration}
                    </p>
                  </div>
                  {isCurrent && isUnlocked && !isMuted && (
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300 shadow-[0_0_8px_#fbbf24]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setDrawerOpen((v) => !v)}
          aria-label="Toggle soundtrack list and volume"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-300/25 bg-[#060913]/88 text-slate-200 backdrop-blur-md transition hover:border-amber-300/65 hover:text-amber-200 shadow-[0_8px_32px_rgba(0,0,0,0.65)]"
        >
          <ListMusic className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={
            !isUnlocked
              ? "Enable cinematic audio"
              : isMuted
                ? "Unmute cinematic audio"
                : "Mute cinematic audio"
          }
          className="group relative flex h-11 items-center gap-2.5 rounded-full border border-amber-300/30 bg-[#060913]/88 px-4 text-xs tracking-[0.16em] uppercase text-slate-100 backdrop-blur-md transition-all duration-300 hover:border-amber-300/70 hover:bg-[#0c1224]/95 shadow-[0_8px_32px_rgba(0,0,0,0.65)]"
        >
          <span className="relative flex h-4 w-4 items-center justify-center">
            {!isUnlocked || isMuted ? (
              <VolumeX className="h-4 w-4 text-slate-400 transition-colors group-hover:text-amber-200" />
            ) : (
              <>
                <Volume2 className="h-4 w-4 text-amber-300" />
                <Disc3 className="absolute -right-1 -top-1 h-2.5 w-2.5 animate-spin text-amber-200/80" />
              </>
            )}
          </span>
          <span className="text-[11px] font-medium text-slate-200">
            {!isUnlocked
              ? "Play Score"
              : isMuted
                ? "Muted"
                : track.label}
          </span>
        </button>
      </div>
    </div>
  );
}
