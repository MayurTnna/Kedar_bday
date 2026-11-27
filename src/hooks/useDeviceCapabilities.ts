"use client";

import { useEffect, useState } from "react";
import {
  getDeviceCapabilities,
  type DeviceCapabilities,
} from "@/lib/webglSupport";

export function useDeviceCapabilities(): DeviceCapabilities {
  const [caps, setCaps] = useState<DeviceCapabilities>({
    webglSupported: true,
    isMobile: false,
    prefersReducedMotion: false,
    dpr: [1, 1.5],
    particleScale: 1,
  });

  useEffect(() => {
    const update = () => setCaps(getDeviceCapabilities());
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  return caps;
}

