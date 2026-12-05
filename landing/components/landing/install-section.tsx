"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, Copy } from "lucide-react";

import { ConnectedPanel } from "@/components/landing/connected-panel";
import { mcpSnippets, setup } from "@/lib/site-content";
import { cn } from "@/lib/utils";

const claude = mcpSnippets.find((s) => s.id === "claude-code")!;
const cursor = mcpSnippets.find((s) => s.id === "cursor")!;

// Claude Code gets the multi-line shell command (one flag per line); Cursor gets the mcp.json.
const tabs = [
  { id: claude.id, label: claude.label, hint: claude.hint, code: claude.code },
  { id: cursor.id, label: cursor.label, hint: cursor.hint, code: cursor.code },
];

function CodeBlock({ code, label }: { code: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (insecure context or denied): the text is still selectable.
    }
  };

  return (
    <div className="rounded-lg bg-night text-[#e6e9ef]">
      {/* The button sits in its own row above the code so it can never cover text. */}
      <div className="flex justify-end px-2.5 pt-2.5">
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1.5 text-sm font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-amber"
        >
          {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        tabIndex={0}
        aria-label={label}
        // The block scrolls on its own; keep native scrolling instead of Lenis.
        data-lenis-prevent
        className="max-w-full overflow-x-auto whitespace-pre px-4 pb-4 pt-1 font-code text-[13px] leading-[1.75] focus-visible:outline-amber sm:text-sm"
      >
        {code}
      </pre>
      <span role="status" className="sr-only">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </div>
  );
}

function ConfigTabs() {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = tabs.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const current = tabs[active];

  return (
    <div className="min-w-0">
      <div role="tablist" aria-label="MCP client" className="flex gap-6 border-b border-ink/20">
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            role="tab"
            type="button"
            id={`${baseId}-tab-${tab.id}`}
            aria-selected={active === index}
            aria-controls={`${baseId}-panel`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              "-mb-px border-b-2 pb-3 text-base font-medium transition-colors",
              active === index ? "border-ink text-ink" : "border-transparent text-graphite hover:text-ink",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-tab-${current.id}`} className="mt-5">
        <p className="mb-3 text-[15px] text-graphite">{current.hint}</p>
        <CodeBlock code={current.code} label={`${current.label} MCP config`} />
        <p className="mt-3 text-[15px] text-graphite">
          Replace <code className="font-code text-[14px] text-ink">&lt;path-to-andro-mcp&gt;</code> with your install path.
        </p>
      </div>
    </div>
  );
}

export function InstallSection() {
  const [one, two, three] = setup.steps;
  const steps = [
    {
      ...one,
      extra: null,
    },
    {
      ...two,
      extra: (
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
          <Link href={setup.appCta.href} className="font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
            {setup.appCta.label}
          </Link>
          <Link href={setup.docsCta.href} className="text-graphite underline decoration-ink/20 underline-offset-4 hover:text-ink hover:decoration-ink">
            {setup.docsCta.label}
          </Link>
        </p>
      ),
    },
    {
      ...three,
      extra: (
        <p className="mt-3 rounded-md bg-ink/[0.06] px-3 py-2 font-code text-[14px] leading-relaxed text-ink">
          {setup.prompt}
        </p>
      ),
    },
  ];

  return (
    <section id="install" aria-labelledby="install-heading" className="scroll-mt-16 bg-mist py-24 md:py-32">
      <div className="andro-container grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24">
        <div>
          <h2
            id="install-heading"
            className="max-w-[14ch] text-balance font-display text-[clamp(2rem,4.2vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
          >
            {setup.heading}
          </h2>
          <ol className="mt-12 space-y-9">
            {steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2.25rem_1fr]">
                <span className="font-display text-2xl font-semibold leading-none tracking-tight text-ink" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold leading-tight text-ink">{step.title}</h3>
                  <p className="mt-1.5 max-w-md text-base leading-relaxed text-graphite">{step.body}</p>
                  {step.extra}
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="min-w-0 lg:pt-3">
          <ConfigTabs />
          <ConnectedPanel />
        </div>
      </div>
    </section>
  );
}
