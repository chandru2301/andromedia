"use client";

import { useEffect } from "react";

/**
 * Cursor-follow soft light for dark product surfaces. One delegated listener
 * writes --mx/--my/--lit on the hovered `.andro-light` element; React never
 * re-renders. Only runs for fine hover pointers and never for reduced motion,
 * and the check happens after mount so server and client markup match.
 */
export function PointerEffects() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    let current: HTMLElement | null = null;
    let frame = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      frame = 0;
      if (!current) return;
      const rect = current.getBoundingClientRect();
      current.style.setProperty("--mx", `${x - rect.left}px`);
      current.style.setProperty("--my", `${y - rect.top}px`);
    };

    const onMove = (event: PointerEvent) => {
      const el = (event.target as Element | null)?.closest?.<HTMLElement>(".andro-light") ?? null;
      if (el !== current) {
        current?.style.setProperty("--lit", "0");
        current = el;
        current?.style.setProperty("--lit", "1");
      }
      if (!el) return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onLeave = () => {
      current?.style.setProperty("--lit", "0");
      current = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
