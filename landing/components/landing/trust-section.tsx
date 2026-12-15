import Link from "next/link";

import { homeTrust } from "@/lib/site-content";

/**
 * Where the data lives, said three ways. The heading takes the full width;
 * the three answers sit as one tinted slab, each led by a large title, so the
 * section reads as one statement rather than a row of cards.
 */
export function TrustSection() {
  return (
    <section id="trust" aria-labelledby="trust-heading" className="scroll-mt-20 bg-mist pb-24 pt-8 md:pb-32">
      <div className="andro-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="trust-heading" className="andro-display text-[clamp(2.6rem,6.4vw,6rem)]">
            {homeTrust.heading}
          </h2>
          <Link href={homeTrust.setupHref} className="andro-btn andro-btn-light h-12 px-6 text-base">
            {homeTrust.setupLabel}
          </Link>
        </div>
        <dl className="andro-sticker mt-14 grid gap-0 overflow-hidden bg-white md:grid-cols-3">
          {homeTrust.points.map((point, i) => (
            <div
              key={point.title}
              className={
                "p-8 md:p-10 " +
                (i === 1 ? "bg-[#e9f7ea] " : "") +
                (i > 0 ? "max-md:border-t-[2.5px] max-md:border-ink md:border-l-[2.5px] md:border-ink" : "")
              }
            >
              <dt className="andro-display text-[clamp(2rem,3.2vw,2.75rem)]">{point.title}</dt>
              <dd className="mt-4 text-base leading-relaxed text-ink">{point.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
