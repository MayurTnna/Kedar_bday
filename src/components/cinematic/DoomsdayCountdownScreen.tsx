"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";
import { COUNTDOWN_SETTINGS, COUNTDOWN_TARGET_ISO } from "@/config/countdown";
import { withBasePath } from "@/lib/assetPath";

interface DoomsdayCountdownScreenProps {
  onComplete: () => void;
}

interface TimeRemaining {
  months: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  totalMs: number;
}

function computeRemaining(targetMs: number): TimeRemaining {
  const nowMs = Date.now();
  const diff = Math.max(0, targetMs - nowMs);
  if (diff <= 0) {
    return {
      months: "00",
      days: "00",
      hours: "00",
      minutes: "00",
      seconds: "00",
      totalMs: 0,
    };
  }

  const now = new Date(nowMs);
  const target = new Date(targetMs);

  let months =
    (target.getFullYear() - now.getFullYear()) * 12 +
    (target.getMonth() - now.getMonth());

  const anchor = new Date(now.getTime());
  anchor.setMonth(anchor.getMonth() + months);
  if (anchor.getTime() > targetMs) {
    months = Math.max(0, months - 1);
    anchor.setTime(now.getTime());
    anchor.setMonth(anchor.getMonth() + months);
  }

  const remMs = Math.max(0, targetMs - anchor.getTime());
  const totalSec = Math.floor(remMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  return {
    months: String(months).padStart(2, "0"),
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
    totalMs: diff,
  };
}

export function DoomsdayCountdownScreen({
  onComplete,
}: DoomsdayCountdownScreenProps) {
  const targetMs = new Date(COUNTDOWN_TARGET_ISO).getTime();
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    computeRemaining(targetMs)
  );
  const [fadingOut, setFadingOut] = useState(false);
  const [showSoundHint, setShowSoundHint] = useState(true);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const completedRef = useRef(false);

  const unlockAndPlay = () => {
    const audio = audioRef.current;
    if (!audio || completedRef.current) return;
    audio.volume = 1.0;
    const p = audio.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        setShowSoundHint(false);
      }).catch(() => {
        setShowSoundHint(true);
      });
    }
  };

  useEffect(() => {
    const audio = new Audio(withBasePath(COUNTDOWN_SETTINGS.tickAudioSrc));
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 1.0;
    audioRef.current = audio;

    // Attempt immediate autoplay; if blocked by browser policy, hint remains until clicked
    unlockAndPlay();

    const onGesture = () => unlockAndPlay();
    window.addEventListener("pointerdown", onGesture, { passive: true });
    window.addEventListener("keydown", onGesture, { passive: true });
    window.addEventListener("touchstart", onGesture, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", onGesture);
      window.removeEventListener("keydown", onGesture);
      window.removeEventListener("touchstart", onGesture);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Precision countdown interval + automatic unlock when reaching 00:00:00:00:00
  useEffect(() => {
    const timer = window.setInterval(() => {
      const next = computeRemaining(targetMs);
      setRemaining(next);

      if (next.totalMs <= 0 && !completedRef.current) {
        completedRef.current = true;
        window.clearInterval(timer);
        setFadingOut(true);

        const audio = audioRef.current;
        if (audio && !audio.paused) {
          const fade = window.setInterval(() => {
            if (audio.volume > 0.08) {
              audio.volume = Math.max(0, audio.volume - 0.08);
            } else {
              audio.pause();
              window.clearInterval(fade);
            }
          }, 60);
        }

        window.setTimeout(() => {
          onComplete();
        }, 1050);
      }
    }, 200);

    return () => window.clearInterval(timer);
  }, [onComplete, targetMs]);

  const segments = [
    { label: "MONTHS", value: remaining.months },
    { label: "DAYS", value: remaining.days },
    { label: "HOURS", value: remaining.hours },
    { label: "MINUTES", value: remaining.minutes },
    { label: "SECONDS", value: remaining.seconds },
  ];

  return (
    <motion.div
      onClick={unlockAndPlay}
      initial={{ opacity: 1 }}
      animate={{ opacity: fadingOut ? 0 : 1 }}
      transition={{ duration: 0.95, ease: "easeInOut" }}
      className="fixed inset-0 z-[90] flex cursor-pointer flex-col items-center justify-end overflow-hidden bg-[#020503] pb-12 px-4 select-none sm:pb-16 md:pb-20"
    >
      {/* Fullscreen Doomsday Backdrop Image */}
      <img
        src={withBasePath(COUNTDOWN_SETTINGS.backgroundImage)}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[60%_0%] md:object-[50%_6%]"
      />

      {/* Subtle bottom vignette matching reference contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/20"
      />

      {/* Clean click-anywhere prompt; vanishes the moment ticking sound starts */}
      {showSoundHint && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            unlockAndPlay();
          }}
          className="fixed bottom-5 right-5 z-20 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-black/75 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-200 backdrop-blur-md transition hover:border-emerald-300/75 hover:bg-black/90"
        >
          <Volume2 className="h-3.5 w-3.5 text-emerald-300" />
          <span>Click anywhere to play sound</span>
        </button>
      )}

      {/* Exact Reference Typography Lockup: KEDAR'S DAY IS COMING + 00 : 00 : 00 : 00 : 00 */}
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
        <h1 className="font-doomsday text-base font-bold uppercase tracking-[0.26em] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.9)] sm:text-xl md:text-2xl">
          {COUNTDOWN_SETTINGS.headline}
        </h1>

        <div className="mt-4 flex items-start justify-center gap-1.5 sm:mt-5 sm:gap-3 md:gap-4">
          {segments.map((seg, idx) => (
            <div
              key={seg.label}
              className="flex items-start gap-1.5 sm:gap-3 md:gap-4"
            >
              <div className="flex flex-col items-center">
                <span className="font-doomsday text-3xl font-bold leading-none tracking-[0.14em] tabular-nums text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] sm:text-5xl md:text-6xl">
                  {seg.value}
                </span>
                <span className="font-doomsday mt-2.5 text-[7px] font-semibold uppercase tracking-[0.26em] text-white/85 sm:text-[9px] md:text-[10px]">
                  {seg.label}
                </span>
              </div>

              {idx < segments.length - 1 && (
                <span
                  aria-hidden="true"
                  className="font-doomsday text-2xl font-bold leading-none text-white/95 sm:text-4xl md:text-5xl"
                >
                  :
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
