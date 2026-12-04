"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";

import { CopySnippet } from "@/components/app-shell/copy-snippet";
import { IntegrationIcon } from "@/components/app-shell/integration-icon";
import { mcpSnippets, setup } from "@/lib/site-content";
import { cn } from "@/lib/utils";

function StepHeader({ n, title, body }: { n: number; title: string; body: string }) {
  return (
    <div>
      <p className="font-mono text-xs text-mint">0{n}</p>
      <h3 className="mt-2 text-base font-medium text-foreground">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
    </div>
  );
}

function ConfigTabs() {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = mcpSnippets.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const current = mcpSnippets[active];

  return (
    <div className="mt-4 min-w-0">
      <div role="tablist" aria-label="MCP client" className="flex gap-1 border-b border-border">
        {mcpSnippets.map((snippet, index) => (
          <button
            key={snippet.id}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            role="tab"
            type="button"
            id={`${baseId}-tab-${snippet.id}`}
            aria-selected={active === index}
            aria-controls={`${baseId}-panel`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              "-mb-px border-b-2 px-3 py-2 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-mint",
              active === index
                ? "border-mint text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {snippet.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${current.id}`}
        className="mt-3"
      >
        <p className="mb-2 font-mono text-xs text-muted-foreground">{current.hint}</p>
        <CopySnippet value={current.code} preClassName="text-xs" />
        <p className="mt-2 font-mono text-xs text-muted-foreground">
          Replace <code className="text-foreground">&lt;path-to-andro-mcp&gt;</code> with your install path.
        </p>
      </div>
    </div>
  );
}

export function InstallSection() {
  return (
    <section id="install" aria-labelledby="install-heading" className="scroll-mt-16 border-t border-border px-5 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-widest text-mint">{setup.eyebrow}</p>
        <h2 id="install-heading" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          {setup.heading}
        </h2>

        <ol className="mt-10 grid gap-4 lg:grid-cols-[1.25fr_1fr] lg:grid-rows-[auto_1fr]">
          <li className="min-w-0 rounded-xl lg:row-span-2 border border-border bg-card p-5">
            <StepHeader n={1} {...setup.steps[0]} />
            <ConfigTabs />
          </li>

          <li className="min-w-0 rounded-xl border border-border bg-card p-5">
            <StepHeader n={2} {...setup.steps[1]} />
            <div className="mt-4 flex flex-wrap gap-2" aria-hidden="true">
              {(["slack", "git", "jira", "linear", "notion", "zoho"] as const).map((id) => (
                <span key={id} className="flex size-9 items-center justify-center rounded-md border border-border bg-background">
                  <IntegrationIcon id={id} size="sm" onDark />
                </span>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs">
              <Link href={setup.appCta.href} className="text-mint underline underline-offset-4 hover:text-foreground">
                {setup.appCta.label} →
              </Link>
              <Link href={setup.docsCta.href} className="text-muted-foreground underline underline-offset-4 hover:text-foreground">
                {setup.docsCta.label}
              </Link>
            </div>
          </li>

          <li className="min-w-0 rounded-xl border border-border bg-card p-5">
            <StepHeader n={3} {...setup.steps[2]} />
            <p className="mt-4 rounded-md border border-border bg-background p-3 font-mono text-xs leading-relaxed text-foreground">
              <span className="text-mint">›</span> {setup.prompt}
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
