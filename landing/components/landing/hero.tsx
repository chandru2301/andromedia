import { ArrowRight, Play } from "lucide-react";

import { HeroDemo } from "@/components/landing/hero-demo";
import { homeHero } from "@/lib/site-content";

export function Hero() {
  return (
    <section className="px-5 pb-20 pt-14 sm:px-6 md:pb-28 md:pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-mint">{homeHero.eyebrow}</p>
          <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[56px]">
            {homeHero.headline}
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {homeHero.sub}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={homeHero.primaryCta.href}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-mint px-5 text-sm font-medium text-black transition-colors hover:bg-mint/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
            >
              {homeHero.primaryCta.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            {/* TODO: demo video not ready. This anchors to the live demo panel until a video exists. */}
            <a
              href={homeHero.secondaryCta.href}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border px-5 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
            >
              <Play className="size-3.5" aria-hidden="true" />
              {homeHero.secondaryCta.label}
            </a>
          </div>
          <p className="mt-4 font-mono text-xs text-muted-foreground">{homeHero.note}</p>
        </div>

        <div id="demo" className="scroll-mt-24">
          <HeroDemo />
        </div>
      </div>
    </section>
  );
}
