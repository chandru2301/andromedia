"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Holds the marquee still, aligned to the page margin, until the row has been
 * on screen for a moment; then the loop starts. Hovering pauses it.
 */
export function MarqueeTrack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = setTimeout(() => setRunning(true), 700);
          io.disconnect();
        }
      },
      // The track is wider than the screen, so a visibility ratio can never get high:
      // start once the row has risen a quarter of the way up the viewport instead.
      { threshold: 0, rootMargin: "0px 0px -25% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ animationPlayState: running ? undefined : "paused" }}
      className="flex w-max py-3 [animation:andro-marquee_34s_linear_infinite] hover:![animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none"
    >
      {children}
    </div>
  );
}
