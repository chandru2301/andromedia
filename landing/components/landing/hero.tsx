"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

import { HeroDemo } from "@/components/landing/hero-demo";
import { HeroScene } from "@/components/landing/hero-scene";
import { useReduced } from "@/components/landing/use-reduced";
import { homeHero } from "@/lib/site-content";

/**
 * The poster. The headline runs the full width in the condensed display cut;
 * under it the promise and the action sit beside Andro's planet. The product
 * shot follows as a sticker-framed window that straightens as you scroll.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]);
  const rotateX = useTransform(scrollYProgress, [0, 0.4], [reduce ? 0 : 6, 0]);

  const rise = (delay: number) => ({
    className: "andro-rise",
    style: { "--rise-delay": `${delay}ms` } as React.CSSProperties,
  });

  return (
    <section ref={ref} className="overflow-x-clip bg-mist pb-12 pt-10 md:pb-16 md:pt-14">
      <div className="andro-container">
        <h1 style={rise(0).style} className="andro-rise andro-display text-[clamp(3.4rem,11.2vw,10.6rem)] text-ink">
          <span className="block">Your coding agent</span>
          <span className="block">finally knows why.</span>
        </h1>

        <div className="mt-6 grid items-center gap-8 md:mt-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6">
          <div style={rise(120).style} className="andro-rise lg:pb-4">
            <p className="max-w-[30rem] text-pretty text-lg leading-relaxed text-ink sm:text-xl">{homeHero.sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href={homeHero.primaryCta.href} className="andro-btn andro-btn-green h-14 px-8 text-lg">
                {homeHero.primaryCta.label}
              </a>
              {/* TODO: demo video not ready. This anchors to the live demo until a video exists. */}
              <a href={homeHero.secondaryCta.href} className="andro-btn andro-btn-light h-14 px-7 text-lg">
                {homeHero.secondaryCta.label}
              </a>
            </div>
            <p className="mt-5 text-base text-graphite">{homeHero.note}</p>
          </div>

          <div style={rise(220).style} className="andro-rise relative -mx-2 sm:mx-0">
            <HeroScene className="mx-auto block h-auto w-full max-w-[40rem]" />
          </div>
        </div>

        <div id="demo" className="relative mt-16 scroll-mt-24 md:mt-20">
          <div className="[perspective:1600px]">
            <motion.div style={{ y, rotateX, transformOrigin: "50% 0%" }}>
              <HeroDemo />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
