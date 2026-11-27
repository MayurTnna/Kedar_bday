"use client";

import { useEffect, useState } from "react";
import { audioEngine } from "@/lib/audioEngine";
import type { AudioChapterKey } from "@/config/experience";

export function useAudioState() {
  const [state, setState] = useState(() => audioEngine.getState());

  useEffect(() => {
    setState(audioEngine.getState());
    return audioEngine.subscribe(() => {
      setState(audioEngine.getState());
    });
  }, []);

  return {
    ...state,
    unlockAndPlay: (chapter?: AudioChapterKey) =>
      audioEngine.unlockAndPlay(chapter),
    transitionTo: (chapter: AudioChapterKey) =>
      audioEngine.transitionTo(chapter),
    toggleMute: () => audioEngine.toggleMute(),
    setMuted: (muted: boolean) => audioEngine.setMuted(muted),
    setVolume: (vol: number) => audioEngine.setVolume(vol),
    playSwell: (freq?: number) => audioEngine.playSwell(freq),
  };
}

