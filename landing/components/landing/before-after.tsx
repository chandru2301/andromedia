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

import { BrandMark } from "@/components/landing/brand-marks";
import { beforeAfter } from "@/lib/site-content";

/** Each cited source keeps its own brand colour: a tint behind the citation, the full colour on its edge. */
const SOURCE_TONE = {
  slack: { tint: "#fde7ef", edge: "#e01e5a" },
  git: { tint: "#eceef1", edge: "#24292f" },
  jira: { tint: "#e3edff", edge: "#2684ff" },
} as const;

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
    <li className="relative w-fit max-w-full font-code text-[15px] leading-[2.2] text-[#b9cdbd] sm:text-base">
      <code className="break-all">{step}</code>
      <motion.span
        aria-hidden="true"
        style={reduce ? undefined : { scaleX }}
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[3px] origin-left -translate-y-1/2 bg-[#ff5a6e]"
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
    <section ref={ref} aria-labelledby="before-after-heading" className="andro-ink andro-dots andro-light bg-night pb-24 pt-16 md:pb-32 md:pt-24">
      <div className="andro-container">
        <h2
          id="before-after-heading"
          className="andro-display text-[clamp(2.6rem,6.4vw,6rem)]"
        >
          {beforeAfter.heading}
        </h2>

        <div className="mt-16 grid items-center gap-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-20">
          <div className="min-w-0">
            <h3 className="text-xl font-bold text-foreground">{before.label}</h3>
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
              className="mt-8 max-w-md rounded-2xl bg-[#1d3d29] px-5 py-4 text-lg leading-relaxed"
            >
              {before.ending}
            </motion.p>
          </div>

          <div data-ui className="andro-sticker min-w-0 -rotate-1 overflow-hidden bg-white text-ink">
            {/* Who answered, and how sure it is. */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-3 bg-[#f4f2ec] px-5 py-4 sm:px-6 md:px-8">
              <span aria-hidden="true" className="relative size-11 shrink-0 overflow-hidden rounded-full border-2 border-ink bg-[#e9f7ea]">
                {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG crop */}
                <img src="/mascot/andro-astronaut.svg" alt="" className="absolute -left-[38%] -top-[16%] w-[220%] max-w-none" />
              </span>
              <div className="min-w-0">
                <h3 className="whitespace-nowrap text-lg font-bold leading-tight">{after.label}</h3>
                <code className="font-code text-[13px] text-graphite">{after.call}</code>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 max-sm:w-full max-sm:justify-center sm:ml-auto rounded-full border-2 border-ink bg-white px-3 py-1 text-sm font-bold">
                <span aria-hidden="true" className="size-2.5 rounded-full bg-[#58c760] ring-2 ring-[#58c760]/30" />
                {after.verdict}
              </span>
            </div>

            <div className="px-5 pb-7 pt-6 sm:px-6 md:px-8 md:pb-8">
              {/* The answer, each claim carrying its citation inline. */}
              <p className="text-[clamp(1.3rem,2vw,1.65rem)] font-semibold leading-[1.55] tracking-[-0.01em]">
                {after.answerParts.map((part, i) =>
                  "cite" in part ? (
                    <mark
                      key={i}
                      style={{ background: SOURCE_TONE[part.cite].tint, boxShadow: `inset 0 -3px 0 ${SOURCE_TONE[part.cite].edge}` }}
                      className="mx-0.5 inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-1.5 align-baseline text-ink"
                    >
                      <BrandMark id={part.cite} className="size-[0.85em] shrink-0 translate-y-[0.05em]" />
                      {part.label}
                    </mark>
                  ) : (
                    <span key={i}>{part.text}</span>
                  ),
                )}
              </p>

              {/* The receipts. */}
              <ul aria-label="Sources" className="mt-7 space-y-3">
                {after.sources.map((source) => (
                  <li
                    key={source.id}
                    style={{ borderLeftColor: SOURCE_TONE[source.id].edge }}
                    className="flex items-center gap-3 rounded-xl border-2 border-l-[6px] border-ink bg-white px-3 py-3 sm:gap-4 sm:px-4 transition-transform duration-200 hover:translate-x-1"
                  >
                    <span
                      style={{ background: SOURCE_TONE[source.id].tint }}
                      className="grid size-10 shrink-0 place-items-center rounded-lg"
                    >
                      <BrandMark id={source.id} title={source.kind} className="size-6" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[15px] font-bold leading-snug sm:truncate">{source.title}</span>
                      <span className="block text-sm text-graphite">
                        {source.kind} · {source.meta}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 max-w-4xl">
          <p className="text-base leading-relaxed text-muted-foreground">{beforeAfter.benchmarkNote}</p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-3">
            {beforeAfter.metrics.map((metric) => (
              <div key={metric} className="rounded-2xl bg-[#1d3d29] px-5 py-4">
                <dt className="text-lg font-bold">{metric}</dt>
                <dd className="mt-1 text-base text-muted-foreground">{beforeAfter.benchmarkPlaceholder}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
