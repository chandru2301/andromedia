"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

import { HeroDemo } from "@/components/landing/hero-demo";
import { homeHero } from "@/lib/site-content";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // Scroll-linked moment: the product shot drifts up and grows a touch as the
  // page leaves the hero. Skipped for reduced motion.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -56]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.035]);

  return (
    <section ref={ref} className="overflow-x-clip bg-mist pt-12 md:pt-20">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
        <h1 className="max-w-[13ch] text-balance font-display text-[clamp(2.9rem,7.4vw,6.2rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink sm:max-w-[16ch]">
          {homeHero.headline}
        </h1>

        <div className="mt-7 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[34rem] text-pretty text-lg leading-relaxed text-graphite sm:text-xl">
            {homeHero.sub}
          </p>
          <div className="shrink-0">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={homeHero.primaryCta.href}
                className="inline-flex h-12 items-center rounded-md bg-amber px-6 text-base font-semibold text-ink shadow-[inset_0_0_0_1px_rgba(17,20,26,0.2)] transition-colors hover:bg-[#ffd264]"
              >
                {homeHero.primaryCta.label}
              </a>
              {/* TODO: demo video not ready. This anchors to the live demo until a video exists. */}
              <a
                href={homeHero.secondaryCta.href}
                className="text-base font-medium text-ink underline decoration-ink/30 underline-offset-[6px] transition-colors hover:decoration-ink"
              >
                {homeHero.secondaryCta.label}
              </a>
            </div>
            <p className="mt-3 text-[15px] text-graphite">{homeHero.note}</p>
          </div>
        </div>

        {/* The shot bleeds ~3rem past the right edge of the viewport on desktop. */}
        <div id="demo" className="mt-12 scroll-mt-20 md:mt-16">
          <motion.div
            style={{ y, scale, transformOrigin: "top left" }}
            className="lg:w-[calc(100vw-max(2rem,(100vw-88rem)/2+2rem)+3rem)]"
          >
            <HeroDemo />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
