"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { FileCode2, Folder, GitPullRequest, Hash, RotateCcw, SquareKanban, type LucideIcon } from "lucide-react";

import { homeDemo, type DemoSourceKind } from "@/lib/site-content";
import { cn } from "@/lib/utils";

/**
 * A realistic editor with an agent panel. The question types out, the agent
 * calls andro_investigate, the answer streams in and the source chips appear.
 * Stages: 0 typing → 1 tool running → 2 tool result → 3 answer → 4 chips (final).
 * Reduced motion renders the final stage immediately with no timers.
 */
const FINAL_STAGE = 4;
const TYPE_MS = 38;

const KIND_ICON: Record<DemoSourceKind, LucideIcon> = {
  slack: Hash,
  git: GitPullRequest,
  jira: SquareKanban,
};

const TREE = ["sync", "export-job.ts", "zoho.ts", "sink.ts", "retry.ts"];

/** Syntax token colours, all above 4.5:1 on Night. */
const kw = "text-[#9fbaff]";
const str = "text-[#a6d9b7]";
const cm = "text-[#9aa3b6]";

function Line({
  n,
  children,
  hideOnSmall,
}: {
  n: number;
  children?: ReactNode;
  hideOnSmall?: boolean;
}) {
  return (
    <div className={cn("flex", hideOnSmall && "hidden sm:flex")}>
      <span className="w-9 shrink-0 select-none pr-3 text-right text-[#7f889b]" aria-hidden="true">
        {n}
      </span>
      <span className="min-w-0 whitespace-pre">{children}</span>
    </div>
  );
}

function Editor() {
  const { blame } = homeDemo;
  return (
    <div className="min-w-0">
      <div className="flex border-b border-white/10 text-[13px]">
        <span className="flex items-center gap-2 border-r border-white/10 border-t-2 border-t-amber bg-night px-4 py-2 text-[#e6e9ef]">
          <FileCode2 className="size-3.5 text-[#9fbaff]" aria-hidden="true" />
          {homeDemo.file}
        </span>
        <span className="hidden items-center px-4 py-2 text-[#9aa3b6] sm:flex">zoho.ts</span>
      </div>

      <div className="overflow-hidden py-3 font-code text-[12px] leading-[1.9] text-[#e6e9ef] sm:text-[13px]">
        <Line n={8} hideOnSmall>
          <span className={kw}>import</span> {"{ zoho }"} <span className={kw}>from</span>{" "}
          <span className={str}>&quot;./zoho&quot;</span>;
        </Line>
        <Line n={9} hideOnSmall>
          <span className={kw}>import</span> {"{ writeChunk }"} <span className={kw}>from</span>{" "}
          <span className={str}>&quot;./sink&quot;</span>;
        </Line>
        <Line n={10} hideOnSmall />
        <Line n={11}>
          <span className={cm}>{"// seconds"}</span>
        </Line>

        {/* The blamed line: highlighted, with a git-blame style annotation. */}
        <div className="flex border-l-2 border-amber bg-amber/[0.13]">
          <span className="w-9 shrink-0 select-none pr-3 text-right text-[#ffd98a]" aria-hidden="true">
            12
          </span>
          <span className="min-w-0 whitespace-pre">
            <span className={kw}>const</span> TIMEOUT = <span className="text-amber">15 * 60</span>;
          </span>
          <span className="ml-5 hidden min-w-0 truncate font-body text-[12.5px] italic text-[#d2d8e4] md:inline">
            {blame.author}, {blame.when}, {blame.summary}
          </span>
        </div>
        {/* Small screens: the annotation sits under the line instead of beside it. */}
        <div className="border-l-2 border-amber bg-amber/[0.13] pb-1 pl-9 font-body text-[12px] italic leading-snug text-[#d2d8e4] md:hidden">
          {blame.author}, {blame.when}, {blame.summary}
        </div>

        <Line n={13} />
        <Line n={14}>
          <span className={kw}>export async function</span> exportOrg(orgId) {"{"}
        </Line>
        <Line n={15}>
          {"  "}
          <span className={kw}>const</span> rows = <span className={kw}>await</span> zoho.list(orgId, TIMEOUT);
        </Line>
        <Line n={16} hideOnSmall>
          {"  "}
          <span className={kw}>for</span> (<span className={kw}>const</span> row <span className={kw}>of</span>{" "}
          rows) <span className={kw}>await</span> writeChunk(row);
        </Line>
        <Line n={17} hideOnSmall>
          {"}"}
        </Line>
      </div>
    </div>
  );
}

