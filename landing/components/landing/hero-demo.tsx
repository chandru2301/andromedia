"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { AlertTriangle, Braces, Check, ChevronRight, FileCode2, Files, Folder, GitBranch, RotateCcw, Search, Settings2, Terminal } from "lucide-react";

import { BrandMark } from "@/components/landing/brand-marks";
import { PrCard, SlackCard, TicketCard } from "@/components/landing/source-cards";
import { homeDemo } from "@/lib/site-content";
import { cn } from "@/lib/utils";

/**
 * A realistic editor with an agent panel. The question types out, the agent
 * calls andro_investigate, the answer streams in and the source chips appear.
 * Stages: 0 typing → 1 tool running → 2 tool result → 3 answer → 4 chips (final).
 * Reduced motion renders the final stage immediately with no timers.
 */
const FINAL_STAGE = 4;
const TYPE_MS = 38;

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
    <div className="min-w-0 bg-[#191a1f]">
      <div className="flex border-b border-white/10 bg-[#202126] text-[13px]">
        <span className="flex items-center gap-2 border-r border-white/10 border-t-2 border-t-[#58c760] bg-[#191a1f] px-4 py-2 text-[#e6e9ef]">
          <FileCode2 className="size-3.5 text-[#9fbaff]" aria-hidden="true" />
          {homeDemo.file}
        </span>
        <span className="hidden items-center px-4 py-2 text-[#9aa3b6] sm:flex">zoho.ts</span>
      </div>

      <div className="flex items-center gap-1 border-b border-white/[0.06] px-4 py-1.5 text-[11px] text-[#aab2c2]">
        <span>billing-service</span><ChevronRight className="size-3" aria-hidden="true" />
        <span>src</span><ChevronRight className="size-3" aria-hidden="true" />
        <FileCode2 className="size-3 text-[#9fbaff]" aria-hidden="true" /><span className="text-[#d9dde5]">{homeDemo.file}</span>
      </div>

      <div className="overflow-x-auto py-4 font-code text-[12px] leading-[1.9] text-[#e6e9ef] sm:text-[13px] lg:min-h-[27rem]">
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
      <div className="flex items-center gap-3 border-t border-white/[0.07] px-4 py-2 font-code text-[11px] text-[#aab2c2]">
        <Check className="size-3 text-[#58c760]" aria-hidden="true" />
        <span>0 problems</span><span className="ml-auto">Ln 12, Col 28</span>
      </div>
    </div>
  );
}

function SourcePreview({ index }: { index: number }) {
  const kind = homeDemo.sources[index].kind;
  if (kind === "slack") return <SlackCard />;
  if (kind === "git") return <PrCard />;
  return <TicketCard />;
}

