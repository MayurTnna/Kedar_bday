"use client";

import {
  AUDIO_CONFIG,
  type AudioChapterKey,
  type AudioTrackConfig,
} from "@/config/experience";
import { withBasePath } from "@/lib/assetPath";

interface DeckState {
  el: HTMLAudioElement;
  cfg: AudioTrackConfig;
  fadeWeight: number;
  seekApplied: boolean;
}

/**
 * Dual-deck crossfading audio engine playing 25-second climax highlight clips.
 * - Calls el.play() synchronously inside user interaction for Safari/Chrome reliability.
 * - Seeks to each track's peak highlight (clipStartSec) once metadata is ready
 *   and loops smoothly over clipDurationSec (25s) with soft edge fades.
 */
class CinematicAudioEngine {
  private activeChapter: AudioChapterKey = "opening";
  private isMuted = false;
  private isUnlocked = false;
  private volume: number = AUDIO_CONFIG.defaultVolume;

  private decks: Map<AudioChapterKey, DeckState> = new Map();
  private listeners: Set<() => void> = new Set();
  private rafId: number | null = null;
  private lastTickMs = 0;

  public subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private emit() {
    this.listeners.forEach((fn) => fn());
  }

  public getState() {
    const deck = this.decks.get(this.activeChapter);
    const cfg = this.getTrackConfig(this.activeChapter);
    const currentSec = deck ? deck.el.currentTime : cfg.clipStartSec;
    const clipElapsed = Math.max(
      0,
      Math.min(cfg.clipDurationSec, currentSec - cfg.clipStartSec)
    );
    return {
      isUnlocked: this.isUnlocked,
      isMuted: this.isMuted,
      volume: this.volume,
      activeChapter: this.activeChapter,
      track: cfg,
      clipElapsed,
      clipDuration: cfg.clipDurationSec,
    };
  }

  public getTrackConfig(key: AudioChapterKey): AudioTrackConfig {
    return (
      AUDIO_CONFIG.tracks.find((t) => t.key === key) || AUDIO_CONFIG.tracks[0]
    );
  }

  private seekToHighlight(deck: DeckState) {
    const targetTime = deck.cfg.clipStartSec;
    if (deck.el.readyState >= 1) {
      const safeTarget =
        deck.el.duration && targetTime < deck.el.duration - 5
          ? targetTime
          : 0;
      try {
        deck.el.currentTime = safeTarget;
        deck.seekApplied = true;
      } catch {
        // Retry once metadata settles
      }
    }
  }

  public preload(chapter: AudioChapterKey) {
    if (typeof window === "undefined") return;
    const deck = this.ensureDeck(chapter);
    if (deck && deck.el.readyState >= 1 && !deck.seekApplied) {
      this.seekToHighlight(deck);
    }
  }

  private ensureDeck(key: AudioChapterKey): DeckState | null {
    if (typeof window === "undefined") return null;

    let deck = this.decks.get(key);
    if (!deck) {
      const cfg = this.getTrackConfig(key);
      const el = new Audio(withBasePath(cfg.src));
      el.loop = false;
      el.preload = "auto";
      el.volume = 0;

      const nextDeck: DeckState = {
        el,
        cfg,
        fadeWeight: 0,
        seekApplied: false,
      };

      el.addEventListener("loadedmetadata", () => {
        if (!nextDeck.seekApplied) {
          this.seekToHighlight(nextDeck);
        }
      });

      el.addEventListener("ended", () => {
        this.seekToHighlight(nextDeck);
        if (this.isUnlocked && !this.isMuted && this.activeChapter === key) {
          void el.play().catch(() => {});
        }
      });

      this.decks.set(key, nextDeck);
      deck = nextDeck;
    }
    return deck;
  }

  private ensureMixLoop() {
    if (typeof window === "undefined" || this.rafId !== null) return;
    this.lastTickMs = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.1, Math.max(0.001, (now - this.lastTickMs) / 1000));
      this.lastTickMs = now;

      const fadeRate = dt / Math.max(0.4, AUDIO_CONFIG.crossfadeSeconds);
      const masterVol = this.isMuted || !this.isUnlocked ? 0 : this.volume;
      let anyActive = false;

