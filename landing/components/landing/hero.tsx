"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

import { HeroDemo } from "@/components/landing/hero-demo";
import { MagneticLink } from "@/components/landing/magnetic-link";
import { useReduced } from "@/components/landing/use-reduced";
import { homeHero } from "@/lib/site-content";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduced();
  // Scroll-linked moment: the product shot starts tilted back a few degrees,
  // straightens, drifts up and grows a touch as the page leaves the hero.
  // Reduced motion gets the flat end state.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -56]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.035]);
  const rotateX = useTransform(scrollYProgress, [0, 0.45], [reduce ? 0 : 7, 0]);

  return (
    <section ref={ref} className="overflow-x-clip bg-mist pb-4 pt-12 md:pt-20">
      <div className="andro-container">
        <h1 className="max-w-[13ch] text-balance font-display text-[clamp(2.9rem,7.4vw,6.2rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink sm:max-w-[16ch]">
          {homeHero.headline}
        </h1>

        <div className="mt-7">
          <p className="max-w-[34rem] text-pretty text-lg leading-relaxed text-graphite sm:text-xl">
            {homeHero.sub}
          </p>
          <div className="mt-8">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <MagneticLink
                href={homeHero.primaryCta.href}
                className="inline-flex h-12 items-center rounded-md bg-amber px-6 text-base font-semibold text-ink shadow-[inset_0_0_0_1px_rgba(17,20,26,0.2)] transition-colors hover:bg-[#ffd264]"
              >
                {homeHero.primaryCta.label}
              </MagneticLink>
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

        {/* On desktop the shot starts at the container edge and bleeds off the right of the viewport. */}
        <div id="demo" className="relative mt-12 scroll-mt-20 md:mt-16">
          {/* Soft amber light behind the window: one ellipse, fading out well inside the section. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-[6%] -bottom-[14%] -top-[18%] opacity-90 [background:radial-gradient(ellipse_52%_50%_at_46%_46%,rgba(255,197,61,0.34),rgba(255,197,61,0.1)_55%,transparent_100%)]"
          />
          <div className="relative [perspective:1600px]">
            <motion.div
              style={{ y, scale, rotateX, transformOrigin: "0% 0%" }}
              className="lg:w-[calc(100vw-max(0px,(100vw-75rem)/2)-3.5rem)]"
            >
              <HeroDemo />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
