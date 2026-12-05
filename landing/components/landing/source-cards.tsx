import { CircleCheck, GitMerge, ThumbsUp } from "lucide-react";
import type { ReactNode } from "react";

import { BrandMark, type MarkId } from "@/components/landing/brand-marks";
import { homeSamples } from "@/lib/v4-content";

/**
 * Mini previews of the real artifacts behind the answer chips. Shaped like the
 * apps' own cards but kept to Andro's palette: flat Night surfaces, hairlines,
 * no blur. Every card is labelled "Sample".
 */

function Frame({ brand, app, children }: { brand: MarkId; app: string; children: ReactNode }) {
  return (
    <div className="rounded-lg border border-white/12 bg-white/[0.045] p-3 shadow-[0_12px_24px_-16px_rgba(0,0,0,0.7)]">
      <div className="mb-2.5 flex items-center justify-between gap-2 text-[12px] text-[#aab2c2]">
        <span className="flex items-center gap-1.5">
          <BrandMark id={brand} onDark className="size-3.5" />
          {app}
        </span>
        <span className="rounded border border-white/15 px-1.5 py-px text-[11px] text-[#c3c9d6]">Sample</span>
      </div>
      {children}
    </div>
  );
}

export function SlackCard() {
  const s = homeSamples.slack;
  return (
    <Frame brand="slack" app={s.channel}>
      <div className="flex gap-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#4a5670] text-[13px] font-semibold text-white" aria-hidden="true">
          {s.initial}
        </span>
        <div className="min-w-0">
          <p className="text-[13px] text-[#e6e9ef]">
            <span className="font-semibold">{s.name}</span> <span className="text-[#aab2c2]">{s.time}</span>
          </p>
          <p className="mt-0.5 text-[13px] leading-relaxed text-[#e6e9ef]">{s.message}</p>
          <ul className="mt-2 flex gap-1.5" aria-label="Reactions">
            {s.reactions.map((r) => (
              <li
                key={r.kind}
                className="inline-flex items-center gap-1 rounded-full border border-white/18 bg-white/[0.05] px-2 py-0.5 text-[12px] text-[#e6e9ef]"
              >
                {r.kind === "up" ? (
                  <ThumbsUp className="size-3" aria-label="Thumbs up" />
                ) : (
                  <CircleCheck className="size-3" aria-label="Done" />
                )}
                {r.count}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  );
}

export function PrCard() {
  const p = homeSamples.pr;
  return (
    <Frame brand="git" app="acme/billing-service">
      <p className="text-[13px] font-semibold leading-snug text-[#e6e9ef]">
        {p.title} <span className="font-normal text-[#aab2c2]">#{p.number}</span>
      </p>
      <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#aab2c2]">
        <span className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2 py-0.5 font-medium text-[#e6e9ef]">
          <GitMerge className="size-3" aria-hidden="true" /> Merged
        </span>
        <span>
          {p.author} on {p.mergedOn}
        </span>
        <span className="font-code">
          <span className="text-[#9be9a8]">+{p.additions}</span> <span className="text-[#ffb3ad]">−{p.deletions}</span>
        </span>
      </p>
      <div className="mt-2 overflow-hidden rounded bg-black/30 font-code text-[11.5px] leading-[1.75]">
        {p.diff.map((line) => (
          <p
            key={line.text}
            className={
              line.sign === "+"
                ? "bg-[#56d364]/15 px-2 text-[#9be9a8]"
                : line.sign === "-"
                  ? "bg-[#ff7b72]/15 px-2 text-[#ffb3ad]"
                  : "px-2 text-[#9aa3b6]"
            }
          >
            {line.sign === "@" ? line.text : `${line.sign} ${line.text}`}
          </p>
        ))}
      </div>
    </Frame>
  );
}

export function TicketCard() {
  const t = homeSamples.ticket;
  return (
    <Frame brand="jira" app="Jira">
      <p className="flex items-center gap-2 text-[12px] text-[#aab2c2]">
        <span className="font-code text-[#e6e9ef]">{t.key}</span>
        <span className="rounded bg-[#3a4357] px-1.5 py-px text-[11.5px] font-medium text-[#e6e9ef]">{t.status}</span>
        <span className="rounded border border-white/15 px-1.5 py-px text-[11.5px]">{t.label}</span>
      </p>
      <p className="mt-1.5 text-[13px] font-semibold leading-snug text-[#e6e9ef]">{t.title}</p>
      <p className="mt-2 flex items-center gap-2 text-[12px] text-[#aab2c2]">
        <span className="flex size-5 items-center justify-center rounded-full bg-[#4a5670] text-[10px] font-semibold text-white" aria-hidden="true">
          {t.assignee.charAt(0)}
        </span>
        Assigned to {t.assignee}
      </p>
    </Frame>
  );
}
