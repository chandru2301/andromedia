"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValueEvent,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

import { BrandMark } from "@/components/landing/brand-marks";
import { useReduced } from "@/components/landing/use-reduced";
import { decisionGraph } from "@/lib/v4-content";

/**
 * The signature graph: one code line, four places it was decided. Edges are
 * measured from the real node boxes (so the same graph works as a horizontal
 * fan on desktop and a vertical spine on mobile) and drawn by scroll progress.
 * A node appears as its edge arrives; once an edge is drawn a small amber
 * pulse travels along it a single time. Reduced motion shows the finished
 * graph with no pulse.
 */

type Geometry = { w: number; h: number; paths: string[] };

const EDGE_SPAN = 0.22;
const edgeStart = (i: number) => 0.04 + i * 0.19;

function Edge({
  d,
  index,
  progress,
  reduce,
}: {
  d: string;
  index: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const pathRef = useRef<SVGPathElement>(null);
  const pulseRef = useRef<SVGGElement>(null);
  const done = useRef(false);
  const draw = useTransform(progress, [edgeStart(index), edgeStart(index) + EDGE_SPAN], [0, 1]);

  // One pulse per edge, the first time it is fully drawn.
  useMotionValueEvent(draw, "change", (v) => {
    if (reduce || done.current || v < 0.995) return;
    const path = pathRef.current;
    const pulse = pulseRef.current;
    if (!path || !pulse) return;
    done.current = true;
    const len = path.getTotalLength();
    animate(0, 1, {
      duration: 1.5,
      ease: "easeInOut",
      delay: 0.15,
      onUpdate: (p) => {
        const pt = path.getPointAtLength(p * len);
        pulse.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
        pulse.setAttribute("opacity", String(Math.min(1, p / 0.12, (1 - p) / 0.18)));
      },
      onComplete: () => pulse.setAttribute("opacity", "0"),
    });
  });

  return (
    <g>
      {/* Faint track so the shape of the graph is hinted before it is drawn. */}
      <path d={d} fill="none" stroke="#111" strokeOpacity="0.18" strokeWidth="2.5" strokeDasharray="2 9" strokeLinecap="round" />
      <motion.path
        ref={pathRef}
        d={d}
        fill="none"
        stroke="#111"
        strokeWidth="3"
        strokeLinecap="round"
        style={{ pathLength: reduce ? 1 : draw }}
      />
      <g ref={pulseRef} opacity="0">
        <circle r="11" fill="#58c760" fillOpacity="0.35" />
        <circle r="6" fill="#58c760" stroke="#111" strokeWidth="2.5" />
      </g>
    </g>
  );
}

function GraphNode({
  index,
  progress,
  reduce,
  nodeRef,
  children,
}: {
  index: number;
  progress: MotionValue<number>;
  reduce: boolean;
  nodeRef: (el: HTMLLIElement | null) => void;
  children: React.ReactNode;
}) {
  const a = edgeStart(index) + EDGE_SPAN * 0.55;
  const opacity = useTransform(progress, [a, a + 0.07], [0, 1]);
  const y = useTransform(progress, [a, a + 0.07], [10, 0]);
  return (
    <motion.li
      ref={nodeRef}
      style={reduce ? undefined : { opacity, y }}
      className="andro-sticker-sm bg-white p-5"
    >
      {children}
    </motion.li>
  );
}

export function DecisionGraph() {
  const { code, nodes } = decisionGraph;
  const reduce = useReduced();
  const wrapRef = useRef<HTMLDivElement>(null);
  const sourceRef = useRef<HTMLDivElement>(null);
  const nodeEls = useRef<(HTMLLIElement | null)[]>([]);
  const [geo, setGeo] = useState<Geometry | null>(null);

  const { scrollYProgress: rawProgress } = useScroll({ target: wrapRef, offset: ["start 0.9", "end 0.85"] });
  // Latch: keep the furthest progress reached so the graph never un-draws.
  const scrollYProgress = useMotionValue(0);
  useMotionValueEvent(rawProgress, "change", (v) => {
    if (v > scrollYProgress.get()) scrollYProgress.set(Math.min(1, v));
  });
  useEffect(() => {
    const v = rawProgress.get();
    if (v > scrollYProgress.get()) scrollYProgress.set(Math.min(1, v));
  }, [rawProgress, scrollYProgress]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const measure = () => {
      const src = sourceRef.current;
      if (!src) return;
      // offset* ignores transforms, so the entrance offset on nodes never skews the edges.
      const sRight = src.offsetLeft + src.offsetWidth;
      const sMidY = src.offsetTop + src.offsetHeight / 2;
      const sBottom = src.offsetTop + src.offsetHeight;
      const paths: string[] = [];
      for (const el of nodeEls.current) {
        if (!el) continue;
        const tx = el.offsetLeft;
        const ty = el.offsetTop + el.offsetHeight / 2;
        if (tx > sRight + 48) {
          // Wide: fan out from the right edge of the code line.
          const dx = (tx - sRight) * 0.55;
          paths.push(`M${sRight} ${sMidY} C${sRight + dx} ${sMidY} ${tx - dx} ${ty} ${tx} ${ty}`);
        } else {
          // Narrow: a spine drops from the code line, each branch turns into its node.
          const spine = 22;
          const r = 14;
          paths.push(`M${spine} ${sBottom} V${ty - r} Q${spine} ${ty} ${spine + r} ${ty} H${tx}`);
        }
      }
      setGeo({ w: wrap.offsetWidth, h: wrap.offsetHeight, paths });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  return (
    <section aria-labelledby="graph-heading" className="bg-mist pb-16 pt-16 md:pb-20 md:pt-24">
      <div className="andro-container">
        <div>
          <div>
            <h2
              id="graph-heading"
              className="andro-display text-[clamp(2.6rem,6.4vw,6rem)]"
            >
              {decisionGraph.heading}
            </h2>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink sm:text-xl">{decisionGraph.body}</p>
          </div>
        </div>

        <div ref={wrapRef} className="relative mt-14 md:mt-16">
          <div className="relative grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-center md:gap-x-[clamp(5rem,12vw,10rem)]">
            {/* Code node: an editor line with the amber blame mark. */}
            <motion.div
              ref={sourceRef}
              data-ui
              className="min-w-0 overflow-hidden rounded-[1.25rem] border-[2.5px] border-ink bg-night text-[#e6e9ef] shadow-[8px_8px_0_#111]"
            >
              <p className="border-b border-white/10 px-4 py-2 text-[13px] text-[#aab2c2]">export-job.ts</p>
              <div className="py-3 font-code text-[13px] leading-[1.9] sm:text-sm">
                <div className="flex border-l-2 border-amber bg-amber/[0.13]">
                  <span className="w-9 shrink-0 select-none pr-3 text-right text-[#ffd98a]" aria-hidden="true">
                    {code.line}
                  </span>
                  <span className="min-w-0 whitespace-pre">
                    <span className="text-[#9fbaff]">const</span> TIMEOUT = <span className="text-amber">15 * 60</span>;
                  </span>
                </div>
              </div>
              <p className="border-t border-white/10 px-4 py-2 text-[13px] italic text-[#d2d8e4]">{code.blame}</p>
            </motion.div>

            <ul aria-label="Where this line was decided" className="grid min-w-0 gap-3 max-md:pl-12 md:gap-4">
              {nodes.map((node, i) => (
                <GraphNode
                  key={node.id}
                  index={i}
                  progress={scrollYProgress}
                  reduce={reduce}
                  nodeRef={(el) => {
                    nodeEls.current[i] = el;
                  }}
                >
                  <div className="flex items-start gap-3">
                    <BrandMark id={node.brandId} title={node.kind} className="mt-0.5 size-8 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-graphite">{node.kind}</p>
                      <p className="text-lg font-bold leading-snug text-ink">{node.title}</p>
                      <p className="mt-1 text-[15px] leading-snug text-ink">{node.detail}</p>
                    </div>
                  </div>
                </GraphNode>
              ))}
            </ul>
          </div>

          {geo ? (
            <svg
              aria-hidden="true"
              width={geo.w}
              height={geo.h}
              viewBox={`0 0 ${geo.w} ${geo.h}`}
              className="pointer-events-none absolute left-0 top-0 overflow-visible"
            >
              {geo.paths.map((d, i) => (
                <Edge key={i} d={d} index={i} progress={scrollYProgress} reduce={reduce} />
              ))}
            </svg>
          ) : null}
        </div>

        <p className="mt-8 text-sm text-graphite">{decisionGraph.sampleNote}</p>
      </div>
    </section>
  );
}