function AgentPanel({ reduce }: { reduce: boolean }) {
  const [run, setRun] = useState(0);
  const [animStage, setAnimStage] = useState(0);
  const [typedLen, setTypedLen] = useState(0);
  const [openChip, setOpenChip] = useState<number | null>(0);
  // Hover (mouse) and keyboard focus preview a chip without pinning it; a click or tap pins it.
  const [peekChip, setPeekChip] = useState<number | null>(null);
  const shownChip = peekChip ?? openChip;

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
    <div className="flex min-w-0 flex-col border-t border-white/10 bg-[#202126] lg:border-l lg:border-t-0">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[13px] text-[#aab2c2]">
        <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-[#58c760]" />Andro agent</span>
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

      <div className="min-h-[21rem] flex-1 space-y-4 px-4 py-4 text-[#e6e9ef]">
        <div className="flex items-center justify-between text-[11px] text-[#aab2c2]"><span>THREAD · export-job.ts</span><span>Context: 4 sources</span></div>
        <div className="rounded-md border border-white/10 bg-[#292b31] px-3 py-2 text-[14px] leading-snug">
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
              {stage === 1 ? <span className="animate-pulse">Checking dates across Slack, PRs, and Jira…</span> : homeDemo.toolResult}
            </p>
          </div>
        ) : null}

        {stage >= 3 ? (
          <div className="space-y-3">
            <p className="flex items-start gap-2 rounded-lg border border-amber/50 bg-amber/10 px-3 py-2 text-[12px] font-semibold leading-snug text-[#ffe2a1]">
              <AlertTriangle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              Later Jira update may invalidate the earlier decision
            </p>
            <p className="text-[14px] leading-relaxed">{homeDemo.answer}</p>
          </div>
        ) : null}

        {stage >= 4 ? (
          <div className="space-y-3">
            <ul className="flex flex-wrap gap-2" aria-label="Sources">
              {homeDemo.sources.map((source, index) => {
                const active = openChip === index;
                return (
                  <li key={source.label}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setOpenChip(active ? null : index)}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setPeekChip(index)}
                      onPointerLeave={() => setPeekChip(null)}
                      onFocus={(e) => e.currentTarget.matches(":focus-visible") && setPeekChip(index)}
                      onBlur={() => setPeekChip(null)}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-[12px] transition-colors focus-visible:outline-amber",
                        active
                          ? "border-amber bg-amber text-ink"
                          : "border-white/25 text-[#e6e9ef] hover:border-white/60",
                      )}
                    >
                      <BrandMark id={source.kind} onDark={!active} className="size-4 shrink-0" />
                      {source.label}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="min-h-[9.75rem]" aria-live="polite">
              {shownChip !== null ? (
                <div key={shownChip} className="andro-pop">
                  <SourcePreview index={shownChip} />
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
      <div className="flex items-center gap-2 border-t border-white/10 px-4 py-2 font-code text-[11px] text-[#aab2c2]"><Terminal className="size-3.5" aria-hidden="true" />MCP connected<span className="ml-auto text-[#8ed6a0]">● Ready</span></div>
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
      aria-label="Sample editor showing Andro flagging a later Jira update that may invalidate an earlier timeout decision."
      data-ui
      className="m-0 min-w-0 overflow-hidden rounded-[1.25rem] border-[2.5px] border-[#111318] bg-[#191a1f] text-[#e6e9ef] shadow-[10px_10px_0_#111]"
    >
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#26272d] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#fb5f57]" />
          <span className="size-2.5 rounded-full bg-[#fdbc2e]" />
          <span className="size-2.5 rounded-full bg-[#29c840]" />
        </span>
        <span className="mx-auto truncate font-code text-[12px] text-[#d5d9e2]">export-job.ts — billing-service</span>
        <span className="shrink-0 rounded border border-white/10 px-2 py-0.5 font-code text-[10px] text-[#aab2c2]">SAMPLE WORKSPACE</span>
      </div>

      <div className="grid lg:grid-cols-[2.75rem_10rem_minmax(0,1fr)_23rem]">
        <div aria-hidden="true" className="hidden flex-col items-center gap-5 border-r border-white/10 bg-[#202126] py-4 text-[#aab2c2] lg:flex">
          <Files className="size-5 text-[#e6e9ef]" /><Search className="size-5" /><GitBranch className="size-5" /><Braces className="size-5" /><Settings2 className="mt-auto size-5" />
        </div>
        <nav aria-label="Files" className="hidden border-r border-white/10 bg-[#202126] py-3 text-[13px] lg:block">
          <p className="px-3 pb-3 font-code text-[10px] tracking-[0.13em] text-[#aab2c2]">EXPLORER</p>
          <p className="flex items-center gap-1.5 border-y border-white/[0.06] px-3 py-2 font-code text-[11px] font-semibold text-[#d7dae1]">
            <ChevronRight className="size-3 rotate-90" aria-hidden="true" /> BILLING-SERVICE
          </p>
          <p className="flex items-center gap-1.5 px-4 pb-1 pt-3 text-[#aab2c2]">
            <Folder className="size-3.5" aria-hidden="true" /> src
          </p>
          <ul>
            {TREE.map((name, i) => (
              <li
                key={name}
                className={cn(
                  "py-1 text-[#aab2c2]",
                  i === 0 ? "px-4 pl-8 text-[#aab2c2]" : "pl-12 pr-3",
                  name === homeDemo.file && "border-l-2 border-[#58c760] bg-white/[0.08] text-white",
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
      <div className="flex items-center gap-3 border-t border-white/10 bg-[#26272d] px-3 py-1.5 font-code text-[10px] text-[#c6cbd5]">
        <GitBranch className="size-3" aria-hidden="true" /><span>main</span>
        <span className="ml-auto hidden sm:inline">TypeScript</span><span>UTF-8</span><Braces className="size-3" aria-hidden="true" />
      </div>
    </figure>
  );
}
