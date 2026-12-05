"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

import { beforeAfter } from "@/lib/site-content";

/**
 * One search line. As the section scrolls through, each line is struck out in
 * turn: five dead ends, then the guess. Without motion, lines are struck at once.
 */
function SearchLine({
  step,
  index,
  total,
  progress,
  reduce,
}: {
  step: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const start = 0.18 + (index / total) * 0.4;
  const scaleX = useTransform(progress, [start, start + 0.08], [0, 1]);
  return (
    <li className="relative w-fit max-w-full font-code text-[13px] leading-[2.1] text-[#aab2c2] sm:text-sm">
      <code className="break-all">{step}</code>
      <motion.span
        aria-hidden="true"
        style={reduce ? undefined : { scaleX }}
        className="pointer-events-none absolute inset-x-0 top-1/2 h-px origin-left bg-[#aab2c2]"
      />
    </li>
  );
}

export function BeforeAfter() {
  const { before, after } = beforeAfter;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() === true;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.7"] });
  // Latch the furthest progress so scrolling back up never undoes the end state.
  const progress = useMotionValue(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v > progress.get()) progress.set(v);
  });
  // The guess is always in the DOM, dimmed until the scrub reaches it.
  const guessOpacity = useTransform(progress, [0.55, 0.7], [0.4, 1]);

  return (
    <section ref={ref} aria-labelledby="before-after-heading" className="andro-ink andro-dots andro-light bg-night pb-16 pt-12 md:pb-20 md:pt-16">
      <div className="andro-container">
        <h2
          id="before-after-heading"
          className="max-w-[18ch] text-balance font-display text-[clamp(2rem,4.6vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
        >
          {beforeAfter.heading}
        </h2>

        <div className="mt-14 grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-24">
          <div className="min-w-0">
            <h3 className="text-base font-medium text-foreground">{before.label}</h3>
            <ol className="mt-5 space-y-0">
              {before.steps.map((step, i) => (
                <SearchLine
                  key={step}
                  step={step}
                  index={i}
                  total={before.steps.length}
                  progress={progress}
                  reduce={reduce}
                />
              ))}
            </ol>
            <motion.p
              style={reduce ? undefined : { opacity: guessOpacity }}
              className="mt-6 max-w-md border-l border-white/25 pl-4 text-[17px] leading-relaxed"
            >
              {before.ending}
            </motion.p>
          </div>

          <div className="min-w-0 border-t border-white/15 pt-8 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
            <h3 className="text-base font-medium text-foreground">{after.label}</h3>
            <p className="mt-5 font-code text-sm text-amber">{after.call}</p>
            <p className="mt-3 font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-medium leading-[1.2] tracking-[-0.02em]">
              {after.answer}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {after.chips.map((chip) => (
                <li key={chip} className="rounded-full border border-white/25 px-3 py-1 text-[14px]">
                  {chip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 max-w-4xl">
          <p className="text-[15px] leading-relaxed text-muted-foreground">{beforeAfter.benchmarkNote}</p>
          <dl className="mt-4 grid gap-x-8 sm:grid-cols-3">
            {beforeAfter.metrics.map((metric) => (
              <div key={metric} className="border-t border-white/20 py-3">
                <dt className="text-[15px] font-medium">{metric}</dt>
                <dd className="mt-1 text-[15px] text-muted-foreground">{beforeAfter.benchmarkPlaceholder}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