      for (const [key, deck] of this.decks.entries()) {
        const isCurrent = this.isUnlocked && key === this.activeChapter;
        const targetWeight = isCurrent ? 1 : 0;

        if (Math.abs(deck.fadeWeight - targetWeight) > 0.004) {
          if (deck.fadeWeight < targetWeight) {
            deck.fadeWeight = Math.min(targetWeight, deck.fadeWeight + fadeRate);
          } else {
            deck.fadeWeight = Math.max(targetWeight, deck.fadeWeight - fadeRate);
          }
        } else {
          deck.fadeWeight = targetWeight;
        }

        // Enforce 25-second climax window loop with smooth 1.4s edge fades
        let clipEdgeGain = 1;
        if (isCurrent && !deck.el.paused && deck.el.readyState >= 1) {
          anyActive = true;
          const start =
            deck.el.duration && deck.cfg.clipStartSec < deck.el.duration - 5
              ? deck.cfg.clipStartSec
              : 0;
          const end = Math.min(
            deck.el.duration || start + deck.cfg.clipDurationSec,
            start + deck.cfg.clipDurationSec
          );
          const pos = deck.el.currentTime;

          if (!deck.seekApplied || pos < start - 0.5) {
            this.seekToHighlight(deck);
          } else if (pos >= end) {
            try {
              deck.el.currentTime = start;
            } catch {
              // Ignore transient seek error
            }
          } else {
            const elapsed = pos - start;
            const remaining = end - pos;
            const fadeInSec = deck.cfg.key === "opening" ? 0.12 : 1.2;
            if (elapsed < fadeInSec) {
              clipEdgeGain = Math.max(0.2, elapsed / fadeInSec);
            } else if (remaining < 1.4) {
              clipEdgeGain = Math.max(0.05, remaining / 1.4);
            }
          }
        } else if (deck.fadeWeight > 0) {
          anyActive = true;
        }

        const smoothWeight = Math.sin((deck.fadeWeight * Math.PI) / 2);
        // Marvel opening MP3 is mastered quieter (~0.02 RMS), boost to full clarity
        const trackGain = deck.cfg.key === "opening" ? 1.0 : masterVol;
        const effectiveVol = Math.max(
          0,
          Math.min(1, smoothWeight * clipEdgeGain * (this.isMuted || !this.isUnlocked ? 0 : trackGain))
        );
        deck.el.volume = effectiveVol;

        if (deck.fadeWeight === 0 && !isCurrent && !deck.el.paused) {
          deck.el.pause();
        }
      }

      if (anyActive || (this.isUnlocked && !this.isMuted)) {
        this.rafId = requestAnimationFrame(step);
      } else {
        this.rafId = null;
      }
    };

    this.rafId = requestAnimationFrame(step);
  }

  private syncVolumesImmediate() {
    const masterVol = this.isMuted || !this.isUnlocked ? 0 : this.volume;
    for (const deck of this.decks.values()) {
      deck.el.volume = Math.max(0, Math.min(1, deck.fadeWeight * masterVol));
    }
  }

  public unlockAndPlay(chapter: AudioChapterKey = this.activeChapter) {
    if (typeof window === "undefined") return;

    this.isUnlocked = true;
    this.isMuted = false;
    this.activeChapter = chapter;

    const deck = this.ensureDeck(chapter);
    if (deck) {
      deck.fadeWeight = 1;
      deck.el.volume = chapter === "opening" ? 1.0 : this.volume;
      this.seekToHighlight(deck);
      // Invoke play synchronously inside click gesture stack
      const playPromise = deck.el.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          this.isUnlocked = false;
          this.emit();
        });
      }
    }

    this.ensureMixLoop();
    this.emit();
  }

  public transitionTo(chapter: AudioChapterKey) {
    if (this.activeChapter === chapter && this.isUnlocked) {
      const existing = this.decks.get(chapter);
      if (existing && !existing.el.paused) return;
    }

    this.activeChapter = chapter;
    this.emit();

    if (!this.isUnlocked || typeof window === "undefined") return;

    const target = this.ensureDeck(chapter);
    if (!target) return;

    this.seekToHighlight(target);
    if (target.el.paused) {
      const playPromise = target.el.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    }

    this.ensureMixLoop();
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (!muted && this.isUnlocked) {
      const current = this.ensureDeck(this.activeChapter);
      if (current && current.el.paused) {
        this.seekToHighlight(current);
        void current.el.play().catch(() => {});
      }
      this.ensureMixLoop();
    }
    this.syncVolumesImmediate();
    this.emit();
  }

  public toggleMute() {
    if (!this.isUnlocked) {
      this.unlockAndPlay(this.activeChapter);
      return;
    }
    this.setMuted(!this.isMuted);
  }

  public setVolume(next: number) {
    const clamped = Math.max(0, Math.min(1, next));
    this.volume = clamped;
    if (clamped > 0 && this.isMuted) {
      this.isMuted = false;
    }
    if (!this.isUnlocked && clamped > 0) {
      this.unlockAndPlay(this.activeChapter);
      return;
    }
    this.syncVolumesImmediate();
    this.emit();
  }

  public playSwell(_freq?: number) {
    // Main score handles acoustic swells cleanly via 25s highlight fades
  }
}

export const audioEngine = new CinematicAudioEngine();
