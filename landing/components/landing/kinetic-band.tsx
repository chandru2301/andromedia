"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

import { useReduced } from "@/components/landing/use-reduced";

/**
 * The page's one loud typographic moment: how an agent finds a reason today
 * (grep, then guess) against what Andro adds (ask why). The row slides as the
 * page scrolls and the word in the middle of the run turns to full ink.
 */
const WORDS = ["Grep it.", "Guess it.", "Ask why."];

function Word({ word, index, progress, reduce }: { word: string; index: number; progress: MotionValue<number>; reduce: boolean }) {
  const centre = 0.2 + index * 0.3;
  const color = useTransform(progress, [centre - 0.2, centre - 0.06, centre + 0.06, centre + 0.2], ["rgba(17,17,17,0)", "#111111", "#111111", "rgba(17,17,17,0)"]);
  const last = index === WORDS.length - 1;
  const finalColor = useTransform(progress, [centre - 0.2, centre - 0.06], ["rgba(17,17,17,0)", "#111111"]);
  return (
    <motion.span style={reduce ? { color: last ? "#111111" : "rgba(17,17,17,0)" } : { color: last ? finalColor : color }} className="shrink-0 [-webkit-text-stroke:2px_#111] md:[-webkit-text-stroke:3px_#111]">
      {word}
    </motion.span>
  );
}

export function KineticBand() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["6%", "-44%"]);

  return (
    <section ref={ref} aria-label="Grep it. Guess it. Or ask why." className="overflow-hidden bg-mist pb-24 pt-8 md:pb-32">
      {/* Wide screens: one sliding row. */}
      <motion.p
        aria-hidden="true"
        style={reduce ? undefined : { x }}
        className="andro-display hidden gap-[0.3em] whitespace-nowrap text-[clamp(5rem,17vw,16rem)] md:flex"
      >
        {WORDS.map((word, i) => (
          <Word key={word} word={word} index={i} progress={scrollYProgress} reduce={reduce} />
        ))}
      </motion.p>
      {/* Phones: the three words stacked, each filling as it passes. */}
      <p aria-hidden="true" className="andro-display flex flex-col px-5 text-[clamp(4rem,20vw,7rem)] md:hidden">
        {WORDS.map((word, i) => (
          <Word key={word} word={word} index={i} progress={scrollYProgress} reduce={reduce} />
        ))}
      </p>
    </section>
  );
}
