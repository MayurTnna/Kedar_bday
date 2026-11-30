"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { EXPERIENCE_META, FRANCE_JOURNEY_CONFIG } from "@/config/experience";
import { ChapterShell } from "@/components/ui/ChapterShell";

export function JourneySection() {
  const frameRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1.0, 1.04]);

  return (
    <ChapterShell id="journey" className="flex items-center">
      <div className="space-y-14">
        {/* Opening Transition Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-6"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-blue-300/85">
            {FRANCE_JOURNEY_CONFIG.locationHint}
          </p>
          <h2 className="font-serif-cinema text-3xl font-light leading-snug text-slate-50 sm:text-4xl md:text-5xl">
            {FRANCE_JOURNEY_CONFIG.openingLine}
          </h2>
        </motion.div>

        {/* Kedar's Mountain Photograph — Centerpiece Frame */}
        <motion.div
          ref={frameRef}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto overflow-hidden border border-amber-200/20 bg-[#04070d] shadow-[0_32px_100px_rgba(0,0,0,0.85)]"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/11] lg:aspect-[16/10]">
            <motion.div
              style={{ y: imageY, scale: imageScale }}
              className="relative h-full w-full"
            >
              <Image
                src={EXPERIENCE_META.photo.src}
                alt={EXPERIENCE_META.photo.alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1024px"
                className="object-cover object-[50%_28%]"
              />
            </motion.div>

            {/* Subtle cinematic lighting vignette — preserves Kedar's natural face & appearance */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_55%,_rgba(3,5,10,0.65)_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#03050a]/90 via-[#03050a]/35 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5 sm:p-8">
              <p className="font-serif-cinema text-sm italic text-slate-200/95 sm:text-base">
                {EXPERIENCE_META.photo.caption}
              </p>
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-amber-300/85">
                {FRANCE_JOURNEY_CONFIG.statusNote}
              </span>
            </div>
          </div>
        </motion.div>

        {/* France & Deep Personal Brotherhood Reflections */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl space-y-8 pt-2"
        >
          <p className="font-serif-cinema text-2xl font-light leading-relaxed text-amber-100 sm:text-3xl">
            {FRANCE_JOURNEY_CONFIG.francePossibilityLine}
          </p>

          <p className="font-serif-cinema text-xl leading-relaxed text-slate-300 sm:text-2xl">
            {FRANCE_JOURNEY_CONFIG.wishingLine}
          </p>

          <div className="space-y-5 border border-amber-300/20 bg-[#050912]/75 p-6 backdrop-blur-md sm:p-8">
            <p className="font-serif-cinema text-xl leading-relaxed text-slate-100 sm:text-2xl">
              {FRANCE_JOURNEY_CONFIG.neverImaginedLine}
            </p>
            <p className="font-serif-cinema text-xl italic leading-relaxed text-amber-200 sm:text-2xl">
              {FRANCE_JOURNEY_CONFIG.winAndWishesLine}
            </p>
            <p className="font-serif-cinema text-lg tracking-wide text-blue-200 sm:text-xl">
              {FRANCE_JOURNEY_CONFIG.endlessThanksLine}
            </p>
          </div>

          <p className="font-serif-cinema whitespace-pre-line text-2xl font-normal leading-relaxed text-white sm:text-3xl">
            {FRANCE_JOURNEY_CONFIG.exploreLine}
          </p>

          <div className="border-l-2 border-blue-300/50 pl-6 py-1">
            <p className="font-serif-cinema whitespace-pre-line text-xl italic leading-relaxed text-blue-100 sm:text-2xl">
              {FRANCE_JOURNEY_CONFIG.closingDistanceLine}
            </p>
          </div>
        </motion.div>
      </div>
    </ChapterShell>
  );
}
