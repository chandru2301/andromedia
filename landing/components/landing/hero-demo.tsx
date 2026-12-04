"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";
import { GitPullRequest, Hash, RotateCcw, SquareKanban, type LucideIcon } from "lucide-react";

import { homeDemo, type DemoSourceKind } from "@/lib/site-content";
import { cn } from "@/lib/utils";

/**
 * Stages: 0 typing the question → 1 tool call running → 2 tool result →
 * 3 answer streaming in → 4 source chips visible (final).
 * Reduced motion renders stage 4 immediately with no timers.
 */
const FINAL_STAGE = 4;
const TYPE_MS = 38;

const KIND_ICON: Record<DemoSourceKind, LucideIcon> = {
  slack: Hash,
  git: GitPullRequest,
  jira: SquareKanban,
};

export function HeroDemo() {
  // Server and first client render must match, so the reduced-motion
  // preference only applies after hydration (server snapshot is false).
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const reduce = useReducedMotion() === true && hydrated;
  const [run, setRun] = useState(0);
  const [animStage, setAnimStage] = useState(0);
  const [typedLen, setTypedLen] = useState(0);
  const [openChip, setOpenChip] = useState<number | null>(0);

  const stage = reduce ? FINAL_STAGE : animStage;
  const typed = reduce ? homeDemo.question : homeDemo.question.slice(0, typedLen);

  useEffect(() => {
    if (reduce) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));
    const q = homeDemo.question.length;

    for (let i = 1; i <= q; i += 1) at(500 + i * TYPE_MS, () => setTypedLen(i));
    const typedDone = 500 + q * TYPE_MS;
    at(typedDone + 300, () => setAnimStage(1));
    at(typedDone + 1300, () => setAnimStage(2));
    at(typedDone + 1800, () => setAnimStage(3));
    at(typedDone + 2800, () => setAnimStage(FINAL_STAGE));

    return () => timers.forEach(clearTimeout);
  }, [reduce, run]);

  const replay = () => {
    setTypedLen(0);
    setAnimStage(0);
    setOpenChip(0);
    setRun((n) => n + 1);
  };

  const open = openChip !== null ? homeDemo.sources[openChip] : null;

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card font-mono text-[13px] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)]">
      <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
        </span>
        <span className="ml-2 truncate text-xs text-muted-foreground">cursor · agent</span>
        <span className="ml-auto shrink-0 rounded border border-border px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
          sample
        </span>
      </div>

      <div className="min-h-[340px] space-y-4 px-4 py-4 sm:px-5">
        <p className="break-words text-foreground">
          <span className="text-mint">›</span> {typed}
          {stage === 0 && !reduce ? (
            <span className="ml-0.5 inline-block h-4 w-[7px] translate-y-0.5 animate-pulse bg-mint" aria-hidden="true" />
          ) : null}
        </p>

        {stage >= 1 ? (
          <div className="space-y-1 rounded-md border border-border bg-background px-3 py-2.5 text-xs">
            <p className="break-all text-muted-foreground">
              <span className="text-mint">⏵ {homeDemo.tool}</span> {homeDemo.toolArgs}
            </p>
            <p className="text-muted-foreground">
              {stage === 1 ? (
                <span className="animate-pulse">searching slack, git, jira…</span>
              ) : (
                <>✓ {homeDemo.toolResult}</>
              )}
            </p>
          </div>
        ) : null}

        {stage >= 3 ? (
          <p className="font-sans text-sm leading-relaxed text-foreground">{homeDemo.answer}</p>
        ) : null}

        {stage >= 4 ? (
          <div className="space-y-2">
            <ul className="flex flex-wrap gap-2" aria-label="Sources">
              {homeDemo.sources.map((source, index) => {
                const Icon = KIND_ICON[source.kind];
                const active = openChip === index;
                return (
                  <li key={source.label}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setOpenChip(active ? null : index)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint",
                        active
                          ? "border-mint/60 bg-mint/10 text-foreground"
                          : "border-border bg-secondary text-muted-foreground hover:border-mint/40 hover:text-foreground",
                      )}
                    >
                      <Icon className="size-3.5 text-mint" aria-hidden="true" />
                      {source.label}
                    </button>
                  </li>
                );
              })}
            </ul>
            {open ? (
              <div className="rounded-md border border-border bg-background px-3 py-2 text-xs leading-relaxed">
                <p className="text-muted-foreground">{open.meta}</p>
                <p className="mt-1 break-words text-foreground">{open.excerpt}</p>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="flex items-center justify-between border-t border-border px-4 py-2 text-[11px] text-muted-foreground">
        <span>Illustrative sample. Click a source to preview it.</span>
        {!reduce ? (
          <button
            type="button"
            onClick={replay}
            className="inline-flex items-center gap-1 rounded px-1.5 py-1 hover:text-foreground focus-visible:outline-2 focus-visible:outline-mint"
          >
            <RotateCcw className="size-3" aria-hidden="true" /> replay
          </button>
        ) : null}
      </div>
    </div>
  );
}
