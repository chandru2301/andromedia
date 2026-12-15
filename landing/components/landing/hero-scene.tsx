"use client";

import { motion } from "motion/react";

import { useReduced } from "@/components/landing/use-reduced";

/**
 * The hero poster: Andro, the investigator, on a small green planet, magnifier
 * raised, while the bug it is chasing scrambles off the far side. A flag with
 * the one question Andro answers is planted on the horizon.
 *
 * One flat graphic language with the mascot SVGs: ink outlines, hard offset
 * shadows, the page's green, yellow and ink. Each layer moves on its own
 * (bob, scuttle, twinkle); reduced motion renders the still poster.
 */

const SPARKLE = "M0 -1 C0.12 -0.12 0.12 -0.12 1 0 C0.12 0.12 0.12 0.12 0 1 C-0.12 0.12 -0.12 0.12 -1 0 C-0.12 -0.12 -0.12 -0.12 0 -1Z";

const STARS = [
  { x: 92, y: 74, s: 16, d: 0 },
  { x: 250, y: 58, s: 10, d: 0.6 },
  { x: 556, y: 60, s: 18, d: 1.1 },
  { x: 612, y: 250, s: 11, d: 0.3 },
  { x: 40, y: 250, s: 12, d: 1.6 },
  { x: 190, y: 196, s: 8, d: 0.9 },
];

export function HeroScene({ className }: { className?: string }) {
  const reduce = useReduced();
  const loop = (duration: number, delay = 0) =>
    reduce ? undefined : { duration, delay, repeat: Infinity, ease: "easeInOut" as const };

  return (
    <svg
      viewBox="0 30 650 530"
      role="img"
      aria-label="Andro, an astronaut with a magnifying glass, chasing a bug across a small green planet."
      className={className}
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {/* Stars */}
      {STARS.map((star) => (
        <motion.path
          key={`${star.x}-${star.y}`}
          d={SPARKLE}
          fill="#ffd23f"
          stroke="#111"
          strokeWidth={2.4 / star.s}
          style={{ x: star.x, y: star.y, scale: star.s }}
          animate={reduce ? undefined : { scale: [star.s, star.s * 0.55, star.s], rotate: [0, 45, 0] }}
          transition={loop(2.6, star.d)}
        />
      ))}

      {/* A small ringed planet in the distance */}
      <g transform="translate(118 150)">
        <circle r="30" fill="#111" transform="translate(6 6)" />
        <circle r="30" fill="#fff" stroke="#111" strokeWidth="5" />
        <path d="M-18 -8 C-8 -16 8 -16 16 -10" stroke="#111" strokeOpacity=".18" strokeWidth="6" />
        <ellipse rx="52" ry="12" stroke="#111" strokeWidth="9" transform="rotate(-18)" />
        <ellipse rx="52" ry="12" stroke="#ffd23f" strokeWidth="4" transform="rotate(-18)" />
        <path d="M-30 0 A30 30 0 0 0 30 0" fill="#fff" stroke="#111" strokeWidth="5" transform="rotate(-18)" />
      </g>

      {/* The planet Andro stands on */}
      <circle cx="322" cy="792" r="340" fill="#111" />
      <circle cx="310" cy="780" r="340" fill="#58c760" stroke="#111" strokeWidth="6" />
      <path d="M120 520 C200 470 420 466 520 512" stroke="#fff" strokeOpacity=".35" strokeWidth="10" />
      <ellipse cx="236" cy="486" rx="34" ry="11" fill="#3fae4f" stroke="#111" strokeWidth="4" />
      <ellipse cx="420" cy="494" rx="22" ry="8" fill="#3fae4f" stroke="#111" strokeWidth="4" />
      <ellipse cx="330" cy="530" rx="44" ry="12" fill="#3fae4f" stroke="#111" strokeWidth="4" />
      <ellipse cx="150" cy="540" rx="18" ry="6" fill="#3fae4f" stroke="#111" strokeWidth="3.5" />

      {/* The flag: the one question */}
      <g>
        <path d="M548 506 V376" stroke="#111" strokeWidth="7" />
        <motion.g
          style={{ originX: "548px", originY: "380px" }}
          animate={reduce ? undefined : { skewY: [0, -4, 0] }}
          transition={loop(2.2)}
        >
          <path d="M556 386 H636 L622 410 L636 434 H556Z" fill="#111" />
          <path d="M550 378 H630 L616 402 L630 426 H550Z" fill="#ffd23f" stroke="#111" strokeWidth="5" />
          <text
            x="582"
            y="411"
            textAnchor="middle"
            fill="#111"
            className="andro-display"
            style={{ fontSize: 26 }}
          >
            WHY?
          </text>
        </motion.g>
        <circle cx="548" cy="374" r="7" fill="#ffd23f" stroke="#111" strokeWidth="4" />
      </g>

      {/* The bug, fleeing left with speed lines */}
      <motion.g
        animate={reduce ? undefined : { x: [0, -14, 0], y: [0, -4, 0] }}
        transition={loop(1.6)}
      >
        <g stroke="#111" strokeWidth="6">
          <path d="M196 392 H236" />
          <path d="M206 414 H250" />
          <path d="M200 436 H230" />
        </g>
        <image href="/mascot/bug.svg" x="58" y="352" width="140" height="128" transform="rotate(-14 128 416)" />
      </motion.g>

      {/* Andro */}
      <motion.g
        animate={reduce ? undefined : { y: [0, -10, 0], rotate: [-1.5, 1.5, -1.5] }}
        transition={loop(5)}
        style={{ originX: "388px", originY: "440px" }}
      >
        {/* Mirrored so the magnifier points at the bug. */}
        <image href="/mascot/andro-astronaut.svg" x="0" y="0" width="290" height="329" transform="translate(540 142) scale(-1 1)" />
      </motion.g>
    </svg>
  );
}
