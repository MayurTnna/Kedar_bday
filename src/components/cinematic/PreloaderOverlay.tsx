"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EXPERIENCE_META } from "@/config/experience";

export function PreloaderOverlay() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 850);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: "easeInOut" } }}
          className="pointer-events-none fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#020409] px-6 text-center"
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.45em" }}
            animate={{ opacity: 1, letterSpacing: "0.35em" }}
            transition={{ duration: 0.6 }}
            className="font-display-cinema text-xs uppercase text-amber-300/90 md:text-sm"
          >
            {EXPERIENCE_META.projectTitle}
          </motion.p>
          <div className="mt-5 h-[1px] w-40 overflow-hidden bg-white/10">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 0.75, ease: "easeOut" }}
              className="h-full w-full bg-gradient-to-r from-blue-400 via-amber-300 to-amber-500"
            />
          </div>
          <p className="mt-4 text-[11px] uppercase tracking-[0.28em] text-slate-500">
            Calibrating Universe
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

