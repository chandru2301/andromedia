"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, Copy } from "lucide-react";

import { ConnectedPanel } from "@/components/landing/connected-panel";
import { mcpSnippets, setup } from "@/lib/site-content";
import { cn } from "@/lib/utils";

const claude = mcpSnippets.find((s) => s.id === "claude-code")!;
const cursor = mcpSnippets.find((s) => s.id === "cursor")!;


/* Client marks from Simple Icons (CC0); the files live in public/brands/. */
function ClaudeMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path fill="#d97757" d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" />
    </svg>
  );
}

function CursorMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path fill="currentColor" d="M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23" />
    </svg>
  );
}

// Claude Code gets the multi-line shell command (one flag per line); Cursor gets the mcp.json.
const tabs = [
  { id: claude.id, label: claude.label, hint: claude.hint, code: claude.code, Mark: ClaudeMark },
  { id: cursor.id, label: cursor.label, hint: cursor.hint, code: cursor.code, Mark: CursorMark },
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
    <div data-ui className="rounded-[1.25rem] border-[2.5px] border-ink bg-night text-[#e6e9ef] shadow-[8px_8px_0_#111]">
      {/* The button sits in its own row above the code so it can never cover text. */}
      <div className="flex justify-end px-2.5 pt-2.5">
        <button
          type="button"
          onClick={copy}
          className="andro-btn andro-btn-green h-9 px-4 text-sm !shadow-[3px_3px_0_#050d08] focus-visible:outline-amber"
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
        className="max-w-full overflow-x-auto whitespace-pre px-5 pb-5 pt-1 font-code text-sm leading-[1.8] focus-visible:outline-amber sm:text-[15px]"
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
      <div role="tablist" aria-label="MCP client" className="flex gap-3">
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
              "inline-flex items-center gap-2 rounded-full border-[2.5px] border-ink py-2 pl-3.5 pr-5 text-base font-bold transition-colors",
              active === index ? "bg-ink text-white" : "bg-white text-ink hover:bg-[#e9f7ea]",
            )}
          >
            <tab.Mark className="size-5 shrink-0" />
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-tab-${current.id}`} className="mt-5">
        <p className="mb-4 text-base text-ink">{current.hint}</p>
        <CodeBlock code={current.code} label={`${current.label} MCP config`} />
        <p className="mt-4 text-base text-graphite">
          Replace <code className="font-code text-[15px] text-ink">&lt;path-to-andro-mcp&gt;</code> with your install path.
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
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-base">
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
        <p className="mt-3 rounded-xl border-2 border-ink bg-white px-4 py-3 text-base font-medium leading-relaxed text-ink">
          {setup.prompt}
        </p>
      ),
    },
  ];

  return (
    <section id="install" aria-labelledby="install-heading" className="scroll-mt-20 bg-mist pb-24 pt-28 md:pb-32 md:pt-40">
      <div className="andro-container">
        <h2 id="install-heading" className="andro-display text-[clamp(2.6rem,6.4vw,6rem)]">
          {setup.heading}
        </h2>
      </div>
      <div className="andro-container mt-14 grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <ol className="space-y-10">
            {steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[3.75rem_1fr] items-start">
                <span className="andro-display grid size-12 place-items-center rounded-full border-[2.5px] border-ink bg-[#58c760] pt-1 text-3xl shadow-[3px_3px_0_#111]" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="pt-1 text-xl font-bold leading-tight text-ink">{step.title}</h3>
                  <p className="mt-2 max-w-md text-base leading-relaxed text-ink">{step.body}</p>
                  {step.extra}
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="min-w-0">
          <ConfigTabs />
          <ConnectedPanel />
        </div>
      </div>
    </section>
  );
}
