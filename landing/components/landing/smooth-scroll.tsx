"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/** Sticky header height plus a little air, used for in-page anchors. */
const HEADER_OFFSET = 72;

/**
 * Inertial smooth scrolling for the homepage. Off entirely for
 * prefers-reduced-motion. Internal scrollers (code blocks) opt out with
 * `data-lenis-prevent`. In-page `#hash` links are routed through
 * `lenis.scrollTo` so the header offset still applies.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) return;

    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: false });
    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    const onClick = (event: MouseEvent) => {
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      if (!anchor) return;
      const url = new URL((anchor as HTMLAnchorElement).href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;
      if (!url.hash || url.hash === "#") return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      // Capture phase + stopPropagation so next/link's own hash handling doesn't also run.
      event.preventDefault();
      event.stopPropagation();
      lenis.scrollTo(target, { offset: -HEADER_OFFSET });
      history.pushState(null, "", url.hash);
    };
    document.addEventListener("click", onClick, true);

    // Honour a hash present on load (e.g. /#install), after layout settles.
    if (window.location.hash) {
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (target) lenis.scrollTo(target, { offset: -HEADER_OFFSET, immediate: true });
    }

    return () => {
      document.removeEventListener("click", onClick, true);
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
