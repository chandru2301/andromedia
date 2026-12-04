import Link from "next/link";

import { homeTrust } from "@/lib/site-content";

export function TrustSection() {
  return (
    <section id="trust" aria-labelledby="trust-heading" className="scroll-mt-16 border-t border-border px-5 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-widest text-mint">{homeTrust.eyebrow}</p>
        <h2 id="trust-heading" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          {homeTrust.heading}
        </h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {homeTrust.points.map((point) => (
            <li key={point.title} className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-mono text-sm text-foreground">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.body}</p>
            </li>
          ))}
        </ul>
        <Link
          href={homeTrust.setupHref}
          className="mt-6 inline-block font-mono text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          {homeTrust.setupLabel} →
        </Link>
      </div>
    </section>
  );
}
