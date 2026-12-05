"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useTransform, type MotionValue } from "motion/react";

import { BrandMark } from "@/components/landing/brand-marks";
import { useReduced } from "@/components/landing/use-reduced";
import { connectedPanel } from "@/lib/v4-content";

/**
 * "Connected" status for the install section. When it scrolls into view the
 * sources index one after another, then a first cited answer prints. All
 * numbers are sample data. Reduced motion shows the finished state at once.
 */

const ROW_MS = 1100;
const ROW_STAGGER = 0.75;

function Row({
  source,
  value,
  done,
}: {
  source: (typeof connectedPanel.sources)[number];
  value: MotionValue<number>;
  done: boolean;
}) {
  const text = useTransform(value, (v) => Math.round(v).toLocaleString("en-US"));
  const width = useTransform(value, (v) => `${Math.min(100, (v / source.count) * 100)}%`);
  return (
    <li className="grid grid-cols-[1.25rem_4.5rem_minmax(0,1fr)_1.25rem] items-center gap-x-3 py-2 text-[13px]">
      <BrandMark id={source.brandId} onDark className="size-4" />
      <span className="text-[#e6e9ef]">{source.label}</span>
      <span className="min-w-0">
        <span className="block text-[#c3c9d6]">
          <motion.span className="tabular-nums text-[#e6e9ef]">{text}</motion.span> {source.unit}
        </span>
        <span className="mt-1.5 block h-px bg-white/15" aria-hidden="true">
          <motion.span className="block h-px bg-amber" style={{ width }} />
        </span>
      </span>
      <span className="flex justify-end text-amber" aria-label={done ? `${source.label} indexed` : `${source.label} indexing`}>
        {done ? (
          <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 8.5l3.2 3L13 4.5" />
          </svg>
        ) : (
          <span className="size-1.5 animate-pulse rounded-full bg-[#aab2c2]" aria-hidden="true" />
        )}
      </span>
    </li>
  );
}

export function ConnectedPanel() {
  const { sources } = connectedPanel;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReduced();
  const v0 = useMotionValue(0);
  const v1 = useMotionValue(0);
  const v2 = useMotionValue(0);
  const v3 = useMotionValue(0);
  const values = [v0, v1, v2, v3];
  const [animDone, setDoneCount] = useState(0);
  const [animAsked, setAsked] = useState(false);
  const [animAnswered, setAnswered] = useState(false);
  const doneCount = reduce ? sources.length : animDone;
  const asked = reduce || animAsked;
  const answered = reduce || animAnswered;

  useEffect(() => {
    if (reduce) {
      // Final numbers only; the done/asked/answered flags are derived below.
      values.forEach((v, i) => v.set(sources[i].count));
      return;
    }
    if (!inView) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const controls = values.map((v, i) =>
      animate(v, sources[i].count, {
        duration: ROW_MS / 1000,
        delay: 0.3 + i * ROW_STAGGER,
        ease: [0.25, 0.7, 0.3, 1],
        onComplete: () => setDoneCount((n) => Math.max(n, i + 1)),
      }),
    );
    const end = 300 + (sources.length - 1) * ROW_STAGGER * 1000 + ROW_MS;
    timers.push(setTimeout(() => setAsked(true), end + 350));
    timers.push(setTimeout(() => setAnswered(true), end + 1250));
    return () => {
      controls.forEach((c) => c.stop());
      timers.forEach(clearTimeout);
    };
    // The motion values are stable; only the trigger and preference matter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce]);

  const allDone = doneCount >= sources.length;

  return (
    <div
      ref={ref}
      className="andro-light andro-ink mt-8 overflow-hidden rounded-lg bg-night text-[#e6e9ef] shadow-[0_0_0_1px_rgba(17,20,26,0.9),0_18px_36px_-18px_rgba(17,20,26,0.55)]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5 text-[13px]">
        <span className="flex items-center gap-2 text-[#e6e9ef]">
          <span
            aria-hidden="true"
            className={allDone ? "size-2 rounded-full bg-amber" : "size-2 animate-pulse rounded-full bg-[#aab2c2]"}
          />
          {connectedPanel.title}
          <span className="text-[#aab2c2]">{allDone ? "Connected" : "Indexing"}</span>
        </span>
        <span className="text-[12px] text-[#aab2c2]">{connectedPanel.sampleNote}</span>
      </div>

      <ul className="divide-y divide-white/[0.07] px-4 py-1" aria-label="Indexed sources">
        {sources.map((source, i) => (
          <Row key={source.label} source={source} value={values[i]} done={doneCount > i} />
        ))}
      </ul>

      <div className="min-h-[7.25rem] border-t border-white/10 px-4 py-3 font-code text-[12.5px] leading-relaxed">
        {asked ? (
          <p className="break-words text-[#aab2c2]">
            <span className="text-amber">andro_investigate</span> &quot;{connectedPanel.query}&quot;
          </p>
        ) : (
          <p className="text-[#8f98ab]">Waiting for a question</p>
        )}
        {answered ? (
          <p className="andro-pop mt-2 font-body text-[14px] leading-relaxed text-[#e6e9ef]">{connectedPanel.answer}</p>
        ) : null}
      </div>
    </div>
  );
}