function SourcePreview({ index }: { index: number }) {
  const source = homeDemo.sources[index];
  const initial = source.from.charAt(0);

  if (source.kind === "slack") {
    return (
      <div className="flex gap-3">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#3a4357] text-[13px] font-semibold text-white">
          {initial}
        </span>
        <div className="min-w-0">
          <p className="text-[13px] text-[#e6e9ef]">
            <span className="font-semibold">{source.from}</span>{" "}
            <span className="text-[#aab2c2]">{source.meta}</span>
          </p>
          <p className="mt-0.5 text-[13px] leading-relaxed text-[#e6e9ef]">{source.excerpt}</p>
        </div>
      </div>
    );
  }

  if (source.kind === "git") {
    return (
      <div className="min-w-0">
        <p className="text-[13px] text-[#aab2c2]">
          <span className="font-code text-[#ffd98a]">{source.meta.replace("commit ", "")}</span> by {source.from}
        </p>
        <p className="mt-0.5 text-[13px] leading-relaxed text-[#e6e9ef]">{source.excerpt}</p>
        <div className="mt-2 overflow-hidden rounded bg-black/25 font-code text-[11.5px] leading-[1.7]">
          <p className="bg-[#ff7b72]/15 px-2 text-[#ffb3ad]">- const TIMEOUT = 30;</p>
          <p className="bg-[#56d364]/15 px-2 text-[#9be9a8]">+ const TIMEOUT = 15 * 60;</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-w-0">
      <p className="flex items-center gap-2 text-[13px] text-[#aab2c2]">
        <span className="font-code text-[#e6e9ef]">ENG-218</span>
        <span className="rounded bg-[#3a4357] px-1.5 py-px text-[11.5px] text-[#e6e9ef]">Open</span>
        <span>{source.from}</span>
      </p>
      <p className="mt-1 text-[13px] leading-relaxed text-[#e6e9ef]">{source.excerpt}</p>
    </div>
  );
}

function AgentPanel({ reduce }: { reduce: boolean }) {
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

    for (let i = 1; i <= q; i += 1) at(900 + i * TYPE_MS, () => setTypedLen(i));
    const typedDone = 900 + q * TYPE_MS;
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

  return (
    <div className="flex min-w-0 flex-col border-t border-white/10 bg-night-2 lg:border-l lg:border-t-0">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[13px] text-[#aab2c2] lg:pr-16">
        <span>Agent</span>
        {!reduce ? (
          <button
            type="button"
            onClick={replay}
            className="inline-flex items-center gap-1.5 rounded px-1.5 py-0.5 text-[#aab2c2] hover:text-white focus-visible:outline-amber"
          >
            <RotateCcw className="size-3" aria-hidden="true" /> Replay
          </button>
        ) : null}
      </div>

      <div className="min-h-[21rem] flex-1 space-y-4 px-4 py-4 text-[#e6e9ef] lg:pr-16">
        <div className="rounded-lg bg-white/[0.07] px-3 py-2 text-[14px] leading-snug">
          {typed}
          {stage === 0 && !reduce ? (
            <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-amber" aria-hidden="true" />
          ) : null}
          {typed.length === 0 ? <span className="text-[#9aa3b6]">Ask about this code</span> : null}
        </div>

        {stage >= 1 ? (
          <div className="font-code text-[12px] leading-relaxed">
            <p className="break-all text-[#aab2c2]">
              <span className="text-amber">{homeDemo.tool}</span> {homeDemo.toolArgs}
            </p>
            <p className="mt-1 text-[#aab2c2]">
              {stage === 1 ? <span className="animate-pulse">Searching Slack, Git, Jira…</span> : homeDemo.toolResult}
            </p>
          </div>
        ) : null}

        {stage >= 3 ? <p className="text-[14px] leading-relaxed">{homeDemo.answer}</p> : null}

        {stage >= 4 ? (
          <div className="space-y-3">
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
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[13px] transition-colors focus-visible:outline-amber",
                        active
                          ? "border-amber bg-amber text-ink"
                          : "border-white/25 text-[#e6e9ef] hover:border-white/60",
                      )}
                    >
                      <Icon className="size-3.5" aria-hidden="true" />
                      {source.label}
                    </button>
                  </li>
                );
              })}
            </ul>
            {openChip !== null ? (
              <div className="border-t border-white/10 pt-3">
                <SourcePreview index={openChip} />
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function HeroDemo() {
  // Server and first client render must match, so the reduced-motion
  // preference only applies after hydration (server snapshot is false).
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const reduce = useReducedMotion() === true && hydrated;

  return (
    <figure
      aria-label="Editor with the Andro agent answering why a timeout is 15 minutes. Sample data."
      className="m-0 min-w-0 overflow-hidden rounded-t-xl bg-night text-[#e6e9ef] shadow-[0_40px_80px_-30px_rgba(17,20,26,0.55),0_0_0_1px_rgba(17,20,26,0.9)]"
    >
      <div className="flex items-center gap-2 border-b border-white/10 bg-night-2 px-4 py-2.5 lg:pr-16">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
        </span>
        <span className="mx-auto truncate text-[13px] text-[#aab2c2]">billing-service</span>
        <span className="shrink-0 text-[12px] text-[#aab2c2]">Sample data</span>
      </div>

      <div className="grid lg:grid-cols-[11.5rem_minmax(0,1fr)_23rem]">
        <nav aria-label="Files" className="hidden border-r border-white/10 bg-night-2 py-3 text-[13px] lg:block">
          <p className="flex items-center gap-1.5 px-4 pb-1 text-[#aab2c2]">
            <Folder className="size-3.5" aria-hidden="true" /> src
          </p>
          <ul>
            {TREE.map((name, i) => (
              <li
                key={name}
                className={cn(
                  "py-1 text-[#aab2c2]",
                  i === 0 ? "px-4 pl-8 text-[#aab2c2]" : "pl-12 pr-3",
                  name === homeDemo.file && "bg-white/[0.08] text-white",
                )}
              >
                {name}
              </li>
            ))}
          </ul>
        </nav>
        <Editor />
        <AgentPanel reduce={reduce} />
      </div>
    </figure>
  );
}
