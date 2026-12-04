import Link from "next/link";

import { homeTrust } from "@/lib/site-content";

export function TrustSection() {
  return (
    <section id="trust" aria-labelledby="trust-heading" className="scroll-mt-16 bg-mist px-5 pb-8 pt-28 sm:px-8 md:pt-40">
      <div className="mx-auto grid max-w-[88rem] gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <div>
          <h2
            id="trust-heading"
            className="max-w-[12ch] text-balance font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
          >
            {homeTrust.heading}
          </h2>
          <Link
            href={homeTrust.setupHref}
            className="mt-6 inline-block text-base font-medium text-ink underline decoration-ink/30 underline-offset-[6px] hover:decoration-ink"
          >
            {homeTrust.setupLabel}
          </Link>
        </div>
        <dl className="max-w-3xl">
          {homeTrust.points.map((point) => (
            <div key={point.title} className="grid gap-2 border-t border-ink/20 py-7 first:pt-0 first:border-t-0 sm:grid-cols-[12rem_1fr] sm:gap-8">
              <dt className="text-lg font-semibold leading-snug text-ink">{point.title}</dt>
              <dd className="text-base leading-relaxed text-graphite">{point.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
