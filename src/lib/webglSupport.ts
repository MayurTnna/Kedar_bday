"use client";

export interface DeviceCapabilities {
  webglSupported: boolean;
  isMobile: boolean;
  prefersReducedMotion: boolean;
  dpr: [number, number];
  particleScale: number;
}

export function detectWebGL(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function getDeviceCapabilities(): DeviceCapabilities {
  if (typeof window === "undefined") {
    return {
      webglSupported: true,
      isMobile: false,
      prefersReducedMotion: false,
      dpr: [1, 1.75],
      particleScale: 1,
    };
  }

  const isMobile =
    window.innerWidth < 768 ||
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const webglSupported = detectWebGL();

  return {
    webglSupported,
    isMobile,
    prefersReducedMotion,
    dpr: isMobile ? [1, 1.35] : [1, 1.75],
    particleScale: prefersReducedMotion ? 0.25 : isMobile ? 0.5 : 1,
  };
}

